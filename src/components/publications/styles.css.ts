import {style} from "@vanilla-extract/css";


export const pubItem = style({
  borderLeft: "2px solid #eeeeee",
  paddingLeft: "16px",
});

export const pubTitle = style({
  fontSize: "15px",
  fontWeight: 500,
  lineHeight: 1.5,
  marginBottom: "4px",
});

export const pubVenue = style({
  fontSize: "13px",
  color: "#777777",
});

export const pubAuthors = style({
  fontSize: "13px",
  color: "#555555",
  marginTop: "4px",
});

export const pubAbstract = style({
  fontSize: "13px",
  color: "#666666",
  lineHeight: 1.65,
  marginTop: "8px",
});

export const pubToggle = style({
  display: "inline",
  background: "none",
  border: "none",
  padding: 0,
  fontSize: "13px",
  color: "#999999",
  cursor: "pointer",
  textDecoration: "underline",
  textUnderlineOffset: "2px",
  ":hover": {
    color: "#555555",
  },
});

export const pubFigure = style({
  marginTop: "12px",
  borderRadius: "6px",
  overflow: "hidden",
  border: "1px solid #eeeeee",
});

export const pubFigureImg = style({
  display: "block",
  width: "100%",
  height: "auto",
});

export const pubLinks = style({
  marginTop: "12px",
});

export const pubSlideLink = style({
  background: "none",
  border: "none",
  padding: 0,
  fontFamily: "inherit",
  fontSize: "13px",
  fontWeight: 500,
  color: "#111111",
  textDecoration: "underline",
  textUnderlineOffset: "2px",
  cursor: "pointer",
  ":hover": {
    opacity: 0.6,
  },
});