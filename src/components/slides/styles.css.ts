import { style } from "@vanilla-extract/css";

export const page = style({
  position: "relative",
  minHeight: "100vh",
  width: "100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "24px",
  padding: "40px 24px",
  boxSizing: "border-box",
  overflowX: "hidden",
  "@media": {
    "(max-width: 640px)": {
      padding: "64px 12px 24px",
    },
  },
});

export const backLink = style({
  position: "absolute",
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
});
