# Implementation Plan — RAG / Knowledge-Graph Retrieval Visualizer

Source design doc: [`graph.md`](./graph.md).
Target: a new interactive demo section on this portfolio site (`nakahiro1206.github.io`), following the same pattern as `BongoCat` — a self-contained, playful, technically-impressive widget dropped into `App`.

## 0. Grounding in this repo (not a green-field app)

This is a single-page Vite + React 19 portfolio, not a dashboard product. Update: `deck.gl`, `@deck.gl/react`, `sigma`, and `graphology` have now been added to `package.json` (confirmed installed in `node_modules`), so this plan uses the original `graph.md` recommendation directly rather than the scaled-down R3F/`d3-force` fallback from the first draft:

- **Panel A / Panel C (point cloud, vector-space view):** `deck.gl` (`ScatterplotLayer`, `LineLayer` for edges/traversal paths, `PolygonLayer` for cluster/chunk outlines) via `@deck.gl/react`'s `<DeckGL>` component, layered over a plain `<div>` (no basemap needed — orthographic/2D view).
- **Knowledge-graph panel:** `graphology` for the graph data model (nodes/edges, traversal, community/cluster membership) + `sigma` (v3) for WebGL rendering, interaction, and picking.
- Already installed and still used: `zustand` (shared state), `@vanilla-extract/css` (styles), `gsap` (stage-transition timing, consistent with how `App` already animates sections).
- `react-three-fiber`/`three` remain available but are **not** used for this feature — deck.gl/sigma own the two visualization surfaces, keeping the retrieval-lab code isolated from the `Scene`/`BongoCat` three.js usage.

Scope from `graph.md` §8's "Recommended prototype" applies close to as-written: start with a few hundred points (300–600) for a portfolio piece rather than the 20k figure aimed at a standalone product demo — deck.gl/sigma can handle far more, but visual clarity at portfolio scale matters more than proving raw throughput.

## 1. Goal

Build one new section, `<RetrievalLab />`, added to `App` after `<BongoCat />`, that:

1. Shows a "data universe" of mock colored points (Panel A).
2. Lets the visitor build a query via color picker + sliders (Panel B).
3. Animates retrieval through explicit stages for three algorithms — naïve scan, chunked RAG, knowledge graph — shown side by side (Panel C).
4. Shows ranked results with score breakdown (Panel D).
5. Shows a simulated metrics comparison table (points inspected, latency, recall, precision, explainability).

Everything is mock/synthetic data — no real vector DB, no real documents. Clearly labeled as simulated.

## 2. Data model

```ts
// src/components/retrieval-lab/types/point.ts
interface DataPoint {
  id: string;                 // "P042"
  vector: [number, number, number]; // 3D mock feature vector, 0..1
  color: { rgb: [number, number, number]; hsv: [number, number, number] };
  chunkId: string;            // RAG chunk / partition
  clusterId: string;          // semantic cluster (also graph community)
  labels: string[];           // for the keyword-baseline demo
  importance: number;         // 0..1 → circle size
  confidence: number;         // 0..1 → border thickness
  position2d: [number, number]; // precomputed layout position for Panel A
}

interface GraphEdge {
  source: string;
  target: string;
  type: "SIMILAR_TO" | "DERIVED_FROM" | "PRECEDES" | "SAME_CATEGORY" | "CONTRADICTS";
  weight: number;
}
```

Mock data generator (`lib/generate-mock-data.ts`) produces:
- N points (default 400) across 3 clusters, 3 hues, positions pre-jittered per cluster.
- 5–10 chunks per cluster.
- A sparse edge list (`SIMILAR_TO`/`RELATED_TO` mostly, a few others) built from k-nearest-neighbors within the vector space, capped at ~2,000 edges.

All computed **once, at generation time** (module load / on "regenerate" click), not per frame. This is deterministic-enough (accepts a seed) so demos are reproducible.

## 3. Retrieval algorithms (pure functions, no framework deps)

`lib/retrieval/`:
- `naiveScan(query, points)` — scans every point, returns full distance-sorted list + trace of visit order.
- `chunkedRag(query, points, chunks)` — nearest chunks by centroid, then scan only points in those chunks, cosine similarity, top-k.
- `knowledgeGraph(query, points, edges)` — nearest entry nodes, 1–2 hop traversal filtered by edge type, hybrid score `0.6*vector + 0.25*graph + 0.15*metadata` (weights adjustable via UI sliders, per `graph.md` §4).
- `keywordBaseline(queryLabels, points)` — exact label-match variant, used to illustrate the "different failure mode" point from `graph.md` §5.

