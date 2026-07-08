use std::collections::VecDeque;

use serde::Serialize;
use wasm_bindgen::prelude::*;

use crate::agent::{Agent, AgentView};
use crate::protocol::Protocol;
use crate::rng::Rng;
use crate::utils;

const HISTORY_CAP: usize = 300;
const SELF_UPDATE_RATE: f32 = 0.25;
const CONFIDENCE_GAIN: f32 = 0.015;

#[derive(Serialize, Clone)]
pub struct MessageEdge {
    pub from: u32,
    pub to: u32,
}

#[derive(Serialize)]
pub struct Metrics {
    pub step: u32,
    pub mean_belief: f32,
    pub variance: f32,
    pub consensus: f32,
    pub messages_this_step: u32,
    pub cumulative_messages: f64,
}

#[derive(Serialize)]
pub struct Snapshot {
    pub agents: Vec<AgentView>,
    pub messages: Vec<MessageEdge>,
    pub metrics: Metrics,
    pub history: Vec<f32>,
}

#[wasm_bindgen]
pub struct World {
    agents: Vec<Agent>,
    hidden_signal: f32,
    width: f32,
    height: f32,
    protocol: Protocol,
    noise: f32,
    message_range: f32,
    obs_prob: f32,
    trust_decay: f32,
    rng: Rng,
    seed: u32,
    agent_count: usize,
    step_count: u32,
    cumulative_messages: f64,
    last_messages: Vec<MessageEdge>,
    variance_history: VecDeque<f32>,
    last_mean: f32,
    last_variance: f32,
    last_consensus: f32,
}

#[wasm_bindgen]
impl World {
    #[wasm_bindgen(constructor)]
    pub fn new(seed: u32, agent_count: usize, width: f32, height: f32) -> World {
        utils::set_panic_hook();
        let mut world = World {
            agents: Vec::new(),
            hidden_signal: 0.0,
            width,
            height,
            protocol: Protocol::Broadcast,
            noise: 0.15,
            message_range: 160.0,
            obs_prob: 0.35,
            trust_decay: 0.08,
            rng: Rng::new(seed),
            seed,
            agent_count,
            step_count: 0,
            cumulative_messages: 0.0,
            last_messages: Vec::new(),
            variance_history: VecDeque::new(),
            last_mean: 0.0,
            last_variance: 0.0,
            last_consensus: 0.0,
        };
        world.populate();
        world
    }

    fn populate(&mut self) {
        self.agents.clear();
        self.hidden_signal = self.rng.next_f32();
        let n = self.agent_count;
        for i in 0..n {
            let x = self.rng.range(20.0, (self.width - 20.0).max(21.0));
            let y = self.rng.range(20.0, (self.height - 20.0).max(21.0));
            let vx = self.rng.range(-24.0, 24.0);
            let vy = self.rng.range(-24.0, 24.0);
            let belief = self.rng.next_f32();
            self.agents.push(Agent {
                id: i as u32,
                x,
                y,
                vx,
                vy,
                belief,
                confidence: 0.3,
                stubborn: false,
                trust: vec![0.5; n],
            });
        }
        self.step_count = 0;
        self.cumulative_messages = 0.0;
        self.last_messages.clear();
        self.variance_history.clear();
        self.recompute_metrics();
    }

    pub fn reset(&mut self, seed: u32) {
        self.seed = seed;
        self.rng = Rng::new(seed);
        self.populate();
    }

    pub fn set_agent_count(&mut self, count: usize) {
        self.agent_count = count.max(1);
        self.populate();
    }

    pub fn set_protocol(&mut self, protocol: &str) {
        self.protocol = Protocol::from_str(protocol);
    }

    #[wasm_bindgen(getter)]
    pub fn protocol(&self) -> String {
        self.protocol.as_str().to_string()
    }

    pub fn set_noise(&mut self, v: f32) {
        self.noise = v.clamp(0.0, 1.0);
    }

    pub fn set_message_range(&mut self, v: f32) {
        self.message_range = v.max(0.0);
    }

    pub fn set_obs_prob(&mut self, v: f32) {
        self.obs_prob = v.clamp(0.0, 1.0);
    }

