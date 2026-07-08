import { style } from "@vanilla-extract/css";

export const page = style({
  position: "relative",
  zIndex: 1,
  maxWidth: "1080px",
  margin: "0 auto",
  padding: "48px 24px 96px",
});

export const header = style({
  marginBottom: "32px",
});

export const backLink = style({
  display: "inline-block",
  fontSize: "13px",
  color: "#777777",
  textDecoration: "none",
  marginBottom: "16px",
});

export const title = style({
  fontSize: "26px",
  fontWeight: 600,
  letterSpacing: "-0.5px",
  marginBottom: "6px",
  fontFamily: "'Space Grotesk', sans-serif",
});

export const subtitle = style({
  fontSize: "14px",
  color: "#555555",
});

export const layout = style({
  display: "grid",
  gridTemplateColumns: "1fr 320px",
  gap: "24px",
  alignItems: "start",
  "@media": {
    "(max-width: 860px)": {
      gridTemplateColumns: "1fr",
    },
  },
});

export const worldColumn = style({
  display: "flex",
  flexDirection: "column",
  gap: "10px",
});

export const sideColumn = style({
  display: "flex",
  flexDirection: "column",
  gap: "20px",
});

export const canvas = style({
  width: "100%",
  height: "auto",
  aspectRatio: "720 / 420",
  borderRadius: "8px",
  border: "1px solid #eeeeee",
  background: "#fafafa",
});

export const caption = style({
  fontSize: "13px",
  color: "#777777",
  lineHeight: 1.6,
});

export const intro = style({
  fontSize: "14px",
  color: "#333333",
  lineHeight: 1.7,
  maxWidth: "640px",
  marginTop: "16px",
});

export const legend = style({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "16px",
  fontSize: "12px",
  color: "#555555",
});

export const legendItem = style({
  display: "flex",
  alignItems: "center",
  gap: "6px",
});

export const legendGradient = style({
  display: "inline-block",
  width: "64px",
  height: "10px",
  borderRadius: "5px",
  background: "linear-gradient(to right, hsl(220deg 70% 50%), hsl(10deg 70% 50%))",
});

export const legendSwatch = style({
  display: "inline-block",
  width: "13px",
  height: "13px",
  borderRadius: "50%",
  background: "hsl(115deg 70% 50%)",
  flexShrink: 0,
});

export const legendRing = style({
  display: "inline-block",
  width: "15px",
  height: "15px",
  borderRadius: "50%",
  border: "1.5px dashed #111111",
  flexShrink: 0,
});

export const panel = style({
  border: "1px solid #eeeeee",
  borderRadius: "8px",
  padding: "16px",
});

export const panelTitle = style({
  fontSize: "11px",
  fontWeight: 600,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "#999999",
  marginBottom: "12px",
});

export const controlLabel = style({
  fontSize: "12px",
  color: "#555555",
  fontFamily: "'JetBrains Mono', monospace",
});

export const controlRow = style({
  display: "flex",
  flexDirection: "column",
  gap: "6px",
  marginBottom: "14px",
});

export const helpText = style({
  fontSize: "12px",
  color: "#777777",
  lineHeight: 1.5,
});

export const selectEl = style({
  width: "100%",
  fontSize: "13px",
  padding: "6px 10px",
  borderRadius: "6px",
  border: "1px solid #dddddd",
  background: "#ffffff",
  color: "#333333",
  cursor: "pointer",
});

export const sliderRow = style({
  display: "flex",
  flexDirection: "column",
  gap: "4px",
  marginBottom: "12px",
});

export const sliderHeader = style({
  display: "flex",
  justifyContent: "space-between",
});

export const rangeInput = style({
  width: "100%",
});

export const buttonRow = style({
  display: "flex",
  flexWrap: "wrap",
  gap: "8px",
  marginBottom: "16px",
});

export const button = style({
  fontSize: "13px",
  padding: "6px 12px",
  borderRadius: "6px",
  border: "1px solid #dddddd",
  background: "#ffffff",
  color: "#333333",
  cursor: "pointer",
  selectors: {
    "&:disabled": {
      opacity: 0.4,
      cursor: "default",
    },
  },
});

export const primaryButton = style([
  button,
  {
    background: "#111111",
    color: "#ffffff",
    borderColor: "#111111",
  },
]);

export const presetButton = style([
  button,
  {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: "12px",
  },
]);

export const presetHint = style({
  fontSize: "12px",
  color: "#999999",
  fontStyle: "italic",
  marginTop: "4px",
});

export const metricsGrid = style({
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "12px",
  marginBottom: "14px",
});

export const metricLabel = style({
  fontSize: "11px",
  color: "#999999",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
});

export const metricValue = style({
  fontSize: "18px",
  fontFamily: "'JetBrains Mono', monospace",
  color: "#111111",
});

export const metricCaption = style({
  fontSize: "11px",
  color: "#999999",
  lineHeight: 1.4,
  marginTop: "2px",
});

export const sparkline = style({
  width: "100%",
  height: "48px",
  marginTop: "6px",
});
