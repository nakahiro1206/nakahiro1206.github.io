Yes — this is a much sharper direction. You can frame it as **agent interaction science**, not “AI agents.” Think: agents as simple computational entities with perception, intention, memory, constraints, and communication protocols.

A strong title would be:

## **Interaction Observatory: A Rust/WASM Agent-Systems Lab**

**Pitch:**
An interactive scientific visualization playground for studying how simple agents coordinate, negotiate, signal, cooperate, compete, and form collective behavior under different communication rules.

Rust/WASM powers the simulation engine. React provides the experimental interface: parameter controls, live metrics, replay, network graphs, event logs, and visual analysis.

This gives you the “agent-to-agent / agent-to-human” theme without needing LLMs or real AI agents.

---

## Core concept

Instead of simulating “intelligence,” simulate **interaction dynamics**.

Each agent has:

```text
state = {
  position,
  goal,
  belief,
  confidence,
  attention,
  memory,
  trust,
  message_queue,
  local_observations
}
```

Agents do not need neural networks. They can use rule-based policies, finite-state machines, utility functions, or probabilistic decision rules.

That actually makes the project feel more research-like, because you can expose the mechanism clearly.

---

# Best version: “Protocol Garden”

This is the strongest idea.

## **Protocol Garden: Visualizing Multi-Agent Communication**

Agents move through a world while exchanging symbolic messages. The user can change the communication protocol and observe how group behavior changes.

Examples of protocols:

| Protocol         | Behavior                                                    |
| ---------------- | ----------------------------------------------------------- |
| No communication | Agents act only from local perception                       |
| Broadcast        | Every agent shouts observations to nearby agents            |
| Gossip           | Agents relay information gradually                          |
| Contract-net     | Agents bid for tasks                                        |
| Stigmergy        | Agents communicate indirectly through environmental markers |
| Reputation       | Agents weight messages by trust                             |
| Human steering   | User injects goals, warnings, or constraints                |

The visual appeal comes from seeing communication lines, belief fields, task allocation, trails, congestion, and emergent clusters.

The technical intrigue comes from exposing the interaction rules.

---

## What the user actually sees

Imagine a polished canvas:

* Small agents moving through a grid or continuous 2D space
* Goals, hazards, resources, or tasks appearing over time
* Messages traveling as animated pulses
* Trust links forming between agents
* Heatmaps showing collective belief
* Agents changing color/state based on confidence, stress, or role
* A side panel showing live metrics

Metrics could include:

```text
coordination efficiency
message overhead
average task completion time
belief divergence
consensus score
collision rate
trust network density
human intervention count
```

This instantly communicates scientific and technical depth.

---

## Best interaction model

Let the viewer run controlled experiments.

For example:

### Experiment 1: “Lost Swarm”

Agents must find resources in an unknown environment.

The user can switch between:

```text
local-only perception
broadcast messages
gossip protocol
stigmergic markers
human hints
```

Then the visualization shows how the swarm adapts.

The funny layer can be subtle:

* One preset called **“meeting-heavy organization”** where agents send too many messages and productivity drops.
* One called **“silent genius swarm”** where communication is disabled.
* One called **“overconfident intern”** where one agent sends high-confidence wrong information.

But the core remains serious: communication improves or degrades collective performance depending on overhead, trust, and noise.

---

# Strongest portfolio implementation

## **Interaction Observatory**

A research-style demo with three simulation modes:

### 1. **Consensus Field**

Agents begin with different beliefs about a hidden signal. They exchange messages and gradually converge — or fail to converge.

Shows:

* belief propagation
* consensus dynamics
* misinformation/noise
* trust weighting
* network topology effects

Visuals:

* agents as nodes
* belief represented by color/intensity
* animated message edges
* side plot of belief variance over time

Great research-style caption:

> “How quickly does a distributed population converge under limited, noisy communication?”

---

### 2. **Task Allocation Arena**

Agents must assign themselves to tasks with different rewards, distances, and capacities.

Shows:

* decentralized planning
* auction-style coordination
* contract-net protocol
* load balancing
* local versus global optimization

Visuals:

* tasks appear as targets
* agents bid with animated arcs
* winning bids form temporary links
* completed tasks pulse/disappear

Metrics:

```text
completion rate
average travel cost
failed assignments
coordination messages
resource utilization
```

This is very good for showing algorithmic sophistication.

---

### 3. **Human-in-the-Loop Steering**

The user becomes a limited-bandwidth supervisor. They can send high-level interventions, not direct commands.

Examples:

```text
mark region as dangerous
prioritize task cluster
broadcast uncertainty warning
freeze noisy agent
increase trust in selected agent
```

This directly addresses your interest in **agent-to-human interaction**.

The question becomes:

> “How much can a human improve a distributed system with sparse, high-level interventions?”

That is a compelling research-like framing.

---

## My recommended final concept

# **Interaction Observatory: Human-Steerable Multi-Agent Systems in the Browser**

Interaction Observatory is a Rust/WASM-powered scientific visualization playground for exploring communication, coordination, and human steering in multi-agent systems.

Rather than using real AI agents, it models agents as transparent rule-based entities with local perception, bounded memory, trust, and message-passing behavior. Users can switch between interaction protocols, inject high-level human signals, and observe how collective behavior changes through live metrics, network visualizations, and replayable experiments.

