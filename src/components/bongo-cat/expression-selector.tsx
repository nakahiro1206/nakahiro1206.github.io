import { useEffect } from "react";
import { useCatStore } from "./stores/cat-store";
import { selectEl } from "./styles.css";

interface ExpressionSelectorProps {
  availableExpressions: { name: string; originalName: string }[];
  triggerExpression: (name: string) => void;
}

export function ExpressionSelector({
  availableExpressions,
  triggerExpression,
}: ExpressionSelectorProps) {
  const { selectedExpression, nullifySelectedExpression } = useCatStore();

  useEffect(() => {
    if (availableExpressions.length === 0) {
      nullifySelectedExpression();
      return;
    }

    const hasSelectedExpression =
      selectedExpression !== null &&
      availableExpressions.some(
        (expression) => expression.name === selectedExpression.name
      );

    if (!hasSelectedExpression) {
      triggerExpression(availableExpressions[0].name);
    }
  }, [
    availableExpressions,
    selectedExpression,
    nullifySelectedExpression,
    triggerExpression,
  ]);

  if (availableExpressions.length === 0) {
    return null;
  }

  return (
    <select
      className={selectEl}
      value={selectedExpression?.name ?? ""}
      onChange={(e) => triggerExpression(e.target.value)}
      aria-label="Expression"
    >
      {availableExpressions.map((expression) => (
        <option key={expression.name} value={expression.name}>
          {expression.originalName}
        </option>
      ))}
    </select>
  );
}