    pub fn set_trust_decay(&mut self, v: f32) {
        self.trust_decay = v.clamp(0.0, 1.0);
    }

    #[wasm_bindgen(getter)]
    pub fn noise(&self) -> f32 {
        self.noise
    }

    #[wasm_bindgen(getter)]
    pub fn message_range(&self) -> f32 {
        self.message_range
    }

    #[wasm_bindgen(getter)]
    pub fn obs_prob(&self) -> f32 {
        self.obs_prob
    }

    #[wasm_bindgen(getter)]
    pub fn trust_decay(&self) -> f32 {
        self.trust_decay
    }

    #[wasm_bindgen(getter)]
    pub fn agent_count(&self) -> usize {
        self.agent_count
    }

    pub fn apply_preset(&mut self, name: &str) {
        match name {
            "too_many_meetings" => {
                self.protocol = Protocol::Broadcast;
                self.obs_prob = 0.9;
                self.message_range = self.width.max(self.height);
                self.noise = 0.1;
            }
            "confidently_wrong" => {
                self.protocol = Protocol::Broadcast;
                if let Some(agent) = self.agents.first_mut() {
                    agent.stubborn = true;
                    agent.belief = if agent.belief < 0.5 { 0.95 } else { 0.05 };
                    agent.confidence = 1.0;
                }
            }
            "silent_swarm" => {
                self.protocol = Protocol::NoComm;
            }
            _ => {}
        }
    }

    pub fn step(&mut self, dt: f32) {
        let n = self.agents.len();
        if n == 0 {
            return;
        }
        self.step_count += 1;
        self.observe();
        let messages = self.communicate();
        self.mv(dt);
        self.cumulative_messages += messages.len() as f64;
        self.last_messages = messages;
        self.recompute_metrics();
    }

    fn observe(&mut self) {
        let hidden_signal = self.hidden_signal;
        let noise = self.noise;
        let obs_prob = self.obs_prob;
        let rng = &mut self.rng;
        for agent in self.agents.iter_mut() {
            if agent.stubborn {
                continue;
            }
            if rng.next_f32() < obs_prob {
                let obs = (hidden_signal + rng.gaussian() * noise).clamp(0.0, 1.0);
                agent.belief =
                    (agent.belief + SELF_UPDATE_RATE * (obs - agent.belief)).clamp(0.0, 1.0);
                agent.confidence = (agent.confidence + CONFIDENCE_GAIN).min(1.0);
            }
        }
    }

