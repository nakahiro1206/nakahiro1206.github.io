import { style, globalStyle } from "@vanilla-extract/css";

export const page = style({
  position: "relative",
  minHeight: "100vh",
  width: "100%",
  background: "#ffffff",
  boxSizing: "border-box",
  padding: "80px 24px 120px",
  display: "flex",
  justifyContent: "center",
});

export const backLink = style({
  position: "fixed",
  top: "24px",
  left: "24px",
  fontSize: "14px",
  color: "#555555",
  background: "none",
  border: "none",
  padding: 0,
  fontFamily: "inherit",
  cursor: "pointer",
  ":hover": {
    opacity: 0.6,
  },
  ":disabled": {
    opacity: 0.4,
    cursor: "default",
  },
});

export const content = style({
  width: "100%",
  maxWidth: "640px",
});

export const eyebrow = style({
  fontSize: "11px",
  fontWeight: 600,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "#999999",
  marginBottom: "12px",
});

export const heading = style({
  fontSize: "28px",
  fontWeight: 600,
  letterSpacing: "-0.5px",
  marginBottom: "40px",
  fontFamily: "'Space Grotesk', sans-serif",
  outline: "none",
});

// Hidden by default so there's no flash of visible content between Hobby
// mounting and PageTransition's reveal() timeline animating these in.
globalStyle("[data-hobby-hero] > *", {
  opacity: 0,
});
