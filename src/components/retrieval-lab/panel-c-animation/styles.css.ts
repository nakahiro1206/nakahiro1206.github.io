import { style } from "@vanilla-extract/css";

export const canvasWrap = style({
  position: "relative",
  width: "100%",
  height: "360px",
  borderRadius: "8px",
  overflow: "hidden",
  background: "#0b0d12",
  border: "1px solid rgba(255, 255, 255, 0.08)",
});

export const sigmaMount = style({
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
});

export const empty = style({
  position: "absolute",
  inset: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  padding: "0 32px",
  margin: 0,
  fontSize: "13px",
  color: "#666666",
  pointerEvents: "none",
});
