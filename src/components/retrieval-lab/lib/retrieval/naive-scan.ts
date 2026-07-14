import type { DataPoint } from "../../types/point";
import type { AlgorithmRunResult, RetrievalQuery, TraceEvent } from "../../types/retrieval";
import { cosineSimilarity, labelOverlapScore } from "../similarity";

const TOP_K = 10;

// Sequential scan of every point, in dataset order — the classic/naïve baseline.
export function naiveScan(query: RetrievalQuery, points: DataPoint[]): AlgorithmRunResult {
  const trace: TraceEvent[] = [];
  let t = 0;

  const scored = points.map((point) => {
    trace.push({ pointId: point.id, stage: "candidate-expansion", state: "candidate", timestampMs: t });
    t += 1;

    const vectorScore = cosineSimilarity(query.vector, point.vector);
    const metadataScore = labelOverlapScore(query.labels, point.labels);
    const final = 0.85 * vectorScore + 0.15 * metadataScore;
    return {
      pointId: point.id,
      score: { vector: vectorScore, graph: 0, metadata: metadataScore, final },
    };
  });

  scored.sort((a, b) => b.score.final - a.score.final);
  const topResults = scored.slice(0, TOP_K);
  const topIds = new Set(topResults.map((r) => r.pointId));

  for (const point of points) {
    trace.push({
      pointId: point.id,
      stage: "top-k",
      state: topIds.has(point.id) ? "top-result" : "rejected",
      timestampMs: t,
    });
    t += 1;
  }

  return {
    algorithm: "naive-scan",
    results: topResults,
    trace,
    pointsInspected: points.length,
    edgesTraversed: 0,
  };
}
