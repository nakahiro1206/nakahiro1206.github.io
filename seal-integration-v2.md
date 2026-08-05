# Seal — wetness handoff (v2)

Supersedes v1. Asset: `Documents/Blender/export/seal-web.glb` — **1,365 KB**, ~61,900 tris.

Meshes in the file: `Seal_Web` (body), `Web_Fur_Cards`, `Web_Whiskers`,
`Web_Eye_L/R`, `Web_Nostril_L/R`, `Web_Mouth`.

## What changed from v1

The wet state used to **retract** the fur, which left bare mesh showing — it read as a
naked rat. It now **clumps** instead: cards comb flat and gather toward ~850 tuft
seeds, so wet skin shows in the gaps between slicked strands rather than everywhere.

Mottling is new. Harbor-seal spots plus a dorsal/ventral gradient are baked into
`COLOR_0` as a **multiplier in 0.40–1.00** (not absolute colour), so the slider keeps
full control of overall tone while the pattern rides on top. It's Draco-compressed
and needed no UV unwrap. It also fixed a problem it wasn't aimed at: the whiskers
were invisible against uniform pale fur and now read clearly.

## READ THIS FIRST — baseColorFactor ships white

Blender's exporter does **not** fold my vertex-colour multiply chain into
`baseColorFactor`, so both animated materials export as `[1,1,1,1]`. The GLB's
neutral state is untinted: mottle × white, a flat light grey — *not* the dry cream
you saw in Blender.

**You must set the dry colours explicitly on mount**, not only during transitions.
If you skip this and leave the slider at 0, the seal renders wrong.

## The six things wetness drives

Both `Seal_Web_Skin` and `Fur_Card_Mat` export `KHR_materials_clearcoat`, so
GLTFLoader instantiates **MeshPhysicalMaterial** for both and `clearcoat` is
animatable on each. The non-zero dry clearcoat values exist purely to force that.

### Body — `Seal_Web`

| property | dry (0) | wet (1) |
|---|---|---|
| `color` | 0.90, 0.86, 0.78 | 0.17, 0.19, 0.23 |
| `roughness` | 0.75 | 0.12 |
| `clearcoat` | 0.05 | 0.22 |
| `clearcoatRoughness` | 0.30 | 0.03 |

### Fur cards — `Web_Fur_Cards`

| property | dry (0) | wet (1) |
|---|---|---|
| `color` | 1.00, 1.00, 1.00 | 0.21, 0.23, 0.27 |
| `roughness` | 0.88 | 0.30 |
| `clearcoat` | 0.03 | 0.10 |
| morph `fur_wet` | 0.0 | 1.0 |

The fur **roughness** shift matters more than the colour. Wet fur is glossy; if you
lerp only colour you get dark matte fur, which reads as dirt. Keep the wet fur
slightly *lighter* than the wet skin (0.21 vs 0.17) so strands separate visually —
but not much lighter, or they pop as pale flecks instead of sheen.

Colours are **linear**. Lerp directly, no sRGB conversion.

```js
const cards = scene.getObjectByName('Web_Fur_Cards')
cards.morphTargetInfluences[cards.morphTargetDictionary['fur_wet']] = w
```

Whiskers, eyes, nostrils and mouth are static — they need no lerp.

## Easing

Drive all six from one eased value. The fur should slick down slightly ahead of the
material darkening: feed the morph `pow(w, 0.8)` and the materials `pow(w, 1.2)`.

## Re-export settings (all four matter)

```
export_vertex_color      = 'ACTIVE'   # 'MATERIAL' silently drops COLOR_0
export_all_vertex_colors = False      # True duplicates it as COLOR_1
export_morph_normal      = False      # saves ~490 KB of raw deltas
export_draco_...         = True, level 6
```

`export_vertex_color='MATERIAL'` (the default) looks correct but emits nothing,
because the exporter can't parse a VertexColor → Multiply → BaseColor chain.

## Two standing gotchas

**alphaMode resets on every export.** Blender 5.1 rejects `CLIP` (remaps to
`HASHED`), so the fur cards always export as `alphaMode: BLEND`. With 6,000
overlapping cards that means depth-sorted transparency and halo artifacts. The
shipped GLB is patched to `MASK` / `alphaCutoff: 0.5`. Re-patch after every export,
or override on load:

```js
cards.material.transparent = false
cards.material.alphaTest = 0.5
cards.material.depthWrite = true
```

**Keep asset filenames lowercase.** macOS is case-insensitive, Linux is not.

## Environment is required, not polish

At roughness 0.12 the wet seal is almost entirely reflection, and now the fur is
glossy too. With no environment map both render as flat dark shapes — far worse
than the Blender preview. Add `<Environment />` when you set up the canvas.

Better still, lerp the lighting with wetness: warm bright sun at 0, cool dim
overcast at 1. A dark glossy seal under warm sunny light contradicts the weather,
and no amount of rain geometry fixes that.

## Known open items

- `00_Base` in the .blend has drifted (old ball nose, lateral eyes). It no longer
  serves a purpose now that there's one variant — recommend retiring it.
- 8 meshes = 8 draw calls. The nostrils and mouth share a material and could be
  joined; so could the two eyes. Worth doing in the mobile pass, not before.
- Whiskers don't react to wetness. Real wet whiskers clump and droop. A second
  morph target on `Web_Whiskers` would fix it if it bothers you.