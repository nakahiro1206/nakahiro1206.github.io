import { useCatStore } from "./stores/cat-store";
import { useModelStore } from "./stores/model-store";
import { KeyboardVisualization } from "./keyboard-visualization";
import { canvasLayer, imageLayer } from "./styles.css";

export function CatViewer(props: {
  canvasRef: (node: HTMLCanvasElement | null) => void;
}) {
  const { currentModel } = useModelStore();
  const { backgroundImage } = useCatStore();

  return (
    <>
      {backgroundImage && (
        <img src={backgroundImage} alt="" className={imageLayer} />
      )}
      <canvas ref={props.canvasRef} className={canvasLayer} />
      {currentModel && <KeyboardVisualization />}
    </>
  );
}
