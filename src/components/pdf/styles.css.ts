import { style } from "@vanilla-extract/css";

export const container = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "16px",
  width: "100%",
  maxWidth: "900px",
  boxSizing: "border-box",
});

export const controls = style({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "center",
  gap: "16px",
});

export const navButton = style({
  padding: "8px 16px",
  fontSize: "14px",
  fontWeight: 500,
  border: "1px solid #cccccc",
  borderRadius: "6px",
  backgroundColor: "#ffffff",
  cursor: "pointer",
  transition: "opacity 0.2s",
  selectors: {
    "&:disabled": {
      opacity: 0.4,
      cursor: "not-allowed",
    },
    "&:hover:not(:disabled)": {
      opacity: 0.7,
    },
  },
});

export const pageIndicator = style({
  fontSize: "14px",
  color: "#555555",
  minWidth: "120px",
  textAlign: "center",
});
