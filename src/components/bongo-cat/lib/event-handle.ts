import { useEffect } from "react";

// ── Event Types ──────────────────────────────────────────────────────────

/**
 * MouseMove x/y are 0..1 ratios relative to the widget container, not
 * absolute screen coordinates (there is no global OS mouse hook in a
 * browser — every consumer treats them as ratios).
 */
export type Live2DEvent =
  | { type: "KeyPress"; key: string }
  | { type: "KeyRelease"; key: string }
  | { type: "MouseMove"; x: number; y: number }
  | { type: "MousePress"; button: "Left" | "Right" }
  | { type: "MouseRelease"; button: "Left" | "Right" }
  | { type: "PlayMotion"; group: string; name: string }
  | { type: "PlayExpression"; name: string };

export type Live2DEventType = Live2DEvent["type"];

/** Narrows the full union to the specific event shape for a given type key. */
export type Live2DEventOf<T extends Live2DEventType> = Extract<
  Live2DEvent,
  { type: T }
>;

// ── Bus ──────────────────────────────────────────────────────────────────

type AnyHandler = (event: never) => void;

interface Live2DEventBus {
  emit(event: Live2DEvent): void;
  on<T extends Live2DEventType>(
    type: T,
    handler: (event: Live2DEventOf<T>) => void
  ): () => void;
}

// Every open tab/window on the page shares this channel name, so whichever
// one is actively focused and capturing real input relays its events to
// all the others.
const BROADCAST_CHANNEL_NAME = "bongo-cat:live2d-events";

function createBroadcastChannel(): BroadcastChannel | null {
  if (typeof window === "undefined" || typeof BroadcastChannel === "undefined") {
    return null;
  }
  // Persisted on `window` for the same reason as the bus itself — HMR must
  // not spawn a second channel, since a second local instance would receive
  // (and thus double-apply) this window's own broadcasts.
  if (window.__bongoCatBroadcastChannel) return window.__bongoCatBroadcastChannel;
  const channel = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
  window.__bongoCatBroadcastChannel = channel;
  return channel;
}

class LocalLive2DEventBusImpl implements Live2DEventBus {
  private readonly handlers = new Map<Live2DEventType, Set<AnyHandler>>();
  private readonly queue: Live2DEvent[] = [];
  private draining = false;
  private readonly channel: BroadcastChannel | null;

  constructor() {
    this.channel = createBroadcastChannel();
    this.channel?.addEventListener("message", (message: MessageEvent<Live2DEvent>) => {
      this.dispatch(message.data);
    });
  }

  /**
   * Applies the event to local handlers and relays it to every other
   * window/tab via BroadcastChannel. Call this for events captured in this
   * window (real input, UI triggers) — not for events received from the
   * channel, or they'd bounce back out and loop forever.
   */
  emit(event: Live2DEvent): void {
    this.dispatch(event);
    this.channel?.postMessage(event);
  }

  on<T extends Live2DEventType>(
    type: T,
    handler: (event: Live2DEventOf<T>) => void
  ): () => void {
    if (!this.handlers.has(type)) this.handlers.set(type, new Set());
    const set = this.handlers.get(type)!;
    set.add(handler as AnyHandler);
    return () => set.delete(handler as AnyHandler);
  }

  /**
   * Events are always processed in emission order — if a handler emits
   * additional events they are appended to the tail of the current drain
   * pass, not processed recursively, so no stack overflow is possible.
   */
  private dispatch(event: Live2DEvent): void {
    this.queue.push(event);
    if (!this.draining) this.drain();
  }

  private drain(): void {
    this.draining = true;
    let event: Live2DEvent | undefined;
    while ((event = this.queue.shift())) {
      const set = this.handlers.get(event.type);
      if (set) {
        for (const h of [...set]) h(event as never);
      }
    }
    this.draining = false;
  }
}

// Persisted on `window` so HMR in dev doesn't create a second bus instance.
declare global {
  interface Window {
    __bongoCatEventBus?: LocalLive2DEventBusImpl;
    __bongoCatBroadcastChannel?: BroadcastChannel;
  }
}

function getOrCreateBus(): LocalLive2DEventBusImpl {
  if (typeof window === "undefined") return new LocalLive2DEventBusImpl();
  if (window.__bongoCatEventBus) return window.__bongoCatEventBus;
  const bus = new LocalLive2DEventBusImpl();
  window.__bongoCatEventBus = bus;
  return bus;
}

export const live2dEventBus = getOrCreateBus();

// ── React Hook ───────────────────────────────────────────────────────────

export function useLive2DEvent<T extends Live2DEventType>(
  type: T,
  handler: (event: Live2DEventOf<T>) => void
): void {
  useEffect(() => {
    return live2dEventBus.on(type, handler);
  }, [type, handler]);
}
