import { style } from "@vanilla-extract/css";

export const overlay = style({
  position: "fixed",
  inset: 0,
  zIndex: 9999,
  opacity: 0,
  visibility: "hidden",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

export const frame = style({
  position: "relative",
  width: "min(360px, 70vw)",
  height: "min(220px, 40vh)",
  borderRadius: "12px",
  overflow: "hidden",
  background: "#0a0a0c",
  willChange: "width, height, transform",
});

const panelBase = style({
  position: "absolute",
  left: 0,
  right: 0,
  height: "50%",
  background: "#0a0a0c",
  zIndex: 1,
});

export const panelTop = style([panelBase, { top: 0 }]);
export const panelBottom = style([panelBase, { bottom: 0 }]);

export const content = style({
  position: "absolute",
  inset: 0,
  zIndex: 2,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "10px",
  padding: "24px",
  textAlign: "center",
  pointerEvents: "none",
});

export const eyebrow = style({
  fontSize: "11px",
  fontWeight: 600,
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  color: "#9a9aa2",
});

export const title = style({
  fontSize: "18px",
  fontWeight: 500,
  letterSpacing: "-0.2px",
  color: "#f4f4f5",
  fontFamily: "'Space Grotesk', sans-serif",
});
