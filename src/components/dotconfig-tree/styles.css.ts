import { style } from "@vanilla-extract/css";

export const widget = style({
  marginTop: "48px",
  fontFamily: "'JetBrains Mono', 'Fira Mono', 'Cascadia Code', monospace",
  fontSize: "13px",
  lineHeight: 1.6,
});

export const label = style({
  fontSize: "11px",
  fontWeight: 600,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "#999999",
  marginBottom: "12px",
});

export const treePanel = style({
  background: "#f6f8fa",
  border: "1px solid #e1e4e8",
  borderRadius: "8px",
  overflow: "hidden",
});

export const treeScroll = style({
  padding: "12px 0",
  overflowX: "auto",
  minWidth: 0,
});

export const row = style({
  display: "flex",
  alignItems: "center",
  gap: "6px",
  padding: "2px 16px",
  cursor: "pointer",
  userSelect: "none",
  whiteSpace: "nowrap",
  color: "#24292f",
  background: "none",
  border: "none",
  width: "100%",
  textAlign: "left",
  fontFamily: "inherit",
  fontSize: "inherit",
  lineHeight: "inherit",
  ":hover": {
    background: "#e9ecef",
  },
});

export const rowActive = style({
  background: "#dce6f0",
  ":hover": {
    background: "#dce6f0",
  },
});

export const icon = style({
  flexShrink: 0,
  width: "14px",
  color: "#57606a",
});

export const chevron = style({
  flexShrink: 0,
  width: "12px",
  transition: "transform 0.15s ease",
  color: "#57606a",
});

export const chevronOpen = style({
  transform: "rotate(90deg)",
});

export const divider = style({
  height: "1px",
  background: "#e1e4e8",
  margin: "0",
});

export const fileContent = style({
  borderTop: "1px solid #e1e4e8",
  padding: "16px",
  background: "#ffffff",
  overflowX: "auto",
});

export const filePath = style({
  fontSize: "11px",
  color: "#57606a",
  marginBottom: "10px",
  letterSpacing: "0.02em",
});

export const pre = style({
  margin: 0,
  fontSize: "12px",
  lineHeight: 1.7,
  color: "#24292f",
  whiteSpace: "pre",
  fontFamily: "inherit",
});

export const loadingText = style({
  color: "#57606a",
  fontSize: "12px",
  padding: "8px 0",
});
