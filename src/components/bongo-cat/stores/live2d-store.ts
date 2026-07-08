import { useEffect } from "react";
import { create } from "zustand";
import { loadLive2DScripts } from "../lib/load-scripts";
import type { Live2DInstance } from "../types/live2d";

interface Live2DStore {
  live2d: Live2DInstance | null;
  setLive2d: (instance: Live2DInstance | null) => void;
}

export const useLive2DStore = create<Live2DStore>((set) => ({
  live2d: null,
  setLive2d: (instance) => set({ live2d: instance }),
}));

export const useLive2DSetup = () => {
  const { live2d, setLive2d } = useLive2DStore();

  useEffect(() => {
    if (!live2d) {
      loadLive2DScripts()
        .then(() => import("../lib/live2d"))
        .then((module) => {
          setLive2d(module.default);
        })
        .catch((error) => {
          console.error("Failed to load Live2D module:", error);
        });
    }
  }, [live2d, setLive2d]);
};
