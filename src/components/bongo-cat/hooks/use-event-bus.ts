import type { RefObject } from "react";
import type { Live2DEvent } from "../lib/event-handle";
import {
  useKeyboardPublisher,
  useKeyboardSubscriber,
} from "./keyboard-handle";
import { useAnimationEventSubscriber } from "./live2d-motion";
import {
  useMouseEventsPublisher,
  useMouseEventsSubscriber,
} from "./live2d-mouse";

/**
 * Emits events to the bus when the visitor interacts with the widget.
 */
export const useEventPublisher = (
  containerRef: RefObject<HTMLElement | null>,
  emit: (event: Live2DEvent) => void
) => {
  useKeyboardPublisher(emit);
  useMouseEventsPublisher(containerRef, emit);
};

/**
 * Updates state/view based on events from the bus.
 */
export function useEventSubscriber() {
  useKeyboardSubscriber();
  useMouseEventsSubscriber();
  useAnimationEventSubscriber();
}
