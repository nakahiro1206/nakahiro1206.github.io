export type RetrievalStage =
  | "idle"
  | "chunk-selection"
  | "candidate-expansion"
  | "similarity-scoring"
  | "graph-traversal"
  | "top-k";

export type PointVisualState =
  | "not-inspected"
  | "selected-chunk"
  | "candidate"
  | "graph-expanded"
  | "rejected"
  | "top-result";

export interface TraceEvent {
  pointId: string;
  stage: RetrievalStage;
  state: PointVisualState;
  timestampMs: number;
}

export interface ScoreBreakdown {
  vector: number;
  graph: number;
  metadata: number;
  final: number;
}

export interface RankedResult {
  pointId: string;
  score: ScoreBreakdown;
}

export type AlgorithmId = "naive-scan" | "chunked-rag" | "knowledge-graph" | "keyword-baseline";

export interface AlgorithmRunResult {
  algorithm: AlgorithmId;
  results: RankedResult[];
  trace: TraceEvent[];
  pointsInspected: number;
  edgesTraversed: number;
}

export interface RetrievalQuery {
  vector: [number, number, number];
  labels: string[];
}
