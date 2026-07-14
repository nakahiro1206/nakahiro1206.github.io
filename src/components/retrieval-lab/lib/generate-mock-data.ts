import type { Chunk, DataPoint, EdgeType, GraphEdge, MockDataset } from "../types/point";
import { rgbToHsv, vectorToRgb } from "./color";

// Deterministic PRNG so the demo is reproducible across reloads (mulberry32).
function createRng(seed: number) {
  let a = seed;
  return function rng() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const CLUSTERS = [
  { id: "finance", topicCenter: 0.15, center2d: [-3.2, 1.6] as [number, number] },
  { id: "environment", topicCenter: 0.5, center2d: [3.0, 2.0] as [number, number] },
  { id: "technology", topicCenter: 0.85, center2d: [0.0, -2.6] as [number, number] },
];

const CHUNKS_PER_CLUSTER = 7;
const NEIGHBORS_PER_POINT = 4;
const EDGE_TYPES_CROSS_CLUSTER: EdgeType[] = ["CONTRADICTS", "DERIVED_FROM"];

function clamp01(x: number) {
  return Math.min(1, Math.max(0, x));
}

function distance3(a: [number, number, number], b: [number, number, number]) {
  return Math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2);
}

export function generateMockDataset(pointCount = 400, seed = 42): MockDataset {
  const rng = createRng(seed);
  const points: DataPoint[] = [];
  const chunks: Chunk[] = [];

  const perCluster = Math.floor(pointCount / CLUSTERS.length);

  for (const cluster of CLUSTERS) {
    for (let c = 0; c < CHUNKS_PER_CLUSTER; c++) {
      chunks.push({
        id: `${cluster.id}-C${c}`,
        clusterId: cluster.id,
        centroid: [
          clamp01(cluster.topicCenter + (rng() - 0.5) * 0.1),
          rng(),
          rng(),
        ],
      });
    }
  }

  let pointIndex = 0;
  for (const cluster of CLUSTERS) {
    const clusterChunks = chunks.filter((ch) => ch.clusterId === cluster.id);

    for (let i = 0; i < perCluster; i++) {
      const topic = clamp01(cluster.topicCenter + (rng() - 0.5) * 0.18);
      const importance = rng();
      const recency = rng();
      const vector: [number, number, number] = [topic, importance, recency];

      const nearestChunk = clusterChunks.reduce((best, ch) =>
        distance3(ch.centroid, vector) < distance3(best.centroid, vector) ? ch : best
      );

      const rgb = vectorToRgb(vector);
      const hsv = rgbToHsv(rgb);

      // Box-Muller jitter around the cluster's 2D center for the universe layout.
      const u1 = Math.max(rng(), 1e-6);
      const u2 = rng();
      const radius = Math.sqrt(-2 * Math.log(u1)) * 1.1;
      const angle = 2 * Math.PI * u2;

      const id = `P${String(pointIndex).padStart(3, "0")}`;
      points.push({
        id,
        vector,
        rgb,
        hsv,
        chunkId: nearestChunk.id,
        clusterId: cluster.id,
        labels: [cluster.id, importance > 0.6 ? "high-signal" : "baseline", recency > 0.6 ? "recent" : "archived"],
        importance,
        confidence: rng(),
        position2d: [
          cluster.center2d[0] + radius * Math.cos(angle),
          cluster.center2d[1] + radius * Math.sin(angle),
        ],
      });
      pointIndex++;
    }
  }

  const edges: GraphEdge[] = [];
  for (const point of points) {
    const sameCluster = points.filter((p) => p.clusterId === point.clusterId && p.id !== point.id);
    const ranked = sameCluster
      .map((p) => ({ p, d: distance3(p.vector, point.vector) }))
      .sort((a, b) => a.d - b.d)
      .slice(0, NEIGHBORS_PER_POINT);

    for (const { p, d } of ranked) {
      if (point.id < p.id) {
        edges.push({
          source: point.id,
          target: p.id,
          type: d < 0.15 ? "SIMILAR_TO" : "SAME_CATEGORY",
          weight: clamp01(1 - d),
        });
      }
    }

    // Sparse cross-cluster edges for variety (illustrates DERIVED_FROM/CONTRADICTS).
    if (rng() < 0.04) {
      const other = points[Math.floor(rng() * points.length)];
      if (other.clusterId !== point.clusterId && other.id !== point.id) {
        edges.push({
          source: point.id,
          target: other.id,
          type: EDGE_TYPES_CROSS_CLUSTER[Math.floor(rng() * EDGE_TYPES_CROSS_CLUSTER.length)],
          weight: clamp01(1 - distance3(other.vector, point.vector)),
        });
      }
    }
  }

  return { points, chunks, edges };
}
