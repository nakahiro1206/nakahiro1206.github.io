import { useModelStore } from "./stores/model-store";
import { selectEl } from "./styles.css";

export function ModelToggle() {
  const { models, currentModel, setCurrentModel } = useModelStore();
  const options = Object.values(models);

  if (options.length <= 1) return null;

  return (
    <select
      className={selectEl}
      value={currentModel?.id ?? ""}
      onChange={(e) => setCurrentModel(e.target.value)}
      aria-label="Model"
    >
      {options.map((model) => (
        <option key={model.id} value={model.id}>
          {model.name}
        </option>
      ))}
    </select>
  );
}
