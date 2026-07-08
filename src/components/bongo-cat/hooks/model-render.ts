import { useEffect } from "react";
import { useLive2DSetup } from "../stores/live2d-store";
import { useModelStore } from "../stores/model-store";
import { useContainerScaling } from "./use-container-scaling";
import { useModelLoader } from "./use-model-loader";

/**
 * Binds a model to a given canvas.
 */
export const useCatModelRenderer = (canvasEl: HTMLCanvasElement | null) => {
  const { currentModel, initializeModels } = useModelStore();
  useLive2DSetup();
  const { loadModelAndAssets } = useModelLoader();

  const { fitModel } = useContainerScaling(canvasEl);

  useEffect(() => {
    initializeModels();
  }, [initializeModels]);

  useEffect(() => {
    if (currentModel && canvasEl) {
      void loadModelAndAssets(
        currentModel.path,
        currentModel.modelName,
        canvasEl
      ).then(() => {
        void fitModel();
      });
    }
  }, [currentModel, canvasEl, loadModelAndAssets, fitModel]);
};
