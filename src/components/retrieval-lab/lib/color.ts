import type { HSV, RGB } from "../types/point";

// vector components are normalized 0..1: [topic, importance, recency]
export function vectorToRgb([topic, importance, recency]: [number, number, number]): RGB {
  return {
    r: Math.round(topic * 255),
    g: Math.round(importance * 255),
    b: Math.round(recency * 255),
  };
}

export function rgbToHsv({ r, g, b }: RGB): HSV {
  const rf = r / 255;
  const gf = g / 255;
  const bf = b / 255;
  const max = Math.max(rf, gf, bf);
  const min = Math.min(rf, gf, bf);
  const delta = max - min;

  let h = 0;
  if (delta !== 0) {
    if (max === rf) h = ((gf - bf) / delta) % 6;
    else if (max === gf) h = (bf - rf) / delta + 2;
    else h = (rf - gf) / delta + 4;
    h *= 60;
    if (h < 0) h += 360;
  }

  const s = max === 0 ? 0 : delta / max;
  const v = max;

  return { h: Math.round(h), s: Math.round(s * 100), v: Math.round(v * 100) };
}

export function hsvToRgb(h: number, s: number, v: number): RGB {
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  let [r1, g1, b1] = [0, 0, 0];
  if (h < 60) [r1, g1, b1] = [c, x, 0];
  else if (h < 120) [r1, g1, b1] = [x, c, 0];
  else if (h < 180) [r1, g1, b1] = [0, c, x];
  else if (h < 240) [r1, g1, b1] = [0, x, c];
  else if (h < 300) [r1, g1, b1] = [x, 0, c];
  else [r1, g1, b1] = [c, 0, x];

  return {
    r: Math.round((r1 + m) * 255),
    g: Math.round((g1 + m) * 255),
    b: Math.round((b1 + m) * 255),
  };
}

// Semantic HSV encoding from graph.md §1: hue = cluster/category, saturation =
// confidence/specificity, value = importance or recency. Cluster hues match the
// design doc's own example (finance 30°, environment 140°, technology 220°).
export const CLUSTER_HUES: Record<string, number> = {
  finance: 30,
  environment: 140,
  technology: 220,
};

export function semanticHsvColor(clusterId: string, confidence: number, recency: number): RGB {
  const hue = CLUSTER_HUES[clusterId] ?? 0;
  const saturation = 0.3 + confidence * 0.7;
  const value = 0.35 + recency * 0.65;
  return hsvToRgb(hue, saturation, value);
}

export function rgbToCss({ r, g, b }: RGB): string {
  return `rgb(${r}, ${g}, ${b})`;
}

export function rgbToDeckColor({ r, g, b }: RGB, alpha = 255): [number, number, number, number] {
  return [r, g, b, alpha];
}
