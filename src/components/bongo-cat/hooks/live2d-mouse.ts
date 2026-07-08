import { type RefObject, useCallback, useEffect, useRef } from "react";
import { type Live2DEvent, useLive2DEvent } from "../lib/event-handle";
import { useLive2DStore } from "../stores/live2d-store";

const MOUSE_MOVE_THROTTLE_MS = 20; // 50 FPS max.

/**
 * Emits mouse move/press/release events, scoped to the widget container —
 * there is no global OS mouse hook in a browser, so this tracks the cursor
 * across the page and reports its position as a ratio of the container's
 * bounding rect (clamped to 0..1, so it still makes sense once the cursor
 * leaves the widget).
 */
export function useMouseEventsPublisher(
  containerRef: RefObject<HTMLElement | null>,
  emitter: (event: Live2DEvent) => void
) {
  const lastMoveTimeRef = useRef(0);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const now = Date.now();
      if (now - lastMoveTimeRef.current < MOUSE_MOVE_THROTTLE_MS) return;
      lastMoveTimeRef.current = now;

      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect || rect.width === 0 || rect.height === 0) return;

      const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

      emitter({ type: "MouseMove", x, y });
    };

    const handleMouseDown = (event: MouseEvent) => {
      emitter({
        type: "MousePress",
        button: event.button === 2 ? "Right" : "Left",
      });
    };

    const handleMouseUp = (event: MouseEvent) => {
      emitter({
        type: "MouseRelease",
        button: event.button === 2 ? "Right" : "Left",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [containerRef, emitter]);
}

export function useMouseEventsSubscriber() {
  const { live2d } = useLive2DStore();

  useLive2DEvent(
    "MouseMove",
    useCallback(
      (e) => {
        if (!live2d) return;

        for (const id of [
          "ParamMouseX",
          "ParamMouseY",
          "ParamAngleX",
          "ParamAngleY",
        ]) {
          const { min, max } = live2d.getParameterRange(id);
          if (min === undefined || max === undefined) continue;

          const isXAxis = id.endsWith("X");
          const ratio = isXAxis ? e.x : e.y;
          const paramValue = max - ratio * (max - min);

          live2d.setParameterValue(id, paramValue);
        }
      },
      [live2d]
    )
  );

  useLive2DEvent(
    "MousePress",
    useCallback(
      (e) => {
        if (!live2d) return;
        const paramId =
          e.button === "Left" ? "ParamMouseLeftDown" : "ParamMouseRightDown";
        const { min, max } = live2d.getParameterRange(paramId);
        if (min !== undefined && max !== undefined) {
          live2d.setParameterValue(paramId, max);
        }
      },
      [live2d]
    )
  );

  useLive2DEvent(
    "MouseRelease",
    useCallback(
      (e) => {
        if (!live2d) return;
        const paramId =
          e.button === "Left" ? "ParamMouseLeftDown" : "ParamMouseRightDown";
        const { min, max } = live2d.getParameterRange(paramId);
        if (min !== undefined && max !== undefined) {
          live2d.setParameterValue(paramId, min);
        }
      },
      [live2d]
    )
  );
}