That pitch is serious, technical, and visually rich.

---

## What makes it visually nice

Use **three synchronized views**:

```text
1. World view
   Agents, resources, hazards, paths, communication pulses.

2. Network view
   Trust graph, message flow, influence relationships.

3. Metrics view
   Consensus, task completion, message cost, uncertainty.
```

The user should feel like they are operating a small research instrument, not playing a casual game.

A possible layout:

```text
┌──────────────────────────────┬─────────────────────┐
│                              │ Experiment Controls │
│        Agent World           ├─────────────────────┤
│                              │ Live Metrics        │
├──────────────────────────────┼─────────────────────┤
│      Communication Graph     │ Event Log / Replay  │
└──────────────────────────────┴─────────────────────┘
```

---

## Rust/WASM architecture

A clean technical structure:

```text
Rust simulation core
- agent state updates
- spatial indexing
- message routing
- task allocation
- trust update logic
- metrics computation

WASM boundary
- init_world(seed, config)
- step(dt)
- apply_human_signal(signal)
- set_protocol(protocol)
- export_snapshot()

React frontend
- experiment controls
- canvas/WebGL renderer
- charts and metrics
- replay timeline
- parameter presets
- method explanation panels
```

This gives you a strong engineering story.

---

## Algorithms you can use without “real AI”

These are credible and conceptually agent-like:

```text
Finite-state machines
Utility-based decision making
Boids / flocking
A* pathfinding
Ant-colony-style stigmergy
Gossip protocols
Consensus averaging
Contract-net task allocation
Reputation and trust updates
Bayesian-style belief updates
Markov decision rules
Cellular automata
```

You can describe it as **transparent agent modeling** rather than AI.

---

## Best demo scenario

I would build one polished scenario first:

# **Disaster Response Coordination**

Agents are rescue drones or field robots. The user is a human coordinator.

Agents must:

* discover incidents
* share local observations
* assign themselves to tasks
* avoid unsafe areas
* handle noisy reports
* update trust based on reliability
* respond to human high-level signals

User controls:

```text
Protocol: Local / Broadcast / Gossip / Contract-Net / Stigmergy
Noise: 0–50%
Message range
Agent count
Task spawn rate
Human signal budget
Trust decay
Replay speed
```

Scientific metrics:

```text
response latency
coverage
coordination cost
false-positive propagation
task completion rate
belief convergence
human intervention efficiency
```

This has a strong “research demo” vibe and is easy to explain.

---

## Subtle humor that does not weaken the seriousness

Use humor in labels, not in the concept.

Good:

```text
Preset: Too Many Meetings
Preset: Confidently Wrong Agent
Preset: Silent Swarm
Preset: Manager Mode
Tooltip: Message cost is not free, emotionally or computationally.
```

Avoid making the agents cartoonish. Keep the visualization elegant.

---

## Best one-sentence portfolio description

A browser-based multi-agent interaction observatory built with Rust, WebAssembly, and React, visualizing how communication protocols, trust dynamics, and sparse human intervention shape collective behavior in decentralized systems.

That is the direction I would pursue. It keeps the fun of interactive visualization, but the center of gravity is now **multi-agent systems, human-in-the-loop control, scientific visualization, and systems engineering**.

---

## Status (as of 2026-07-09)

Shipped: **Consensus Field** mode, as a standalone page at `/#observatory`
(linked from the homepage's new "Projects" section).

- Rust (`a2a/`) owns the whole simulation: agents with belief/confidence/trust,
  4 communication protocols (No Communication, Broadcast, Gossip,
  Reputation-Weighted), noisy local observation of a hidden signal, trust
  drift, and 3 presets ("Too Many Meetings", "Confidently Wrong Agent",
  "Silent Swarm").
- React (`src/components/observatory/`) is a thin canvas-2D + rAF renderer
  and control surface — no simulation logic lives there.
- CI (`.github/workflows/deploy.yml`) now builds the wasm crate before
  `vite build`; `a2a/pkg` stays gitignored (build output, not source).

## Next actions

- **UX clarity pass (in progress)** — first-time viewers can't tell what
  they're looking at or how the controls change behavior. Needs: plain-language
  intro copy, a per-protocol description that updates with the selector, a
  color/size legend for the world view, and short explanations of what each
  metric and slider actually measures.
- **Event log + replay timeline** — scrub back through a run, see what
  triggered a divergence. Descoped from the MVP; the `history` array in
  `World::snapshot` already gives a seed for this (currently only used for
  the variance sparkline).
- **Task Allocation Arena** — second simulation mode (decentralized
  auction/contract-net task assignment). Would reuse the same `World`-owning,
  canvas-rendering pattern established here.
- **Human-in-the-Loop Steering** — third mode; lets the user inject sparse
  high-level signals (mark a region dangerous, freeze a noisy agent, boost
  trust in one agent) rather than only tuning global sliders.
- **CI action pinning** — `.github/workflows/deploy.yml` pins
  `jetli/wasm-pack-action` by tag (`@v0.4.0`), not by commit SHA like the
  other actions in that file. Worth pinning to a SHA for consistency with the
  rest of the workflow.
- Once Consensus Field's clarity pass lands, consider whether the "research
  instrument" framing needs a one-time onboarding/tour rather than just
  static copy, given how much domain vocabulary (belief, confidence, trust,
  consensus) it currently assumes.
