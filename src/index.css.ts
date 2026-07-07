import { globalStyle } from "@vanilla-extract/css";

globalStyle("*, *::before, *::after", {
  boxSizing: "border-box",
  margin: 0,
  padding: 0,
});

globalStyle("html, body", {
  fontFamily: "'Inter', 'Space Grotesk', system-ui, sans-serif",
  backgroundColor: "#ffffff",
  color: "#111111",
  lineHeight: 1.6,
  fontSize: "16px",
});

globalStyle("a", {
  color: "#111111",
  textDecoration: "underline",
  textUnderlineOffset: "3px",
});

globalStyle("a:hover", {
  opacity: 0.6,
});
