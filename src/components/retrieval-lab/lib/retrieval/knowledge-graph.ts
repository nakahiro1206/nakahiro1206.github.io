import type { PointGraph } from "../build-graph";
import type { AlgorithmRunResult, RetrievalQuery, TraceEvent } from "../../types/retrieval";
import { cosineSimilarity, labelOverlapScore } from "../similarity";

const ENTRY_NODE_COUNT = 5;
const MAX_HOPS = 2;
const TOP_K = 10;

export interface ScoreWeights {
  vector: number;
  graph: number;
  metadata: number;
}

interface Discovered {
  hop: number;
  edgeWeight: number;
  vectorScore: number;
}

export function knowledgeGraph(
  query: RetrievalQuery,
  graph: PointGraph,
  weights: ScoreWeights
): AlgorithmRunResult {
  const trace: TraceEvent[] = [];
  let t = 0;
  let edgesTraversed = 0;

  const nodeScores = graph.mapNodes((node, attrs) => ({
    id: node,
    vectorScore: cosineSimilarity(query.vector, attrs.point.vector),
  }));
  nodeScores.sort((a, b) => b.vectorScore - a.vectorScore);
  const entryNodes = nodeScores.slice(0, ENTRY_NODE_COUNT);

  const discovered = new Map<string, Discovered>();
  for (const entry of entryNodes) {
    discovered.set(entry.id, { hop: 0, edgeWeight: 1, vectorScore: entry.vectorScore });
    trace.push({ pointId: entry.id, stage: "similarity-scoring", state: "candidate", timestampMs: t });
    t += 1;
  }

  let frontier = entryNodes.map((e) => e.id);
  for (let hop = 1; hop <= MAX_HOPS && frontier.length > 0; hop++) {
    const nextFrontier: string[] = [];
    for (const nodeId of frontier) {
      graph.forEachEdge(nodeId, (_edge, attrs, source, target) => {
        edgesTraversed += 1;
        const neighbor = source === nodeId ? target : source;
        if (discovered.has(neighbor)) return;

        const neighborAttrs = graph.getNodeAttributes(neighbor);
        const vectorScore = cosineSimilarity(query.vector, neighborAttrs.point.vector);
        discovered.set(neighbor, { hop, edgeWeight: attrs.weight, vectorScore });
        nextFrontier.push(neighbor);
        trace.push({ pointId: neighbor, stage: "graph-traversal", state: "graph-expanded", timestampMs: t });
        t += 1;
      });
    }
    frontier = nextFrontier;
  }

  const scored = Array.from(discovered.entries()).map(([id, info]) => {
    const attrs = graph.getNodeAttributes(id);
    const metadataScore = labelOverlapScore(query.labels, attrs.point.labels);
    const graphScore = info.hop === 0 ? 1 : info.edgeWeight / info.hop;
    const final =
      weights.vector * info.vectorScore + weights.graph * graphScore + weights.metadata * metadataScore;
    return {
      pointId: id,
      score: { vector: info.vectorScore, graph: graphScore, metadata: metadataScore, final },
    };
  });

  scored.sort((a, b) => b.score.final - a.score.final);
  const topResults = scored.slice(0, TOP_K);
  const topIds = new Set(topResults.map((r) => r.pointId));

  for (const id of discovered.keys()) {
    trace.push({
      pointId: id,
      stage: "top-k",
      state: topIds.has(id) ? "top-result" : "rejected",
      timestampMs: t,
    });
    t += 1;
  }

  return {
    algorithm: "knowledge-graph",
    results: topResults,
    trace,
    pointsInspected: discovered.size,
    edgesTraversed,
  };
}
