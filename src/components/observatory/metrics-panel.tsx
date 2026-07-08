import type { Metrics } from "./types";
import {
  metricCaption,
  metricLabel,
  metricsGrid,
  metricValue,
  panel,
  panelTitle,
  sparkline,
} from "./styles.css";

const formatConsensus = (v: number) => `${Math.round(v * 100)}%`;

export const MetricsPanel = ({
  metrics,
  history,
}: {
  metrics: Metrics;
  history: number[];
}) => {
  const max = Math.max(...history, 0.0001);
  const points = history
    .map((v, i) => {
      const x = (i / Math.max(history.length - 1, 1)) * 100;
      const y = 100 - (v / max) * 100;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <div className={panel}>
      <p className={panelTitle}>Metrics</p>
      <div className={metricsGrid}>
        <div>
          <p className={metricLabel}>Step</p>
          <p className={metricValue}>{metrics.step}</p>
          <p className={metricCaption}>Simulation ticks elapsed</p>
        </div>
        <div>
          <p className={metricLabel}>Consensus</p>
          <p className={metricValue}>{formatConsensus(metrics.consensus)}</p>
          <p className={metricCaption}>How tightly agents agree — 100% means every belief is nearly identical</p>
        </div>
        <div>
          <p className={metricLabel}>Messages / step</p>
          <p className={metricValue}>{metrics.messages_this_step}</p>
          <p className={metricCaption}>Belief exchanges happening right now</p>
        </div>
        <div>
          <p className={metricLabel}>Total messages</p>
          <p className={metricValue}>{Math.round(metrics.cumulative_messages)}</p>
          <p className={metricCaption}>Running cost of communication so far</p>
        </div>
      </div>
      <p className={metricLabel}>Belief variance (history)</p>
      <p className={metricCaption}>
        How spread out beliefs are over time — a flat line near zero means the group has settled
      </p>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={sparkline}>
        <polyline
          points={points}
          fill="none"
          stroke="#111111"
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
};
