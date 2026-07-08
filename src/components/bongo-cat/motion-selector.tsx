import { useEffect } from "react";
import { useCatStore } from "./stores/cat-store";
import { selectEl } from "./styles.css";

interface MotionSelectorProps {
  availableMotions: { group: string; name: string; originalName: string }[];
  triggerMotion: (group: string, name: string) => void;
}

export function MotionSelector({
  availableMotions,
  triggerMotion,
}: MotionSelectorProps) {
  const { selectedMotion, nullifySelectedMotion } = useCatStore();

  useEffect(() => {
    if (availableMotions.length === 0) {
      nullifySelectedMotion();
      return;
    }

    const hasSelectedMotion =
      selectedMotion !== null &&
      availableMotions.some(
        (motion) =>
          motion.group === selectedMotion.group &&
          motion.name === selectedMotion.name
      );

    if (!hasSelectedMotion && selectedMotion !== null) {
      nullifySelectedMotion();
    }
  }, [availableMotions, selectedMotion, nullifySelectedMotion]);

  if (availableMotions.length === 0) {
    return null;
  }

  const handleChange = (value: string) => {
    const separatorIndex = value.indexOf("|");
    if (separatorIndex === -1) return;
    triggerMotion(value.slice(0, separatorIndex), value.slice(separatorIndex + 1));
  };

  return (
    <select
      className={selectEl}
      value={
        selectedMotion ? `${selectedMotion.group}|${selectedMotion.name}` : ""
      }
      onChange={(e) => handleChange(e.target.value)}
      aria-label="Motion"
    >
      <option value="" disabled>
        Play a motion…
      </option>
      {availableMotions.map((motion) => (
        <option
          key={`${motion.group}|${motion.name}`}
          value={`${motion.group}|${motion.name}`}
        >
          {motion.originalName}
        </option>
      ))}
    </select>
  );
}
