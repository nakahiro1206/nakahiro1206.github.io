import type { Live2DModel as BaseLive2DModel } from "pixi-live2d-display/cubism4";

declare module "pixi-live2d-display/cubism4" {
  interface Live2DModel {
    motions: Record<string, any>;
    motion(group: string, index?: number): Promise<void>;
  }
}

export interface Live2DInstance {
  model: BaseLive2DModel | null;
  load: (
    path: string,
    modelName: string,
    canvas: HTMLCanvasElement
  ) => Promise<any>;
  getParameterRange: (id: string) => { min?: number; max?: number };
  setParameterValue: (id: string, value: number) => void;
  resize: () => void;
  destroy: () => void;
  playMotion: (group: string, index?: number) => Promise<void> | undefined;
  playExpression: (index: number) => Promise<boolean> | undefined;
}

declare global {
  interface Window {
    Live2DCubismCore?: unknown;
  }
}
