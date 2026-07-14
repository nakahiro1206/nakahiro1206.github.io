import { useState } from "react";
import { useRetrievalStore } from "../stores/retrieval-store";
import { rgbToCss, vectorToRgb } from "../lib/color";
import type { AlgorithmId } from "../types/retrieval";
import { field, label, panel, runButton, selectEl, sliderRow, swatch } from "./styles.css";

const PRESETS: { name: string; vector: [number, number, number]; labels: string[] }[] = [
  { name: "high-priority recent technology signal", vector: [0.82, 0.74, 0.91], labels: ["technology", "recent"] },
  { name: "stable finance baseline", vector: [0.15, 0.4, 0.2], labels: ["finance", "baseline"] },
  { name: "archived environment note", vector: [0.5, 0.2, 0.1], labels: ["environment", "archived"] },
];

const ALGORITHMS: { id: AlgorithmId; label: string }[] = [
  { id: "naive-scan", label: "Naïve scan (classic baseline)" },
  { id: "chunked-rag", label: "Chunked RAG" },
  { id: "knowledge-graph", label: "Knowledge graph" },
  { id: "keyword-baseline", label: "Keyword match (exact-label baseline)" },
];

export function PanelBQuery() {
  const query = useRetrievalStore((s) => s.query);
  const setQueryVector = useRetrievalStore((s) => s.setQueryVector);
  const setQueryLabels = useRetrievalStore((s) => s.setQueryLabels);
  const selectedAlgorithm = useRetrievalStore((s) => s.selectedAlgorithm);
  const setSelectedAlgorithm = useRetrievalStore((s) => s.setSelectedAlgorithm);
  const weights = useRetrievalStore((s) => s.weights);
  const setWeights = useRetrievalStore((s) => s.setWeights);
  const runRetrieval = useRetrievalStore((s) => s.runRetrieval);

  const [topic, setTopic] = useState(query.vector[0]);
  const [importance, setImportance] = useState(query.vector[1]);
  const [recency, setRecency] = useState(query.vector[2]);
  const [labels, setLabels] = useState(query.labels);

  const previewRgb = vectorToRgb([topic, importance, recency]);

  const handleRun = () => {
    setQueryVector([topic, importance, recency]);
    setQueryLabels(labels);
    runRetrieval();
  };

  const applyPreset = (preset: (typeof PRESETS)[number]) => {
    setTopic(preset.vector[0]);
    setImportance(preset.vector[1]);
    setRecency(preset.vector[2]);
    setLabels(preset.labels);
  };

  return (
    <div className={panel}>
      <div className={sliderRow}>
        <div className={swatch} style={{ background: rgbToCss(previewRgb) }} />
        <div>
          <div className={label}>Query color preview</div>
          <div>{rgbToCss(previewRgb)}</div>
        </div>
      </div>

      <label className={field}>
        Topic ({topic.toFixed(2)})
        <input type="range" min={0} max={1} step={0.01} value={topic} onChange={(e) => setTopic(Number(e.target.value))} />
      </label>
      <label className={field}>
        Importance ({importance.toFixed(2)})
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={importance}
          onChange={(e) => setImportance(Number(e.target.value))}
        />
      </label>
      <label className={field}>
        Recency ({recency.toFixed(2)})
        <input type="range" min={0} max={1} step={0.01} value={recency} onChange={(e) => setRecency(Number(e.target.value))} />
      </label>

      <div className={sliderRow}>
        {PRESETS.map((preset) => (
          <button key={preset.name} type="button" onClick={() => applyPreset(preset)} className={runButton}>
            {preset.name}
          </button>
        ))}
      </div>

      <div className={label}>Query labels (used by keyword match): {labels.join(", ")}</div>

      <label className={field}>
        Algorithm
        <select
          className={selectEl}
          value={selectedAlgorithm}
          onChange={(e) => setSelectedAlgorithm(e.target.value as AlgorithmId)}
        >
          {ALGORITHMS.map((a) => (
            <option key={a.id} value={a.id}>
              {a.label}
            </option>
          ))}
        </select>
      </label>

      {selectedAlgorithm === "knowledge-graph" && (
        <>
          <label className={field}>
            Vector weight ({weights.vector.toFixed(2)})
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={weights.vector}
              onChange={(e) => setWeights({ ...weights, vector: Number(e.target.value) })}
            />
          </label>
          <label className={field}>
            Graph weight ({weights.graph.toFixed(2)})
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={weights.graph}
              onChange={(e) => setWeights({ ...weights, graph: Number(e.target.value) })}
            />
          </label>
          <label className={field}>
            Metadata weight ({weights.metadata.toFixed(2)})
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={weights.metadata}
              onChange={(e) => setWeights({ ...weights, metadata: Number(e.target.value) })}
            />
          </label>
        </>
      )}

      <button type="button" onClick={handleRun} className={runButton}>
        Run retrieval
      </button>
    </div>
  );
}
