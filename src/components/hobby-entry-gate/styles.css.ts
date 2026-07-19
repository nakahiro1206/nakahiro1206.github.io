import { style } from "@vanilla-extract/css";

export const gate = style({
  outline: "none",
});

export const progressTrack = style({
  width: "100%",
  height: "2px",
  background: "#eeeeee",
  marginTop: "20px",
  marginBottom: "16px",
  overflow: "hidden",
});

export const progressBar = style({
  width: "100%",
  height: "100%",
  background: "#555555",
  transform: "scaleX(0)",
  transformOrigin: "left center",
  willChange: "transform",
});

export const enterButton = style({
  fontSize: "13px",
  fontWeight: 500,
  letterSpacing: "0.02em",
  color: "#555555",
  background: "none",
  border: "1px solid #dddddd",
  borderRadius: "999px",
  marginTop: "8px",
  padding: "10px 24px",
  cursor: "pointer",
  fontFamily: "inherit",
  transition: "border-color 0.2s, color 0.2s",
  ":hover": {
    color: "#333333",
    borderColor: "#bbbbbb",
  },
  ":disabled": {
    color: "#aaaaaa",
    cursor: "default",
  },
});
