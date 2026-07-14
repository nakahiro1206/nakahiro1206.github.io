export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface HSV {
  h: number;
  s: number;
  v: number;
}

export interface DataPoint {
  id: string;
  vector: [number, number, number];
  rgb: RGB;
  hsv: HSV;
  chunkId: string;
  clusterId: string;
  labels: string[];
  importance: number;
  confidence: number;
  position2d: [number, number];
}

export interface Chunk {
  id: string;
  clusterId: string;
  centroid: [number, number, number];
}

export type EdgeType =
  | "SIMILAR_TO"
  | "DERIVED_FROM"
  | "PRECEDES"
  | "SAME_CATEGORY"
  | "CONTRADICTS";

export interface GraphEdge {
  source: string;
  target: string;
  type: EdgeType;
  weight: number;
}

export interface MockDataset {
  points: DataPoint[];
  chunks: Chunk[];
  edges: GraphEdge[];
}
