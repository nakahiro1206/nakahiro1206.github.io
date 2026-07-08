import type { Cubism4InternalModel } from "pixi-live2d-display/cubism4";
import { useCallback, useEffect } from "react";
import { type Live2DEvent, useLive2DEvent } from "../lib/event-handle";
import { useCatStore } from "../stores/cat-store";
import { useLive2DStore } from "../stores/live2d-store";

export function useAnimationEventPublisher(emit: (event: Live2DEvent) => void) {
  const emitMotionByName = useCallback(
    (group: string, name: string) => {
      emit({ type: "PlayMotion", group, name });
    },
    [emit]
  );

  const emitExpressionByName = useCallback(
    (name: string) => {
      emit({ type: "PlayExpression", name });
    },
    [emit]
  );

  return { emitMotionByName, emitExpressionByName };
}

// Only updates selected motion/expression in the store.
export function useAnimationEventSubscriber() {
  const { setSelectedMotion, setSelectedExpression } = useCatStore();
  useLive2DEvent(
    "PlayMotion",
    useCallback(
      (e) => {
        setSelectedMotion({ group: e.group, name: e.name });
      },
      [setSelectedMotion]
    )
  );

  useLive2DEvent(
    "PlayExpression",
    useCallback(
      (e) => {
        setSelectedExpression({ name: e.name });
      },
      [setSelectedExpression]
    )
  );
}

// Plays motion/expression based on store state.
export function useAnimationEventHandler() {
  const { selectedMotion, selectedExpression } = useCatStore();
  const { live2d } = useLive2DStore();

  const playMotion = useCallback(
    ({ group, name }: { group: string; name: string }) => {
      if (!live2d?.model?.internalModel) return;

      const internalModel = live2d.model.internalModel as Cubism4InternalModel;
      const motionGroups = internalModel.settings.motions;
      const motionGroup = motionGroups?.[group];

      if (motionGroup) {
        const index = motionGroup.findIndex((motion: { File: string }) =>
          motion.File.endsWith(`${name}.motion3.json`)
        );
        if (index !== -1) {
          void live2d.playMotion(group, index);
        } else {
          console.error(`Motion "${name}" not found in group "${group}"`);
        }
      }
    },
    [live2d]
  );

  const playExpression = useCallback(
    ({ name }: { name: string }) => {
      if (!live2d?.model?.internalModel) return;

      const internalModel = live2d.model.internalModel as Cubism4InternalModel;
      const expressions = internalModel.settings.expressions;

      if (expressions) {
        const index = expressions.findIndex((expression: { File: string }) =>
          expression.File.endsWith(`${name}.exp3.json`)
        );
        if (index !== -1) {
          void live2d.playExpression(index);
        } else {
          console.error(`Expression "${name}" not found`);
        }
      }
    },
    [live2d]
  );

  useEffect(() => {
    if (selectedMotion) {
      playMotion(selectedMotion);
    }
  }, [selectedMotion, playMotion]);

  useEffect(() => {
    if (selectedExpression) {
      playExpression(selectedExpression);
    }
  }, [selectedExpression, playExpression]);
}
