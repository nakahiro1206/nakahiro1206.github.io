import { style } from "@vanilla-extract/css";

export const sceneWrapper = style({
  position: "fixed",
  zIndex: 0,
  pointerEvents: "none",
  opacity: 0.85,

  // small screen (default)
  top: "20vh",
  right: "-15vw",
  height: "40vh",
  width: "100vw",

  "@media": {
    "screen and (min-width: 768px)": {
      top: 0,
      right: 0,
      width: "55vw",
      height: "90vh",
    },
  },
});
