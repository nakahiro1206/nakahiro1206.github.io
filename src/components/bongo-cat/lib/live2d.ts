import { Application, Ticker } from "pixi.js";
import type { Cubism4InternalModel, CubismSpec } from "pixi-live2d-display/cubism4";
import {
  Cubism4ModelSettings,
  Live2DModel,
} from "pixi-live2d-display/cubism4";
import type { Live2DInstance } from "../types/live2d";
import { join } from "../utils/path";

Live2DModel.registerTicker(Ticker);

class Live2d implements Live2DInstance {
  private app: Application | null = null;
  public model: Live2DModel | null = null;

  private mount(view: HTMLCanvasElement) {
    this.app = new Application({
      view,
      resizeTo: view.parentElement ?? window,
      backgroundAlpha: 0,
      autoDensity: true,
      resolution: devicePixelRatio,
    });
  }

  public async load(
    path: string,
    modelName: string,
    canvas: HTMLCanvasElement
  ) {
    if (this.app && this.app.view !== canvas) {
      this.destroy(true);
    }

    if (!this.app) {
      this.mount(canvas);
    }

    if (this.model) {
      this.model.destroy();
      this.model = null;
    }

    if (this.app) {
      this.app.stage.removeChildren();
    }

    const modelPath = join(path, modelName);
    const modelJSON = (await fetch(modelPath).then((res) =>
      res.json()
    )) as CubismSpec.ModelJSON;

    const modelSettings = new Cubism4ModelSettings({
      ...modelJSON,
      url: modelPath,
    });

    modelSettings.replaceFiles((file: string) => join(path, file));

    this.model = await Live2DModel.from(modelSettings);

    const model = this.model;
    const app = this.app!;

    model.anchor.set(0.5, 0.5);
    app.stage.addChild(model);

    const { motions, expressions } = modelSettings;

    return { motions, expressions };
  }

  public resize() {
    if (!this.app || !this.model) return;
    this.app.resize();
  }

  public destroy(destroyApp: boolean = true) {
    if (this.model) {
      this.model.destroy();
      this.model = null;
    }
    if (destroyApp && this.app) {
      this.app.destroy(true);
      this.app = null;
    }
  }

  public playMotion(
    group: string,
    index?: number
  ): Promise<void> | undefined {
    return this.model?.motion(group, index);
  }

  public playExpression(index: number): Promise<boolean> | undefined {
    return this.model?.expression(index);
  }

  public getCoreModel() {
    if (!this.model) return null;
    const internalModel = this.model.internalModel as Cubism4InternalModel;
    return internalModel.coreModel;
  }

  public getParameterRange(id: string) {
    const coreModel = this.getCoreModel();
    if (!coreModel) return { min: undefined, max: undefined };

    const index = coreModel.getParameterIndex(id);
    return {
      min: coreModel.getParameterMinimumValue(index),
      max: coreModel.getParameterMaximumValue(index),
    };
  }

  public setParameterValue(id: string, value: number) {
    const coreModel = this.getCoreModel();
    if (!coreModel) return;
    coreModel.setParameterValueById(id, Number(value));
  }
}

// Persisted on `window` so HMR in dev doesn't create a second instance and
// orphan existing subscribers.
declare global {
  interface Window {
    __bongoCatLive2d?: Live2d;
  }
}

function getOrCreateLive2D(): Live2d {
  if (typeof window === "undefined") return new Live2d();
  if (window.__bongoCatLive2d) return window.__bongoCatLive2d;
  const live2d = new Live2d();
  window.__bongoCatLive2d = live2d;
  return live2d;
}

export default getOrCreateLive2D();
