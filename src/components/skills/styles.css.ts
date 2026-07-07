import { style } from "@vanilla-extract/css";

export const techCategory = style({
  fontSize: "11px",
  fontWeight: 500,
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  color: "#bbbbbb",
  marginBottom: "10px",
  marginTop: "20px",
  selectors: {
    "&:first-child": {
      marginTop: 0,
    },
  },
});

export const techGrid = style({
  display: "flex",
  flexWrap: "wrap",
  gap: "12px",
  alignItems: "flex-start",
});

export const techItem = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "5px",
  width: "55px",
});

export const techItemLabel = style({
  fontSize: "9px",
  color: "#aaaaaa",
  textAlign: "center",
  lineHeight: 1.2,
  wordBreak: "break-word",
});
