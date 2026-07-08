import { useEffect, useRef, useState } from "react";
import { World } from "@a2a/pkg";
import type { Metrics, PresetId, ProtocolId, Snapshot } from "./types";

export const WORLD_WIDTH = 720;
export const WORLD_HEIGHT = 420;
const DEFAULT_AGENT_COUNT = 32;
const METRICS_PUSH_INTERVAL_MS = 150;

const DEFAULT_METRICS: Metrics = {
  step: 0,
  mean_belief: 0,
  variance: 0,
  consensus: 1,
  messages_this_step: 0,
  cumulative_messages: 0,
};

const randomSeed = () => Math.floor(Math.random() * 0xffffffff) || 1;

export const useSimulation = () => {
  const worldRef = useRef<World | null>(null);
  const snapshotRef = useRef<Snapshot | null>(null);
  const runningRef = useRef(true);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const lastMetricsPushRef = useRef(0);

  const [running, setRunning] = useState(true);
  const [metrics, setMetrics] = useState<Metrics>(DEFAULT_METRICS);
  const [history, setHistory] = useState<number[]>([]);
  const [protocol, setProtocol] = useState<ProtocolId>("broadcast");
  const [agentCount, setAgentCount] = useState(DEFAULT_AGENT_COUNT);
  const [noise, setNoise] = useState(0.15);
  const [messageRange, setMessageRange] = useState(160);
  const [obsProb, setObsProb] = useState(0.35);
  const [trustDecay, setTrustDecay] = useState(0.08);

  useEffect(() => {
    runningRef.current = running;
  }, [running]);

  const pullSnapshot = (world: World, force: boolean) => {
    const snap = world.snapshot() as Snapshot;
    snapshotRef.current = snap;

    const now = performance.now();
    if (force || now - lastMetricsPushRef.current > METRICS_PUSH_INTERVAL_MS) {
      lastMetricsPushRef.current = now;
      setMetrics(snap.metrics);
      setHistory(snap.history);
    }
  };

  useEffect(() => {
    const world = new World(randomSeed(), DEFAULT_AGENT_COUNT, WORLD_WIDTH, WORLD_HEIGHT);
    worldRef.current = world;
    pullSnapshot(world, true);

    const tick = (time: number) => {
      const last = lastTimeRef.current ?? time;
      const dt = Math.min((time - last) / 1000, 0.1);
      lastTimeRef.current = time;

      if (runningRef.current) {
        world.step(dt);
        pullSnapshot(world, false);
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      worldRef.current = null;
      world.free();
    };
    // World is created once and lives for the component's lifetime; all
    // controls below mutate it imperatively instead of recreating it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => worldRef.current?.set_protocol(protocol), [protocol]);
  useEffect(() => worldRef.current?.set_noise(noise), [noise]);
  useEffect(() => worldRef.current?.set_message_range(messageRange), [messageRange]);
  useEffect(() => worldRef.current?.set_obs_prob(obsProb), [obsProb]);
  useEffect(() => worldRef.current?.set_trust_decay(trustDecay), [trustDecay]);
  useEffect(() => worldRef.current?.set_agent_count(agentCount), [agentCount]);

  const step = () => {
    const world = worldRef.current;
    if (!world) return;
    world.step(1 / 60);
    pullSnapshot(world, true);
  };

  const reset = () => {
    const world = worldRef.current;
    if (!world) return;
    world.reset(randomSeed());
    pullSnapshot(world, true);
  };

  const applyPreset = (preset: PresetId) => {
    const world = worldRef.current;
    if (!world) return;
    world.apply_preset(preset);
    setProtocol(world.protocol as ProtocolId);
    setNoise(world.noise);
    setMessageRange(world.message_range);
    setObsProb(world.obs_prob);
    setTrustDecay(world.trust_decay);
    pullSnapshot(world, true);
  };

  return {
    snapshotRef,
    running,
    setRunning,
    metrics,
    history,
    protocol,
    setProtocol,
    agentCount,
    setAgentCount,
    noise,
    setNoise,
    messageRange,
    setMessageRange,
    obsProb,
    setObsProb,
    trustDecay,
    setTrustDecay,
    step,
    reset,
    applyPreset,
  };
};
