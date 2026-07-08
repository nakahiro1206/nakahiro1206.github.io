import { useCallback, useEffect, useRef } from "react";
import { useCatStore } from "../stores/cat-store";
import { useLive2DStore } from "../stores/live2d-store";
import { getImageSize } from "../utils/live2d";

/**
 * Fits the Live2D model to its canvas's parent container. Replaces the
 * original desktop app's behavior of resizing the OS window itself — here
 * the container size is whatever CSS/layout gives it, and a ResizeObserver
 * keeps the model in sync as that changes.
 */
export function useContainerScaling(canvasEl: HTMLCanvasElement | null) {
  const { backgroundImage } = useCatStore();
  const { live2d } = useLive2DStore();
  const fitRef = useRef<() => void>(() => {});

  const fitModel = useCallback(async () => {
    if (!live2d?.model || !backgroundImage || !canvasEl) return;
    const container = canvasEl.parentElement;
    if (!container) return;

    try {
      const { width, height } = await getImageSize(backgroundImage);
      const { clientWidth, clientHeight } = container;
      if (!clientWidth || !clientHeight) return;

      const scale = Math.min(clientWidth / width, clientHeight / height);

      live2d.model.scale.set(scale);
      live2d.model.x = clientWidth / 2;
      live2d.model.y = clientHeight / 2;
      live2d.resize();
    } catch (error) {
      console.error(`Model fit failed: ${String(error)}`);
    }
  }, [live2d, backgroundImage, canvasEl]);

  fitRef.current = fitModel;

  useEffect(() => {
    const timer = setTimeout(() => {
      void fitRef.current();
    }, 200);
    return () => clearTimeout(timer);
  }, [backgroundImage, canvasEl, live2d]);

  useEffect(() => {
    const container = canvasEl?.parentElement;
    if (!container) return;

    const observer = new ResizeObserver(() => {
      void fitRef.current();
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [canvasEl]);
}
