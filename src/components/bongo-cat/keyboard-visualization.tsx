import { useCallback, useMemo } from "react";
import { useCatStore } from "./stores/cat-store";
import { useModelStore } from "./stores/model-store";
import { keyOverlay } from "./styles.css";
import { join } from "./utils/path";

export function KeyboardVisualization() {
  const { pressedLeftKeys, pressedRightKeys } = useCatStore();
  const { currentModel } = useModelStore();
  const renderKeys = useCallback(
    (keys: string[], side: "left" | "right") => {
      if (!currentModel) return [];
      return [...new Set(keys)].map((key) => (
        <img
          key={`${side}-${key}`}
          src={join(currentModel.path, "resources", `${side}-keys`, `${key}.png`)}
          alt={`${key} key`}
          className={keyOverlay}
        />
      ));
    },
    [currentModel]
  );

  const leftKeyImages = useMemo(
    () => renderKeys(pressedLeftKeys, "left"),
    [pressedLeftKeys, renderKeys]
  );
  const rightKeyImages = useMemo(
    () => renderKeys(pressedRightKeys, "right"),
    [pressedRightKeys, renderKeys]
  );

  return (
    <>
      {leftKeyImages}
      {rightKeyImages}
    </>
  );
}
