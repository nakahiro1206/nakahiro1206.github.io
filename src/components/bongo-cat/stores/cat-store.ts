import { create } from "zustand";

interface CatState {
  // Keyboard interaction state, grouped by hand.
  pressedLeftKeys: string[];
  pressedRightKeys: string[];
  supportedLeftKeys: string[];
  supportedRightKeys: string[];

  // Model-derived state.
  backgroundImage: string;
  selectedMotion: { group: string; name: string } | null;
  availableMotions: { group: string; name: string; originalName: string }[];
  selectedExpression: { name: string } | null;
  availableExpressions: { name: string; originalName: string }[];

  setPressedLeftKeys: (keys: string[]) => void;
  setPressedRightKeys: (keys: string[]) => void;
  setSupportedLeftKeys: (keys: string[]) => void;
  setSupportedRightKeys: (keys: string[]) => void;

  setBackgroundImage: (image: string) => void;
  setSelectedMotion: (motion: { group: string; name: string } | null) => void;
  nullifySelectedMotion: () => void;
  setAvailableMotions: (
    motions: { group: string; name: string; originalName: string }[]
  ) => void;
  setSelectedExpression: (expression: { name: string } | null) => void;
  nullifySelectedExpression: () => void;
  setAvailableExpressions: (
    expressions: { name: string; originalName: string }[]
  ) => void;
}

export const useCatStore = create<CatState>((set) => ({
  pressedLeftKeys: [],
  pressedRightKeys: [],
  supportedLeftKeys: [],
  supportedRightKeys: [],

  backgroundImage: "",
  selectedMotion: null,
  availableMotions: [],
  selectedExpression: null,
  availableExpressions: [],

  setPressedLeftKeys: (pressedLeftKeys) => set({ pressedLeftKeys }),
  setPressedRightKeys: (pressedRightKeys) => set({ pressedRightKeys }),
  setSupportedLeftKeys: (supportedLeftKeys) => set({ supportedLeftKeys }),
  setSupportedRightKeys: (supportedRightKeys) => set({ supportedRightKeys }),

  setBackgroundImage: (backgroundImage) => set({ backgroundImage }),
  setSelectedMotion: (selectedMotion) => set({ selectedMotion }),
  nullifySelectedMotion: () => set({ selectedMotion: null }),
  setAvailableMotions: (availableMotions) => set({ availableMotions }),
  setSelectedExpression: (selectedExpression) => set({ selectedExpression }),
  nullifySelectedExpression: () => set({ selectedExpression: null }),
  setAvailableExpressions: (availableExpressions) =>
    set({ availableExpressions }),
}));
