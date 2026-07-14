import { style } from "@vanilla-extract/css";

export const panel = style({
  display: "flex",
  flexDirection: "column",
  gap: "12px",
});

export const sliderRow = style({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  flexWrap: "wrap",
});

export const swatch = style({
  width: "28px",
  height: "28px",
  borderRadius: "6px",
  border: "1px solid rgba(255, 255, 255, 0.2)",
  flexShrink: 0,
});

export const label = style({
  fontSize: "12px",
  color: "#888888",
  textTransform: "uppercase",
  letterSpacing: "0.04em",
});

export const field = style({
  display: "flex",
  flexDirection: "column",
  gap: "4px",
  fontSize: "13px",
  color: "#cccccc",
});

export const selectEl = style({
  fontSize: "13px",
  padding: "6px 10px",
  borderRadius: "6px",
  border: "1px solid #dddddd",
  background: "#ffffff",
  color: "#333333",
  cursor: "pointer",
});

export const runButton = style({
  fontSize: "13px",
  padding: "6px 12px",
  borderRadius: "6px",
  border: "1px solid #dddddd",
  background: "#ffffff",
  color: "#333333",
  cursor: "pointer",
  transition: "opacity 0.2s",
  ":hover": {
    opacity: 0.8,
  },
});
