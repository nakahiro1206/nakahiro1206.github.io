# Seal — wetness slider handoff

Asset: `Documents/Blender/export/seal-web.glb` (1,020 KB, Draco)

Single mesh set. Wetness is driven by **three** things in parallel, all from one `0..1` value.

## 1. Morph target on the fur cards

Mesh `Web_Fur_Cards` exposes one morph target named `fur_wet`.

```js
const cards = scene.getObjectByName('Web_Fur_Cards')
const i = cards.morphTargetDictionary['fur_wet']
cards.morphTargetInfluences[i] = wetness   // 0 = lofted fur, 1 = slicked flat
```

Cards retract to 34% length / 55% width and lose their loft, so the fur slicks
down against the body rather than fading out. No opacity animation involved —
that's deliberate, see the alphaMode note below.

## 2. Body material lerp

Material `Seal_Web_Skin` exports with `KHR_materials_clearcoat` +
`KHR_materials_specular`, so GLTFLoader instantiates a **MeshPhysicalMaterial**.
The non-zero dry clearcoat (0.05) exists purely to force that — with clearcoat
at 0 you'd get a MeshStandardMaterial and `clearcoat` wouldn't exist to animate.

| property | dry (0) | wet (1) |
|---|---|---|
| `color` | 0.86, 0.79, 0.65 | 0.085, 0.100, 0.125 |
| `roughness` | 0.75 | 0.12 |
| `clearcoat` | 0.05 | 0.22 |
| `clearcoatRoughness` | 0.30 | 0.03 |

Colours are **linear**, matching `baseColorFactor`. Lerp them directly — do not
apply an sRGB conversion.

## 3. Fur card tint

Material `Fur_Card_Mat` exports with `baseColorFactor` = white and the fur alpha
texture as `baseColorTexture`. In three.js `material.color` multiplies the map,
so tinting needs no shader work:

| property | dry (0) | wet (1) |
|---|---|---|
| `color` | 1.0, 1.0, 1.0 | 0.13, 0.15, 0.18 |

Without this the wet seal reads as *spotted* — pale fur wisps over dark skin.

## Easing

Drive all three from one eased value rather than the raw slider. The fur looks
best if it slicks down slightly ahead of the material darkening — try feeding the
morph `pow(w, 0.8)` and the material `pow(w, 1.2)`.

---

## Two standing gotchas

**alphaMode resets on every export.** Blender 5.1 no longer accepts `CLIP` as a
blend method (it silently remaps to `HASHED`), so the exporter always writes
`alphaMode: BLEND` for the fur cards. With ~4,200 mutually overlapping cards that
means depth-sorted transparency and visible halo/sorting artifacts. The shipped
GLB has been patched to `MASK` / `alphaCutoff: 0.5`. **Re-patch after every
re-export**, or override on load:

```js
cards.material.transparent = false
cards.material.alphaTest = 0.5
cards.material.depthWrite = true
```

**Keep asset filenames lowercase.** macOS is case-insensitive, Linux is not. A
reference to `/models/seal.glb` will resolve against a file named `Seal.glb` in
local dev and 404 in production.

## Size note

Morph deltas are not Draco-compressed, so they dominate the file (~630 KB of the
1,020 KB; dropping morph normals already saved 492 KB). If that matters, the
morph can be eliminated entirely: bake each card's root position into `COLOR_0`
(which *is* Draco-compressible) and do the retraction in a vertex shader via
`onBeforeCompile`. That lands near 400 KB at the cost of custom shader code.

## Environment is required, not polish

At roughness 0.12 the wet seal is almost entirely reflection. With no environment
map it renders as a flat dark blob — much worse than the Blender preview, which
at least reflects a coloured world. Add `<Environment />` when you set up the
canvas, not in the polish phase.