    fn communicate(&mut self) -> Vec<MessageEdge> {
        let n = self.agents.len();
        let positions: Vec<(f32, f32)> = self.agents.iter().map(|a| (a.x, a.y)).collect();
        let beliefs: Vec<f32> = self.agents.iter().map(|a| a.belief).collect();
        let confidences: Vec<f32> = self.agents.iter().map(|a| a.confidence).collect();
        let range_sq = self.message_range * self.message_range;
        let weighted = self.protocol == Protocol::Reputation;

        let mut messages: Vec<MessageEdge> = Vec::new();
        let mut belief_updates: Vec<Option<f32>> = vec![None; n];
        let mut trust_updates: Vec<(usize, usize, f32)> = Vec::new();

        match self.protocol {
            Protocol::NoComm => {}
            Protocol::Broadcast | Protocol::Reputation => {
                for i in 0..n {
                    if self.agents[i].stubborn {
                        continue;
                    }
                    let mut weight_sum = confidences[i];
                    let mut belief_sum = beliefs[i] * confidences[i];
                    for j in 0..n {
                        if i == j {
                            continue;
                        }
                        let dx = positions[i].0 - positions[j].0;
                        let dy = positions[i].1 - positions[j].1;
                        if dx * dx + dy * dy > range_sq {
                            continue;
                        }
                        let trust = if weighted { self.agents[i].trust[j] } else { 1.0 };
                        let w = confidences[j] * trust;
                        belief_sum += beliefs[j] * w;
                        weight_sum += w;
                        messages.push(MessageEdge {
                            from: j as u32,
                            to: i as u32,
                        });
                        trust_updates.push((i, j, 1.0 - (beliefs[j] - beliefs[i]).abs()));
                    }
                    if weight_sum > 0.0 {
                        belief_updates[i] = Some(belief_sum / weight_sum);
                    }
                }
            }
            Protocol::Gossip => {
                for i in 0..n {
                    if self.agents[i].stubborn {
                        continue;
                    }
                    let neighbors: Vec<usize> = (0..n)
                        .filter(|&j| {
                            if j == i {
                                return false;
                            }
                            let dx = positions[i].0 - positions[j].0;
                            let dy = positions[i].1 - positions[j].1;
                            dx * dx + dy * dy <= range_sq
                        })
                        .collect();
                    if neighbors.is_empty() {
                        continue;
                    }
                    let pick = neighbors[(self.rng.next_u32() as usize) % neighbors.len()];
                    let trust = self.agents[i].trust[pick];
                    let w = (confidences[pick] * trust).clamp(0.0, 1.0);
                    belief_updates[i] = Some(beliefs[i] + 0.5 * w * (beliefs[pick] - beliefs[i]));
                    messages.push(MessageEdge {
                        from: pick as u32,
                        to: i as u32,
                    });
                    trust_updates.push((i, pick, 1.0 - (beliefs[pick] - beliefs[i]).abs()));
                }
            }
        }

        for i in 0..n {
            if let Some(b) = belief_updates[i] {
                self.agents[i].belief = b.clamp(0.0, 1.0);
                self.agents[i].confidence = (self.agents[i].confidence + 0.01).min(1.0);
            }
        }

        let decay = self.trust_decay;
        for (i, j, agreement) in trust_updates {
            let agreement = agreement.clamp(0.0, 1.0);
            let t = self.agents[i].trust[j];
            self.agents[i].trust[j] = (t + decay * (agreement - t)).clamp(0.0, 1.0);
        }

        messages
    }

    fn mv(&mut self, dt: f32) {
        let w = self.width;
        let h = self.height;
        for agent in self.agents.iter_mut() {
            agent.x += agent.vx * dt;
            agent.y += agent.vy * dt;
            if agent.x < 10.0 || agent.x > w - 10.0 {
                agent.vx = -agent.vx;
            }
            if agent.y < 10.0 || agent.y > h - 10.0 {
                agent.vy = -agent.vy;
            }
            agent.x = agent.x.clamp(10.0, w - 10.0);
            agent.y = agent.y.clamp(10.0, h - 10.0);
        }
    }

    fn recompute_metrics(&mut self) {
        let n = self.agents.len();
        if n == 0 {
            self.last_mean = 0.0;
            self.last_variance = 0.0;
            self.last_consensus = 1.0;
            return;
        }
        let mean: f32 = self.agents.iter().map(|a| a.belief).sum::<f32>() / n as f32;
        let variance: f32 =
            self.agents.iter().map(|a| (a.belief - mean).powi(2)).sum::<f32>() / n as f32;
        // Uniform belief over [0, 1] has variance ~1/12; use that as the
        // "no consensus at all" reference point for a 0..1 consensus score.
        let consensus = 1.0 - (variance / (1.0 / 12.0)).min(1.0);

        self.last_mean = mean;
        self.last_variance = variance;
        self.last_consensus = consensus;

        self.variance_history.push_back(variance);
        if self.variance_history.len() > HISTORY_CAP {
            self.variance_history.pop_front();
        }
    }

    pub fn snapshot(&self) -> Result<JsValue, JsValue> {
        let snapshot = Snapshot {
            agents: self.agents.iter().map(|a| a.view()).collect(),
            messages: self.last_messages.clone(),
            metrics: Metrics {
                step: self.step_count,
                mean_belief: self.last_mean,
                variance: self.last_variance,
                consensus: self.last_consensus,
                messages_this_step: self.last_messages.len() as u32,
                cumulative_messages: self.cumulative_messages,
            },
            history: self.variance_history.iter().cloned().collect(),
        };
        serde_wasm_bindgen::to_value(&snapshot).map_err(|e| JsValue::from_str(&e.to_string()))
    }
}
