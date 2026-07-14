import { style } from "@vanilla-extract/css";

export const canvasWrap = style({
  position: "relative",
  width: "100%",
  height: "420px",
  borderRadius: "8px",
  overflow: "hidden",
  background: "#0b0d12",
  border: "1px solid rgba(255, 255, 255, 0.08)",
});

export const colorModeRow = style({
  position: "absolute",
  top: "10px",
  right: "10px",
  zIndex: 5,
  display: "flex",
  gap: "4px",
});

export const colorModeButton = style({
  fontSize: "11px",
  padding: "3px 8px",
  borderRadius: "4px",
  border: "1px solid rgba(255, 255, 255, 0.2)",
  background: "rgba(15, 17, 22, 0.75)",
  color: "#999999",
  cursor: "pointer",
  selectors: {
    '&[data-active="true"]': {
      color: "#e8eef4",
      borderColor: "rgba(255, 255, 255, 0.6)",
    },
  },
});

export const tooltip = style({
  position: "absolute",
  zIndex: 10,
  pointerEvents: "none",
  background: "rgba(15, 17, 22, 0.92)",
  color: "#e8eef4",
  border: "1px solid rgba(255, 255, 255, 0.12)",
  borderRadius: "6px",
  padding: "8px 10px",
  fontSize: "12px",
  lineHeight: 1.5,
  whiteSpace: "nowrap",
});
