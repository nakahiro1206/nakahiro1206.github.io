import { useEffect, useRef } from "react";
import Sigma from "sigma";
import type { EdgeDisplayData, NodeDisplayData } from "sigma/types";
import type { EdgeGraphAttributes, PointGraphAttributes } from "../lib/build-graph";
import { useRetrievalStore } from "../stores/retrieval-store";
import type { PointVisualState } from "../types/retrieval";
import { canvasWrap, empty, sigmaMount } from "./styles.css";

type PointSigma = Sigma<PointGraphAttributes, EdgeGraphAttributes>;

const STATE_COLOR: Record<PointVisualState, string | null> = {
  "not-inspected": "#333333",
  "selected-chunk": "#8fb8ff",
  candidate: "#8fb8ff",
  "graph-expanded": "#ffd27f",
  rejected: "#555555",
  "top-result": "#ff5f8f",
};

export function GraphRun() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sigmaRef = useRef<PointSigma | null>(null);
  const graph = useRetrievalStore((s) => s.graph);
  const activeResult = useRetrievalStore((s) => s.activeResult);
  const isKnowledgeGraphRun = activeResult?.algorithm === "knowledge-graph";

  useEffect(() => {
    if (!containerRef.current) return;
    const sigma: PointSigma = new Sigma(graph, containerRef.current, {
      renderLabels: false,
      defaultEdgeColor: "rgba(255, 255, 255, 0.06)",
    });
    sigmaRef.current = sigma;
    return () => {
      sigma.kill();
      sigmaRef.current = null;
    };
    // Re-created only when the underlying graph instance changes (dataset regenerated).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [graph]);

  useEffect(() => {
    const sigma = sigmaRef.current;
    if (!sigma) return;

    const lastStateByPoint = new Map<string, PointVisualState>();
    if (isKnowledgeGraphRun && activeResult) {
      for (const event of activeResult.trace) {
        lastStateByPoint.set(event.pointId, event.state);
      }
    }

    sigma.setSetting("nodeReducer", (node, data): Partial<NodeDisplayData> => {
      if (!isKnowledgeGraphRun) {
        return { x: data.x, y: data.y, size: data.size, color: data.color, label: data.label };
      }
      const state = lastStateByPoint.get(node) ?? "not-inspected";
      const isTopResult = state === "top-result";
      return {
        x: data.x,
        y: data.y,
        label: data.label,
        color: STATE_COLOR[state] ?? data.color,
        size: isTopResult ? data.size * 1.8 : state === "not-inspected" ? data.size * 0.6 : data.size,
        zIndex: isTopResult ? 2 : state === "not-inspected" ? 0 : 1,
      };
    });

    sigma.setSetting("edgeReducer", (edge, data): Partial<EdgeDisplayData> => {
      if (!isKnowledgeGraphRun) return { size: Math.max(0.5, data.weight) };
      const [source, target] = sigma.getGraph().extremities(edge);
      const bothDiscovered = lastStateByPoint.has(source) && lastStateByPoint.has(target);
      return bothDiscovered
        ? { color: "rgba(255, 210, 127, 0.5)", size: 1.5 }
        : { hidden: true };
    });

    sigma.refresh();
  }, [activeResult, isKnowledgeGraphRun]);

  return (
    <div className={canvasWrap}>
      {/* Dedicated to sigma alone — it manages this node's children imperatively,
          so no React-rendered sibling may live inside it (React and sigma would
          fight over the same DOM node's children). */}
      <div className={sigmaMount} ref={containerRef} />
      {!isKnowledgeGraphRun && (
        <p className={empty}>Run the "Knowledge graph" algorithm to see entry nodes, traversed edges, and top results.</p>
      )}
    </div>
  );
}
