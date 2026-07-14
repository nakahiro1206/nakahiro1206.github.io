import { useMemo, useState } from "react";
import { DeckGL, LineLayer, OrthographicView, PolygonLayer, ScatterplotLayer } from "deck.gl";
import type { PickingInfo } from "deck.gl";
import type { DataPoint } from "../types/point";
import { useRetrievalStore } from "../stores/retrieval-store";
import { rgbToCss, semanticHsvColor } from "../lib/color";
import { canvasWrap, colorModeButton, colorModeRow, tooltip } from "./styles.css";

type ColorMode = "rgb" | "hsv";

const INITIAL_VIEW_STATE = { target: [0, 0, 0] as [number, number, number], zoom: 5.2 };

function clusterHull(points: DataPoint[]): [number, number][] {
  // Simple bounding-box-ish hull (4 corners with padding) — enough to read as a cluster outline.
  const xs = points.map((p) => p.position2d[0]);
  const ys = points.map((p) => p.position2d[1]);
  const pad = 0.8;
  const minX = Math.min(...xs) - pad;
  const maxX = Math.max(...xs) + pad;
  const minY = Math.min(...ys) - pad;
  const maxY = Math.max(...ys) + pad;
  return [
    [minX, minY],
    [maxX, minY],
    [maxX, maxY],
    [minX, maxY],
  ];
}

export function PanelAUniverse() {
  const dataset = useRetrievalStore((s) => s.dataset);
  const graph = useRetrievalStore((s) => s.graph);
  const setHoveredPointId = useRetrievalStore((s) => s.setHoveredPointId);
  const [hoverInfo, setHoverInfo] = useState<PickingInfo<DataPoint> | null>(null);
  const [colorMode, setColorMode] = useState<ColorMode>("rgb");

  const clusterOutlines = useMemo(() => {
    const byCluster = new Map<string, DataPoint[]>();
    for (const p of dataset.points) {
      const arr = byCluster.get(p.clusterId) ?? [];
      arr.push(p);
      byCluster.set(p.clusterId, arr);
    }
    return Array.from(byCluster.entries()).map(([clusterId, pts]) => ({
      clusterId,
      polygon: clusterHull(pts),
    }));
  }, [dataset.points]);

  const edgeLines = useMemo(() => {
    const pointsById = new Map(dataset.points.map((p) => [p.id, p]));
    return dataset.edges.flatMap((edge) => {
      const source = pointsById.get(edge.source);
      const target = pointsById.get(edge.target);
      if (!source || !target) return [];
      return [{ sourcePosition: source.position2d, targetPosition: target.position2d }];
    });
  }, [dataset.points, dataset.edges]);

  const neighborIds = hoverInfo?.object ? graph.neighbors(hoverInfo.object.id) : [];

  const layers = [
    new PolygonLayer({
      id: "cluster-outlines",
      data: clusterOutlines,
      getPolygon: (d) => d.polygon,
      getFillColor: [255, 255, 255, 8],
      getLineColor: [255, 255, 255, 40],
      getLineWidth: 2,
      lineWidthUnits: "pixels",
      stroked: true,
      filled: true,
    }),
    new LineLayer({
      id: "graph-edges",
      data: edgeLines,
      getSourcePosition: (d) => d.sourcePosition,
      getTargetPosition: (d) => d.targetPosition,
      getColor: [255, 255, 255, 18],
      getWidth: 1,
      widthUnits: "pixels",
    }),
    new ScatterplotLayer<DataPoint>({
      id: "data-points",
      data: dataset.points,
      getPosition: (d) => d.position2d,
      getFillColor: (d): [number, number, number, number] => {
        const rgb =
          colorMode === "hsv" ? semanticHsvColor(d.clusterId, d.confidence, d.vector[2]) : d.rgb;
        return [rgb.r, rgb.g, rgb.b, 220];
      },
      updateTriggers: { getFillColor: colorMode },
      getLineColor: (d) => [255, 255, 255, Math.round(d.confidence * 180)],
      getLineWidth: 1,
      lineWidthUnits: "pixels",
      stroked: true,
      getRadius: (d) => 0.12 + d.importance * 0.22,
      radiusUnits: "common",
      pickable: true,
      autoHighlight: true,
      highlightColor: [255, 255, 255, 100],
      onHover: (info) => {
        setHoverInfo(info.object ? (info as PickingInfo<DataPoint>) : null);
        setHoveredPointId(info.object ? info.object.id : null);
      },
    }),
  ];

  return (
    <div className={canvasWrap}>
      <DeckGL
        views={new OrthographicView({ id: "universe" })}
        initialViewState={INITIAL_VIEW_STATE}
        controller={true}
        layers={layers}
        style={{ position: "relative", width: "100%", height: "100%" }}
      />
      <div className={colorModeRow}>
        {(["rgb", "hsv"] as ColorMode[]).map((mode) => (
          <button
            key={mode}
            type="button"
            className={colorModeButton}
            data-active={colorMode === mode}
            onClick={() => setColorMode(mode)}
          >
            {mode.toUpperCase()}
          </button>
        ))}
      </div>
      {hoverInfo?.object && hoverInfo.x !== undefined && hoverInfo.y !== undefined && (
        <div className={tooltip} style={{ left: hoverInfo.x + 12, top: hoverInfo.y + 12 }}>
          <div>
            <strong>{hoverInfo.object.id}</strong>
          </div>
          <div>RGB: {hoverInfo.object.rgb.r}, {hoverInfo.object.rgb.g}, {hoverInfo.object.rgb.b}</div>
          <div>
            HSV: {hoverInfo.object.hsv.h}°, {hoverInfo.object.hsv.s}%, {hoverInfo.object.hsv.v}%
          </div>
          <div>Chunk: {hoverInfo.object.chunkId}</div>
          <div>Graph neighbors: {neighborIds.length > 0 ? neighborIds.join(", ") : "none"}</div>
          <div style={{ color: rgbToCss(hoverInfo.object.rgb) }}>●</div>
        </div>
      )}
    </div>
  );
}
