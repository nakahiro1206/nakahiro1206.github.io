import { style } from "@vanilla-extract/css";

export const empty = style({
  fontSize: "13px",
  color: "#888888",
});

export const list = style({
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  listStyle: "none",
  padding: 0,
  margin: 0,
});

export const card = style({
  display: "flex",
  alignItems: "flex-start",
  gap: "10px",
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid rgba(255, 255, 255, 0.08)",
  fontSize: "13px",
});

export const rank = style({
  fontSize: "12px",
  color: "#888888",
  width: "18px",
});

export const swatch = style({
  width: "20px",
  height: "20px",
  borderRadius: "4px",
  border: "1px solid rgba(255, 255, 255, 0.2)",
  flexShrink: 0,
  marginTop: "2px",
});

export const barLabel = style({
  fontSize: "11px",
  color: "#999999",
  marginTop: "6px",
});

export const barTrack = style({
  width: "100%",
  height: "4px",
  borderRadius: "2px",
  background: "rgba(255, 255, 255, 0.08)",
  overflow: "hidden",
});

export const bar = style({
  height: "100%",
  background: "#8fb8ff",
});
