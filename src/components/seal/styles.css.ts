import { style } from "@vanilla-extract/css";

export const widget = style({
  width: "100%",
  maxWidth: "560px",
  background: "transparent",
});

export const viewport = style({
  position: "relative",
  width: "100%",
  aspectRatio: "4 / 3",
  borderRadius: "8px",
  overflow: "hidden",
});

export const canvasLayer = style({
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
});

export const controls = style({
  display: "flex",
  marginTop: "12px",
});

export const triggerButton = style({
  fontSize: "13px",
  padding: "8px 16px",
  borderRadius: "6px",
  border: "1px solid #cccccc",
  background: "#ffffff",
  color: "#333333",
  cursor: "pointer",
  transition: "opacity 0.2s, background-color 0.2s",
  ":disabled": {
    cursor: "default",
    opacity: 0.6,
  },
});
