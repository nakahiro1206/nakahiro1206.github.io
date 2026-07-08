import { useCallback } from "react";
import { useLive2DStore } from "../stores/live2d-store";

export function useKeyboardSync() {
  const { live2d } = useLive2DStore();
  const updateHandState = useCallback(
    (pressedLeftKeys: string[], pressedRightKeys: string[]) => {
      if (!live2d) return;

      const leftPressed = pressedLeftKeys.length > 0;
      const leftParamId = "CatParamLeftHandDown";
      const leftRange = live2d.getParameterRange(leftParamId);
      if (leftRange.min !== undefined && leftRange.max !== undefined) {
        live2d.setParameterValue(
          leftParamId,
          leftPressed ? leftRange.max : leftRange.min
        );
      }

      const rightPressed = pressedRightKeys.length > 0;
      const rightParamId = "CatParamRightHandDown";
      const rightRange = live2d.getParameterRange(rightParamId);
      if (rightRange.min !== undefined && rightRange.max !== undefined) {
        live2d.setParameterValue(
          rightParamId,
          rightPressed ? rightRange.max : rightRange.min
        );
      }
    },
    [live2d]
  );

  return { updateHandState };
}
