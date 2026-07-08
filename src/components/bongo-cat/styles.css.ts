import { style } from "@vanilla-extract/css";

export const widget = style({
  position: "relative",
  width: "100%",
  maxWidth: "420px",
  aspectRatio: "4 / 3",
  borderRadius: "8px",
  overflow: "hidden",
  border: "1px solid #eeeeee",
  background: "#fafafa",
});

export const canvasLayer = style({
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
});

export const imageLayer = style({
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  objectFit: "contain",
});

export const keyOverlay = style({
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  objectFit: "contain",
  pointerEvents: "none",
});

export const toolbar = style({
  display: "flex",
  flexWrap: "wrap",
  gap: "8px",
  marginTop: "12px",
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

export const hint = style({
  fontSize: "13px",
  color: "#777777",
  marginTop: "10px",
});

export const attributionLink = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "4px",
  color: "#555555",
  textDecoration: "none",
  opacity: 1,
  transition: "opacity 0.2s",
  ":hover": {
    opacity: 0.6,
  },
});
