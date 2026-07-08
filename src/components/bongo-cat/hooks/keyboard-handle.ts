import { useCallback, useEffect, useRef } from "react";
import { type Live2DEvent, useLive2DEvent } from "../lib/event-handle";
import { useCatStore } from "../stores/cat-store";
import { useModelStore } from "../stores/model-store";

const MODIFIER_KEYS = ["Shift", "Control", "Alt", "Meta"];
const ARROW_KEY_MAP: Record<string, string> = {
  ArrowUp: "UpArrow",
  ArrowDown: "DownArrow",
  ArrowLeft: "LeftArrow",
  ArrowRight: "RightArrow",
};

export const useKeyboardCore = () => {
  const {
    setPressedLeftKeys,
    setPressedRightKeys,
    setSupportedLeftKeys,
    setSupportedRightKeys,
  } = useCatStore();
  const { currentModel } = useModelStore();
  const pressedKeysRef = useRef(new Set<string>());

  useEffect(() => {
    setSupportedLeftKeys(currentModel?.leftKeys ?? []);
    setSupportedRightKeys(currentModel?.rightKeys ?? []);
  }, [currentModel, setSupportedLeftKeys, setSupportedRightKeys]);

  const getSupportedKey = (key: string): string | null => {
    if (!currentModel) return null;

    for (const supportKeys of [currentModel.leftKeys, currentModel.rightKeys]) {
      let nextKey = key;

      if (supportKeys.includes(key)) {
        return key;
      }

      if (key.startsWith("F")) {
        nextKey = "Fn";
      }

      if (ARROW_KEY_MAP[key]) {
        nextKey = ARROW_KEY_MAP[key];
      }

      for (const modifier of MODIFIER_KEYS) {
        if (key.startsWith(modifier)) {
          nextKey = key.replace(new RegExp(`^(${modifier}).*`), "$1");
          break;
        }
      }

      if (supportKeys.includes(nextKey)) {
        return nextKey;
      }
    }

    return null;
  };

  const updatePressedKeys = () => {
    const leftKeys: string[] = [];
    const rightKeys: string[] = [];

    pressedKeysRef.current.forEach((key) => {
      const mappedKey = getSupportedKey(key);
      if (!mappedKey || !currentModel) return;

      const isLeftSide = currentModel.leftKeys.includes(mappedKey);
      (isLeftSide ? leftKeys : rightKeys).push(mappedKey);
    });

    setPressedLeftKeys(leftKeys);
    setPressedRightKeys(rightKeys);
  };

  const handleKeyPress = (keyName: string) => {
    pressedKeysRef.current.add(keyName);
    updatePressedKeys();
  };

  const handleKeyRelease = (keyName: string) => {
    pressedKeysRef.current.delete(keyName);
    updatePressedKeys();
  };

  return { handleKeyPress, handleKeyRelease };
};

export const useKeyboardPublisher = (emitter: (event: Live2DEvent) => void) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      emitter({ type: "KeyPress", key: event.code });
    };
    const handleKeyUp = (event: KeyboardEvent) => {
      emitter({ type: "KeyRelease", key: event.code });
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [emitter]);
};

export const useKeyboardSubscriber = () => {
  const { handleKeyPress, handleKeyRelease } = useKeyboardCore();
  useLive2DEvent(
    "KeyPress",
    useCallback((e) => handleKeyPress(e.key), [handleKeyPress])
  );
  useLive2DEvent(
    "KeyRelease",
    useCallback((e) => handleKeyRelease(e.key), [handleKeyRelease])
  );
};
