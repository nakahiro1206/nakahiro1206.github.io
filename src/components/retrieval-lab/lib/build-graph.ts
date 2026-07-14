import { UndirectedGraph } from "graphology";
import type { DataPoint, GraphEdge } from "../types/point";
import { rgbToCss } from "./color";

// x/y/size/color/label are the flat attributes sigma reads directly for rendering;
// `point` carries the full mock record for the retrieval algorithms.
export interface PointGraphAttributes {
  point: DataPoint;
  x: number;
  y: number;
  size: number;
  color: string;
  label: string;
}

// `relation` (not `type`) — sigma reserves the `type` attribute key on edges
// to pick its rendering program, so our edge kind lives under a different key.
export interface EdgeGraphAttributes {
  relation: GraphEdge["type"];
  weight: number;
}

export type PointGraph = UndirectedGraph<PointGraphAttributes, EdgeGraphAttributes>;

export function buildGraph(points: DataPoint[], edges: GraphEdge[]): PointGraph {
  const graph: PointGraph = new UndirectedGraph();

  for (const point of points) {
    graph.addNode(point.id, {
      point,
      x: point.position2d[0],
      y: point.position2d[1],
      size: 3 + point.importance * 5,
      color: rgbToCss(point.rgb),
      label: point.id,
    });
  }

  for (const edge of edges) {
    if (!graph.hasNode(edge.source) || !graph.hasNode(edge.target)) continue;
    if (graph.hasEdge(edge.source, edge.target)) continue;
    graph.addEdge(edge.source, edge.target, { relation: edge.type, weight: edge.weight });
  }

  return graph;
}
