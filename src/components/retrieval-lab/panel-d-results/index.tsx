import { useRetrievalStore } from "../stores/retrieval-store";
import { rgbToCss } from "../lib/color";
import { bar, barLabel, barTrack, card, empty, list, rank, swatch } from "./styles.css";

export function PanelDResults() {
  const activeResult = useRetrievalStore((s) => s.activeResult);
  const points = useRetrievalStore((s) => s.dataset.points);
  const pointsById = new Map(points.map((p) => [p.id, p]));

  if (!activeResult) {
    return <div className={empty}>Run a retrieval query to see ranked results.</div>;
  }

  return (
    <div>
      <p className={empty}>
        {activeResult.algorithm} — inspected {activeResult.pointsInspected} of {points.length} points
        {activeResult.edgesTraversed > 0 ? `, traversed ${activeResult.edgesTraversed} edges` : ""}
      </p>
      <ol className={list}>
        {activeResult.results.map((result, i) => {
          const point = pointsById.get(result.pointId);
          if (!point) return null;
          return (
            <li key={result.pointId} className={card}>
              <span className={rank}>{i + 1}</span>
              <span className={swatch} style={{ background: rgbToCss(point.rgb) }} />
              <div style={{ flex: 1 }}>
                <div>
                  <strong>{point.id}</strong> — similarity {result.score.final.toFixed(2)}
                </div>
                <div className={barLabel}>Vector {result.score.vector.toFixed(2)}</div>
                <div className={barTrack}>
                  <div className={bar} style={{ width: `${result.score.vector * 100}%` }} />
                </div>
                <div className={barLabel}>Graph {result.score.graph.toFixed(2)}</div>
                <div className={barTrack}>
                  <div className={bar} style={{ width: `${result.score.graph * 100}%` }} />
                </div>
                <div className={barLabel}>Metadata {result.score.metadata.toFixed(2)}</div>
                <div className={barTrack}>
                  <div className={bar} style={{ width: `${result.score.metadata * 100}%` }} />
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
