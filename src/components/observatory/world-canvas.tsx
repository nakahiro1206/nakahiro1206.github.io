import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import type { Snapshot } from "./types";
import { WORLD_HEIGHT, WORLD_WIDTH } from "./use-simulation";
import { canvas } from "./styles.css";

const beliefColor = (belief: number, confidence: number) => {
  const hue = 220 - 210 * belief;
  const lightness = 45 + 10 * (1 - confidence);
  return `hsl(${hue}deg 70% ${lightness}%)`;
};

export const WorldCanvas = ({
  snapshotRef,
}: {
  snapshotRef: RefObject<Snapshot | null>;
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    let raf: number;

    const draw = () => {
      raf = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
      ctx.fillStyle = "#fafafa";
      ctx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

      const snap = snapshotRef.current;
      if (!snap) return;

      const byId = new Map(snap.agents.map((a) => [a.id, a]));

      ctx.strokeStyle = "rgba(80, 80, 80, 0.15)";
      ctx.lineWidth = 1;
      for (const msg of snap.messages) {
        const from = byId.get(msg.from);
        const to = byId.get(msg.to);
        if (!from || !to) continue;
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();
      }

      for (const agent of snap.agents) {
        const radius = 5 + 6 * agent.confidence;
        ctx.beginPath();
        ctx.arc(agent.x, agent.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = beliefColor(agent.belief, agent.confidence);
        ctx.fill();

        if (agent.stubborn) {
          ctx.setLineDash([3, 3]);
          ctx.strokeStyle = "#111111";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(agent.x, agent.y, radius + 3, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [snapshotRef]);

  return (
    <canvas
      ref={canvasRef}
      width={WORLD_WIDTH}
      height={WORLD_HEIGHT}
      className={canvas}
    />
  );
};
