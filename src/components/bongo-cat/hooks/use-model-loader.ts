import type { CubismSpec } from "pixi-live2d-display/cubism4";
import { useCallback } from "react";
import { useCatStore } from "../stores/cat-store";
import { useLive2DStore } from "../stores/live2d-store";
import { join } from "../utils/path";

interface MotionFile {
  File: string;
  Name?: string;
}

export function useModelLoader() {
  const { setBackgroundImage, setAvailableMotions, setAvailableExpressions } =
    useCatStore();
  const { live2d } = useLive2DStore();

  const loadModelAndAssets = useCallback(
    async (
      modelPath: string,
      modelFileName: string,
      canvas: HTMLCanvasElement
    ) => {
      try {
        if (!live2d) return;

        setBackgroundImage(join(modelPath, "resources", "background.png"));

        await live2d.load(modelPath, modelFileName, canvas);

        const modelJsonPath = join(modelPath, modelFileName);
        const modelJson = (await fetch(modelJsonPath).then((res) =>
          res.json()
        )) as CubismSpec.ModelJSON;
        const motions = modelJson.FileReferences.Motions;
        const expressions = modelJson.FileReferences.Expressions;

        const availableMotions: {
          group: string;
          name: string;
          originalName: string;
        }[] = [];
        for (const group in motions) {
          (motions[group] as MotionFile[]).forEach((motion) => {
            const name =
              motion.File.split("/").pop()?.replace(".motion3.json", "") ??
              "unknown";
            const originalName = motion.Name ?? name;
            availableMotions.push({ group, name, originalName });
          });
        }
        setAvailableMotions(availableMotions);

        const availableExpressions: { name: string; originalName: string }[] =
          [];
        if (expressions) {
          (expressions as MotionFile[]).forEach((expression, index) => {
            const name =
              expression.File.split("/").pop()?.replace(".exp3.json", "") ??
              `expression_${index}`;
            const originalName = expression.Name ?? name;
            availableExpressions.push({ name, originalName });
          });
        }
        setAvailableExpressions(availableExpressions);
      } catch (error) {
        console.error(`Failed to load model: ${String(error)}`);
      }
    },
    [live2d, setBackgroundImage, setAvailableMotions, setAvailableExpressions]
  );

  return { loadModelAndAssets };
}
