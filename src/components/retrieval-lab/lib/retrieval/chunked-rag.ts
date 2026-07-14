import type { Chunk, DataPoint } from "../../types/point";
import type { AlgorithmRunResult, RetrievalQuery, TraceEvent } from "../../types/retrieval";
import { cosineSimilarity, labelOverlapScore } from "../similarity";

const NEAREST_CHUNK_COUNT = 6;
const TOP_K = 10;

export function chunkedRag(
  query: RetrievalQuery,
  points: DataPoint[],
  chunks: Chunk[]
): AlgorithmRunResult {
  const trace: TraceEvent[] = [];
  let t = 0;

  const rankedChunks = chunks
    .map((chunk) => ({ chunk, score: cosineSimilarity(query.vector, chunk.centroid) }))
    .sort((a, b) => b.score - a.score);

  const selectedChunkIds = new Set(
    rankedChunks.slice(0, NEAREST_CHUNK_COUNT).map((c) => c.chunk.id)
  );

  const candidatePoints = points.filter((p) => selectedChunkIds.has(p.chunkId));

  for (const point of candidatePoints) {
    trace.push({ pointId: point.id, stage: "chunk-selection", state: "selected-chunk", timestampMs: t });
    t += 1;
  }

  const scored = candidatePoints.map((point) => {
    const vectorScore = cosineSimilarity(query.vector, point.vector);
    const metadataScore = labelOverlapScore(query.labels, point.labels);
    const final = 0.85 * vectorScore + 0.15 * metadataScore;
    trace.push({ pointId: point.id, stage: "similarity-scoring", state: "candidate", timestampMs: t });
    t += 1;
    return {
      pointId: point.id,
      score: { vector: vectorScore, graph: 0, metadata: metadataScore, final },
    };
  });

  scored.sort((a, b) => b.score.final - a.score.final);
  const topResults = scored.slice(0, TOP_K);
  const topIds = new Set(topResults.map((r) => r.pointId));

  for (const point of candidatePoints) {
    if (topIds.has(point.id)) {
      trace.push({ pointId: point.id, stage: "top-k", state: "top-result", timestampMs: t });
    } else {
      trace.push({ pointId: point.id, stage: "top-k", state: "rejected", timestampMs: t });
    }
    t += 1;
  }

  return {
    algorithm: "chunked-rag",
    results: topResults,
    trace,
    pointsInspected: candidatePoints.length,
    edgesTraversed: 0,
  };
}

// Re-exported for the other algorithm modules and result rendering.
export function resolvePoint(points: DataPoint[], id: string): DataPoint | undefined {
  return points.find((p) => p.id === id);
}
