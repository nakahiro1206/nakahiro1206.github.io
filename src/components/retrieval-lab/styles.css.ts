import { style } from "@vanilla-extract/css";

export const layout = style({
  display: "flex",
  flexDirection: "column",
  gap: "20px",
});

export const note = style({
  fontSize: "12px",
  color: "#999999",
  fontStyle: "italic",
});