Each function returns not just results, but a **trace**: an ordered list of `{ pointId, stage, timestampMs }` events, which is what drives the stage-by-stage animation in Panel C. This is the same shape regardless of which algorithm produced it, so Panel C's animator is algorithm-agnostic.

Run on the **main thread first** (dataset is small — few hundred points, this is µs-to-low-ms work). Only move to a Web Worker if profiling in Phase 2 shows jank; don't build worker plumbing speculatively (see `graph.md`'s own "start without Wasm" advice — same logic applies to workers here at this scale).

## 4. Component structure (mirrors `bongo-cat/` conventions)

```
src/components/retrieval-lab/
  index.tsx                  # <RetrievalLab /> — section wrapper, layout of 4 panels
  styles.css.ts              # vanilla-extract, reuses `section`/`sectionLabel` from app/styles.css where possible
  types/
    point.ts
    retrieval.ts              # trace event, algorithm result, stage enum
  lib/
    generate-mock-data.ts
    color.ts                  # rgb<->hsv<->vector helpers
    build-graph.ts             # DataPoint[] + GraphEdge[] -> graphology Graph instance
    retrieval/
      naive-scan.ts
      chunked-rag.ts
      knowledge-graph.ts       # operates on the graphology Graph
      keyword-baseline.ts
  stores/
    retrieval-store.ts        # zustand: dataset, query, weights, selected algorithm(s), playback stage, results
  hooks/
    use-playback.ts           # drives Stage 1..6 timeline (gsap or plain rAF/timeout), reads/writes store
  panel-a-universe/
    index.tsx                 # R3F Canvas, InstancedMesh point cloud
    point-cloud-layer.tsx
  panel-b-query/
    index.tsx                 # color picker + sliders + preset query buttons
  panel-c-animation/
    index.tsx                 # 3-up side-by-side canvases (naive/rag/graph), driven by trace playback
    deck-run.tsx               # deck.gl replay canvas, used for naive-scan and chunked-rag columns
    graph-run.tsx              # sigma + graphology replay canvas, used for the knowledge-graph column
  panel-d-results/
    index.tsx                 # ranked cards + score breakdown
  metrics-table.tsx           # simulated metrics table (graph.md §6), clearly labeled "simulated"
```

Wire into `App`:

```tsx
// src/components/app/index.tsx
import { RetrievalLab } from "@/components/retrieval-lab";
...
<Publications />
<Skills />
<BongoCat />
<RetrievalLab />
```

Add a `section`/`sectionLabel` entry consistent with the rest of the page ("Projects" or "Demos") so it reads as part of the portfolio narrative, not a bolted-on widget.

## 5. Rendering approach per panel

