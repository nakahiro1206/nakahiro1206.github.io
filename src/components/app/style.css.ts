import { style } from "@vanilla-extract/css";

export const page = style({
  position: "relative",
  zIndex: 1,
  maxWidth: "640px",
  margin: "0 auto",
  padding: "80px 24px 120px",
});

export const header = style({
  marginBottom: "56px",
});

export const name = style({
  fontSize: "28px",
  fontWeight: 600,
  letterSpacing: "-0.5px",
  marginBottom: "6px",
  fontFamily: "'Space Grotesk', sans-serif",
});

export const subtitle = style({
  fontSize: "15px",
  color: "#555555",
  fontWeight: 400,
});

export const section = style({
  marginBottom: "48px",
});

export const sectionLabel = style({
  fontSize: "11px",
  fontWeight: 600,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "#999999",
  marginBottom: "16px",
});

export const bodyText = style({
  fontSize: "15px",
  color: "#333333",
  lineHeight: 1.7,
});

export const entryList = style({
  listStyle: "none",
  display: "flex",
  flexDirection: "column",
  gap: "20px",
});

export const entryTitle = style({
  fontSize: "15px",
  fontWeight: 500,
  marginBottom: "2px",
});

export const entryMeta = style({
  fontSize: "13px",
  color: "#777777",
});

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

export const divider = style({
  border: "none",
  borderTop: "1px solid #eeeeee",
  marginBottom: "48px",
});
