export type AgentView = {
  id: number;
  x: number;
  y: number;
  belief: number;
  confidence: number;
  stubborn: boolean;
};

export type MessageEdge = {
  from: number;
  to: number;
};

export type Metrics = {
  step: number;
  mean_belief: number;
  variance: number;
  consensus: number;
  messages_this_step: number;
  cumulative_messages: number;
};

export type Snapshot = {
  agents: AgentView[];
  messages: MessageEdge[];
  metrics: Metrics;
  history: number[];
};

export type ProtocolId = "no_comm" | "broadcast" | "gossip" | "reputation";

export const PROTOCOLS: { id: ProtocolId; label: string; description: string }[] = [
  {
    id: "no_comm",
    label: "No Communication",
    description:
      "Agents never talk to each other. Each one only updates its belief from its own noisy glimpses of the hidden signal — so beliefs stay scattered no matter how long it runs.",
  },
  {
    id: "broadcast",
    label: "Broadcast",
    description:
      "Every step, each agent hears from every other agent within range and averages their beliefs, weighted by how confident each speaker is. Convergence is usually fast, but every one of those exchanges counts as a message.",
  },
  {
    id: "gossip",
    label: "Gossip",
    description:
      "Each agent talks to just one random neighbor in range per step, instead of everyone. Beliefs still spread, but more slowly and with far fewer messages than Broadcast.",
  },
  {
    id: "reputation",
    label: "Reputation-Weighted",
    description:
      "Like Broadcast, but agents also weight incoming beliefs by trust, which rises when a neighbor's belief keeps agreeing with theirs and falls when it doesn't. Persistently wrong or misleading agents get gradually tuned out.",
  },
];

export type PresetId = "too_many_meetings" | "confidently_wrong" | "silent_swarm";

export const PRESETS: { id: PresetId; label: string; hint: string }[] = [
  {
    id: "too_many_meetings",
    label: "Too Many Meetings",
    hint: "Broadcast, high observation rate, whole-field range — watch message overhead spike",
  },
  {
    id: "confidently_wrong",
    label: "Confidently Wrong Agent",
    hint: "One agent locks onto an extreme belief at full confidence and never updates",
  },
  {
    id: "silent_swarm",
    label: "Silent Swarm",
    hint: "No communication — each agent only trusts its own noisy observations",
  },
];
