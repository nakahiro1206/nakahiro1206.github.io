import { create } from "zustand";
import { generateMockDataset } from "../lib/generate-mock-data";
import { buildGraph, type PointGraph } from "../lib/build-graph";
import { chunkedRag } from "../lib/retrieval/chunked-rag";
import { naiveScan } from "../lib/retrieval/naive-scan";
import { knowledgeGraph } from "../lib/retrieval/knowledge-graph";
import { keywordBaseline } from "../lib/retrieval/keyword-baseline";
import type { MockDataset } from "../types/point";
import type { AlgorithmId, AlgorithmRunResult, RetrievalQuery } from "../types/retrieval";

interface ScoreWeights {
  vector: number;
  graph: number;
  metadata: number;
}

interface RetrievalState {
  dataset: MockDataset;
  graph: PointGraph;
  query: RetrievalQuery;
  weights: ScoreWeights;
  selectedAlgorithm: AlgorithmId;
  activeResult: AlgorithmRunResult | null;
  hoveredPointId: string | null;

  setQueryVector: (vector: [number, number, number]) => void;
  setQueryLabels: (labels: string[]) => void;
  setWeights: (weights: ScoreWeights) => void;
  setSelectedAlgorithm: (algorithm: AlgorithmId) => void;
  setHoveredPointId: (id: string | null) => void;
  regenerateDataset: (seed?: number) => void;
  runRetrieval: () => void;
}

const DEFAULT_QUERY: RetrievalQuery = {
  vector: [0.82, 0.74, 0.91],
  labels: ["technology", "recent"],
};

function runAlgorithm(
  algorithm: AlgorithmId,
  query: RetrievalQuery,
  dataset: MockDataset,
  graph: PointGraph,
  weights: ScoreWeights
): AlgorithmRunResult {
  switch (algorithm) {
    case "naive-scan":
      return naiveScan(query, dataset.points);
    case "knowledge-graph":
      return knowledgeGraph(query, graph, weights);
    case "keyword-baseline":
      return keywordBaseline(query, dataset.points);
    case "chunked-rag":
    default:
      return chunkedRag(query, dataset.points, dataset.chunks);
  }
}

function initialDataset() {
  const dataset = generateMockDataset();
  return { dataset, graph: buildGraph(dataset.points, dataset.edges) };
}

export const useRetrievalStore = create<RetrievalState>((set, get) => {
  const { dataset, graph } = initialDataset();

  return {
    dataset,
    graph,
    query: DEFAULT_QUERY,
    weights: { vector: 0.6, graph: 0.25, metadata: 0.15 },
    selectedAlgorithm: "chunked-rag",
    activeResult: null,
    hoveredPointId: null,

    setQueryVector: (vector) => set((state) => ({ query: { ...state.query, vector } })),
    setQueryLabels: (labels) => set((state) => ({ query: { ...state.query, labels } })),
    setWeights: (weights) => set({ weights }),
    setSelectedAlgorithm: (selectedAlgorithm) => set({ selectedAlgorithm }),
    setHoveredPointId: (hoveredPointId) => set({ hoveredPointId }),
    regenerateDataset: (seed = Math.floor(Math.random() * 1e6)) => {
      const newDataset = generateMockDataset(400, seed);
      set({
        dataset: newDataset,
        graph: buildGraph(newDataset.points, newDataset.edges),
        activeResult: null,
      });
    },
    runRetrieval: () => {
      const { selectedAlgorithm, query, dataset, graph, weights } = get();
      const activeResult = runAlgorithm(selectedAlgorithm, query, dataset, graph, weights);
      set({ activeResult });
    },
  };
});
