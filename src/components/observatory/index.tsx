import { ControlsPanel } from "./controls-panel";
import { MetricsPanel } from "./metrics-panel";
import {
  backLink,
  caption,
  header,
  intro,
  layout,
  legend,
  legendGradient,
  legendItem,
  legendRing,
  legendSwatch,
  page,
  sideColumn,
  subtitle,
  title,
  worldColumn,
} from "./styles.css";
import { useSimulation } from "./use-simulation";
import { WorldCanvas } from "./world-canvas";

export const Observatory = () => {
  const sim = useSimulation();

  return (
    <main className={page}>
      <header className={header}>
        <a className={backLink} href="#">
          ← Back
        </a>
        <h1 className={title}>Interaction Observatory</h1>
        <p className={subtitle}>
          Consensus Field — belief convergence under different communication protocols
        </p>
        <p className={intro}>
          There's a hidden number between 0 and 1 that none of the agents below can see
          directly. Each one only gets noisy personal glimpses of it, so left alone their
          guesses ("beliefs") stay scattered. Whether — and how fast — the group settles on
          the right answer depends entirely on how they're allowed to talk to each other.
          Pick a protocol on the right and watch the dots either cluster into one color or
          stay scattered.
        </p>
      </header>

      <div className={layout}>
        <div className={worldColumn}>
          <WorldCanvas snapshotRef={sim.snapshotRef} />
          <div className={legend}>
            <div className={legendItem}>
              <span className={legendGradient} />
              <span>belief: low → high</span>
            </div>
            <div className={legendItem}>
              <span className={legendSwatch} style={{ transform: "scale(0.7)" }} />
              <span className={legendSwatch} style={{ transform: "scale(1.3)" }} />
              <span>size = confidence</span>
            </div>
            <div className={legendItem}>
              <span className={legendRing} />
              <span>stubborn agent (ignores new evidence)</span>
            </div>
            <div className={legendItem}>
              <span>— faint lines: messages sent this step</span>
            </div>
          </div>
          <p className={caption}>
            Every dot is one agent. When a protocol lets agents share beliefs, you'll see
            lines flicker between them each step — that's the "cost" side of the tradeoff:
            faster agreement, but more communication.
          </p>
        </div>
        <div className={sideColumn}>
          <ControlsPanel
            protocol={sim.protocol}
            onProtocolChange={sim.setProtocol}
            agentCount={sim.agentCount}
            onAgentCountChange={sim.setAgentCount}
            noise={sim.noise}
            onNoiseChange={sim.setNoise}
            messageRange={sim.messageRange}
            onMessageRangeChange={sim.setMessageRange}
            obsProb={sim.obsProb}
            onObsProbChange={sim.setObsProb}
            trustDecay={sim.trustDecay}
            onTrustDecayChange={sim.setTrustDecay}
            running={sim.running}
            onToggleRunning={() => sim.setRunning((r) => !r)}
            onStep={sim.step}
            onReset={sim.reset}
            onPreset={sim.applyPreset}
          />
          <MetricsPanel metrics={sim.metrics} history={sim.history} />
        </div>
      </div>
    </main>
  );
};