- **Panel A (universe):** `<DeckGL>` with an `OrthographicView`, a `ScatterplotLayer` keyed by point id — `getFillColor` from `point.color.rgb`, `getRadius` from `importance`, `getLineWidth`/`getLineColor` from `confidence`. Cluster outlines via a `PolygonLayer` (convex hull per `clusterId`, computed once at generation time). Hover uses deck.gl's built-in `onHover`/`pickingInfo` (object picking is native — no manual raycasting) → tooltip showing id/RGB/HSV/chunk/neighbors, matching the doc's hover spec.
- **Panel B (query):** plain React + HTML `<input type="color">` or a small custom HSV picker, plus range sliders for the 3 semantic dimensions (topic/importance/recency), matching `graph.md`'s note that sliders must accompany the color picker since color alone doesn't convey meaning.
- **Panel C (animation):** three synchronized mini deck.gl canvases (reusing the Panel A `ScatterplotLayer` config, parameterized by which trace it's replaying), plus a `LineLayer` for candidate-expansion/graph-traversal edges, and a shared timeline scrubber. Visual state per point (faded / selected-chunk / candidate-glow / graph-edge / rejected / top-result) maps directly to the state table in `graph.md` §2, encoded as a `Uint8Array` of per-point state (matches the `PointBuffers` binary-buffer suggestion from the doc) and converted to per-point `fillColor`/`radius`/`lineWidth` accessors each animation frame. The **knowledge-graph** run in Panel C specifically renders through `graphology` + `sigma` instead of deck.gl, since that's the one algorithm where hop-by-hop edge traversal is the point — `sigma`'s built-in node/edge reducers drive the same faded/candidate/rejected/top-result states via per-node/edge color and size overrides, with `camera.animate`/highlighted-neighbor helpers for the traversal animation.
- **Panel D (results):** plain React list — colored swatch, id, similarity, and the score decomposition bars (vector/graph/metadata/final), reusing `section`/`entryList`-style primitives already in `app/styles.css.ts`.
- **Metrics table:** plain HTML table with the simulated numbers from `graph.md` §6, explicitly labeled "Simulated — not measured on real infrastructure."

## 6. Phased delivery

**Phase 1 — static single-algorithm prototype (done)**
- Mock data generator, types, `retrieval-store`.
- Panel A point cloud (hover tooltip working).
- Panel B query builder (color + sliders).
- One retrieval algorithm (chunked RAG) wired end-to-end: query → trace → Panel D ranked results.
- No animation yet — instant "jump to results" on submit.

**Phase 2 — remaining algorithms + knowledge-graph view (done, animation deferred)**
- Implemented `naiveScan` and `knowledgeGraph` (graphology traversal + adjustable hybrid-score weights).
- Implemented the `sigma` + `graphology` knowledge-graph view (`panel-c-animation/graph-run.tsx`) with node/edge reducers driving faded/candidate/traversed/top-result states.
- Algorithm selector added to Panel B; store centralizes dispatch via `runRetrieval()`.
- **Deferred, not done:** the 3-up synchronized deck.gl replay canvases and the `use-playback` stage-by-stage animation timeline from `graph.md` §7, and the standalone metrics comparison table (§6) — Panel D shows per-run `pointsInspected`/`edgesTraversed` inline instead of a dedicated table. Revisit if the animated side-by-side comparison is wanted later.
- Two real bugs found via browser testing (not caught by type-checking): sigma reserves the `type` attribute key for its rendering-program lookup, colliding with our edge `type` field (renamed to `relation`); and mounting sigma directly on a DOM node that also held a React-rendered sibling caused a reconciliation crash (gave sigma its own dedicated child div).

**Phase 3 — polish (done)**
- `keyword-baseline` algorithm (exact label match, ranked by secondary vector score) added as a 4th algorithm option — illustrates the exact-match failure mode from `graph.md` §5.
- Graph edges now render in Panel A via a deck.gl `LineLayer`, and the hover tooltip lists graph neighbors (via `graph.neighbors(id)`), per the original hover spec.
- RGB/HSV encoding toggle added to Panel A: HSV mode maps hue→cluster (using the doc's own example hues: finance 30°, environment 140°, technology 220°), saturation→confidence, value→recency — a pure display option that doesn't touch the underlying vector used for retrieval.
- Perf pass skipped — no jank observed at the current ~400-point scope, per the "don't build pre-emptively" guidance.
- Found and fixed a latent bug while wiring `keyword-baseline`: query presets defined a `labels` field that the store never actually applied (`setQueryVector` only touched the vector) — invisible before because metadata weight was small, but fatal for a label-exact-match algorithm. Added `setQueryLabels` and wired presets to set both.

Explicitly **out of scope** (per `graph.md`'s own guidance that this doesn't need it at portfolio scale): deck.gl, Sigma.js, WebAssembly, multithreading, real embeddings/PCA/UMAP. If a future iteration wants those, treat it as a separate plan.

## 7. Open questions before implementation starts

1. Where should this section live in the page narrative — new "Projects/Demos" section label, or folded under an existing one?
2. Point count target for v1 — the plan defaults to ~400; fine, or want it denser/sparser for visual balance against `BongoCat`/`Skills` sections?
3. Should the mock dataset be regenerable by the visitor (a "shuffle data" button), or fixed/seeded once per page load?

Resolved: rendering stack is deck.gl + sigma/graphology (now installed), so question 4 from the original draft is settled — no `d3-force` needed, `sigma` handles force-directed layout internally (or via its layout helpers) for the knowledge-graph panel.
