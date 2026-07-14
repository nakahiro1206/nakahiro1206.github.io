import type { DataPoint } from "../../types/point";
import type { AlgorithmRunResult, RetrievalQuery, TraceEvent } from "../../types/retrieval";
import { cosineSimilarity } from "../similarity";

const TOP_K = 10;

// Exact keyword match — a point only qualifies if it carries every query label.
// Demonstrates the classic keyword-search failure mode: fast and explainable,
// but blind to points that are semantically close yet labeled differently.
export function keywordBaseline(query: RetrievalQuery, points: DataPoint[]): AlgorithmRunResult {
  const trace: TraceEvent[] = [];
  let t = 0;

  const matched = points.filter((point) => query.labels.every((label) => point.labels.includes(label)));
  const matchedIds = new Set(matched.map((p) => p.id));

  for (const point of points) {
    trace.push({
      pointId: point.id,
      stage: "candidate-expansion",
      state: matchedIds.has(point.id) ? "candidate" : "rejected",
      timestampMs: t,
    });
    t += 1;
  }

  const scored = matched.map((point) => {
    const vectorScore = cosineSimilarity(query.vector, point.vector);
    return {
      pointId: point.id,
      score: { vector: vectorScore, graph: 0, metadata: 1, final: vectorScore },
    };
  });
  scored.sort((a, b) => b.score.final - a.score.final);

  const topResults = scored.slice(0, TOP_K);
  const topIds = new Set(topResults.map((r) => r.pointId));

  for (const id of matchedIds) {
    trace.push({
      pointId: id,
      stage: "top-k",
      state: topIds.has(id) ? "top-result" : "rejected",
      timestampMs: t,
    });
    t += 1;
  }

  return {
    algorithm: "keyword-baseline",
    results: topResults,
    trace,
    pointsInspected: points.length,
    edgesTraversed: 0,
  };
}
