import { PRESETS, PROTOCOLS } from "./types";
import type { PresetId, ProtocolId } from "./types";
import {
  button,
  buttonRow,
  controlLabel,
  controlRow,
  helpText,
  panel,
  panelTitle,
  presetButton,
  presetHint,
  primaryButton,
  rangeInput,
  selectEl,
  sliderHeader,
  sliderRow,
} from "./styles.css";

type Props = {
  protocol: ProtocolId;
  onProtocolChange: (p: ProtocolId) => void;
  agentCount: number;
  onAgentCountChange: (n: number) => void;
  noise: number;
  onNoiseChange: (n: number) => void;
  messageRange: number;
  onMessageRangeChange: (n: number) => void;
  obsProb: number;
  onObsProbChange: (n: number) => void;
  trustDecay: number;
  onTrustDecayChange: (n: number) => void;
  running: boolean;
  onToggleRunning: () => void;
  onStep: () => void;
  onReset: () => void;
  onPreset: (p: PresetId) => void;
};

const Slider = ({
  label,
  hint,
  value,
  min,
  max,
  step,
  onChange,
  format,
}: {
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format: (v: number) => string;
}) => (
  <div className={sliderRow}>
    <div className={sliderHeader}>
      <label className={controlLabel} title={hint}>
        {label}
      </label>
      <span className={controlLabel}>{format(value)}</span>
    </div>
    <input
      className={rangeInput}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      aria-label={label}
      title={hint}
    />
  </div>
);

export const ControlsPanel = (props: Props) => {
  return (
    <div className={panel}>
      <p className={panelTitle}>Experiment Controls</p>

      <div className={controlRow}>
        <label className={controlLabel} htmlFor="protocol">
          Protocol
        </label>
        <select
          id="protocol"
          className={selectEl}
          value={props.protocol}
          onChange={(e) => props.onProtocolChange(e.target.value as ProtocolId)}
        >
          {PROTOCOLS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
        <p className={helpText}>
          {PROTOCOLS.find((p) => p.id === props.protocol)?.description}
        </p>
      </div>

      <Slider
        label="Agent count"
        hint="How many agents are in the simulation. More agents means a denser, slower-moving network."
        value={props.agentCount}
        min={6}
        max={80}
        step={1}
        onChange={props.onAgentCountChange}
        format={(v) => `${v}`}
      />
      <Slider
        label="Noise"
        hint="How inaccurate each agent's private glimpse of the hidden signal is. Higher noise means agents start from worse individual guesses."
        value={props.noise}
        min={0}
        max={1}
        step={0.01}
        onChange={props.onNoiseChange}
        format={(v) => v.toFixed(2)}
      />
      <Slider
        label="Message range"
        hint="How far a message can travel. Small range means only nearby agents (in the canvas layout) can hear each other; large range approaches everyone hearing everyone."
        value={props.messageRange}
        min={0}
        max={800}
        step={10}
        onChange={props.onMessageRangeChange}
        format={(v) => `${Math.round(v)}px`}
      />
      <Slider
        label="Observation probability"
        hint="The chance, each step, that an agent takes a fresh personal reading of the hidden signal instead of relying only on what it already believes."
        value={props.obsProb}
        min={0}
        max={1}
        step={0.01}
        onChange={props.onObsProbChange}
        format={(v) => v.toFixed(2)}
      />
      <Slider
        label="Trust decay"
        hint="How fast an agent's trust in a specific neighbor moves toward 'we agree' or 'we disagree' after each exchange. Only changes behavior under Gossip and Reputation-Weighted, where trust affects how much a message is weighted."
        value={props.trustDecay}
        min={0}
        max={1}
        step={0.01}
        onChange={props.onTrustDecayChange}
        format={(v) => v.toFixed(2)}
      />

      <div className={buttonRow}>
        <button className={primaryButton} onClick={props.onToggleRunning}>
          {props.running ? "Pause" : "Play"}
        </button>
        <button className={button} onClick={props.onStep} disabled={props.running}>
          Step
        </button>
        <button className={button} onClick={props.onReset}>
          Reset
        </button>
      </div>

      <p className={panelTitle}>Presets</p>
      <div className={buttonRow}>
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            className={presetButton}
            onClick={() => props.onPreset(preset.id)}
            title={preset.hint}
          >
            {preset.label}
          </button>
        ))}
      </div>
      <p className={presetHint}>
        Message cost is not free, emotionally or computationally.
      </p>
    </div>
  );
};
