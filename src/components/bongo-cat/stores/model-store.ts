import { create } from "zustand";

export type ModelMode = "standard" | "keyboard";

// The two models are fixed, bundled assets (public/bongo-cat/models/*) — no
// user-provided models, so the key-art each model supports is declared here
// rather than discovered via a runtime directory scan (which a static host
// can't do anyway).
const LEFT_KEYS = [
  "Alt",
  "AltGr",
  "BackQuote",
  "Backspace",
  "CapsLock",
  "Control",
  "ControlLeft",
  "ControlRight",
  "Delete",
  "Escape",
  "Fn",
  "KeyA",
  "KeyB",
  "KeyC",
  "KeyD",
  "KeyE",
  "KeyF",
  "KeyG",
  "KeyH",
  "KeyI",
  "KeyJ",
  "KeyK",
  "KeyL",
  "KeyM",
  "KeyN",
  "KeyO",
  "KeyP",
  "KeyQ",
  "KeyR",
  "KeyS",
  "KeyT",
  "KeyU",
  "KeyV",
  "KeyW",
  "KeyX",
  "KeyY",
  "KeyZ",
  "Meta",
  "Num0",
  "Num1",
  "Num2",
  "Num3",
  "Num4",
  "Num5",
  "Num6",
  "Num7",
  "Num8",
  "Num9",
  "Return",
  "Shift",
  "ShiftLeft",
  "ShiftRight",
  "Slash",
  "Space",
  "Tab",
];
const RIGHT_KEYS = ["DownArrow", "LeftArrow", "RightArrow", "UpArrow"];

export interface Model {
  id: string;
  name: string;
  path: string;
  mode: ModelMode;
  modelName: string;
  leftKeys: string[];
  rightKeys: string[];
}

const PRESET_MODELS: Model[] = [
  {
    id: "standard",
    name: "Mouse mode",
    path: "/bongo-cat/models/standard",
    mode: "standard",
    modelName: "cat.model3.json",
    leftKeys: LEFT_KEYS,
    rightKeys: [],
  },
  {
    id: "keyboard",
    name: "Keyboard mode",
    path: "/bongo-cat/models/keyboard",
    mode: "keyboard",
    modelName: "cat.model3.json",
    leftKeys: LEFT_KEYS,
    rightKeys: RIGHT_KEYS,
  },
];

export interface ModelStoreState {
  models: Record<string, Model>;
  currentModel: Model | null;
  initializeModels: () => void;
  setCurrentModel: (id: string) => void;
}

export const useModelStore = create<ModelStoreState>((set, get) => ({
  models: {},
  currentModel: null,
  initializeModels: () => {
    const models = PRESET_MODELS.reduce<Record<string, Model>>(
      (acc, model) => {
        acc[model.id] = model;
        return acc;
      },
      {}
    );
    set({ models, currentModel: Object.values(models)[0] });
  },
  setCurrentModel: (id) => {
    const model = get().models[id];
    if (model) set({ currentModel: model });
  },
}));
