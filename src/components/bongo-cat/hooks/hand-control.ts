import { useEffect } from "react";
import { useCatStore } from "../stores/cat-store";
import { useAnimationEventHandler } from "./live2d-motion";
import { useKeyboardSync } from "./use-keyboard-sync";

/**
 * Updates the cat's paws and plays the selected motion/expression.
 */
export function useCatViewer() {
  const { pressedLeftKeys, pressedRightKeys } = useCatStore();
  const { updateHandState } = useKeyboardSync();

  useAnimationEventHandler();
  useEffect(() => {
    updateHandState(pressedLeftKeys, pressedRightKeys);
  }, [pressedLeftKeys, pressedRightKeys, updateHandState]);
}
