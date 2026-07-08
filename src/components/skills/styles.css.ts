import { style } from "@vanilla-extract/css";

export const marqueeViewport = style({
  position: "relative",
  overflow: "hidden",
  width: "100%",
  padding: "10px 0",
  maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
  WebkitMaskImage:
    "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
  selectors: {
    "&:not(:first-child)": {
      marginTop: "4px",
    },
  },
});

export const marqueeTrack = style({
  display: "flex",
  width: "max-content",
  gap: "16px",
  willChange: "transform",
});

export const techItem = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "5px",
  width: "55px",
  flexShrink: 0,
});

export const techItemLabel = style({
  fontSize: "9px",
  color: "#aaaaaa",
  textAlign: "center",
  lineHeight: 1.2,
  wordBreak: "break-word",
});
