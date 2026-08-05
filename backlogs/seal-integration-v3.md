# Seal — environment addendum (v3)

Add to v2. Two files now:

| file | size | tris |
|---|---|---|
| `seal-web.glb` | 1,431 KB | 64,600 |
| `env-rock.glb` | 26 KB | 1,408 |

Total ~66,000 tris. The environment cost almost nothing; the fur is still 55% of the budget.

## What free orbit changed

Two of the three Tier-1 ideas were pitched as flat, camera-facing cards. Under orbit
those fail, so they were rebuilt:

- **Droplets are real 3D domes**, not alpha discs. 8 triangles each, 340 of them,
  2,720 tris total. Flat discs would have vanished edge-on the moment someone dragged.
- **The contact shadow is not a decal.** A flat dark quad is fine under a fixed camera
  and wrong under orbit plus future animation. See below.

## Droplets — `Web_Droplets`

Morph target `droplets_wet`, same pattern as the fur:

```js
const d = scene.getObjectByName('Web_Droplets')
d.morphTargetInfluences[d.morphTargetDictionary['droplets_wet']] = w
```

Basis is the beads at **6% scale, not zero** — collapsing fully to a point leaves
normals undefined, and some drivers render garbage rather than nothing. At 6% they're
sub-pixel and invisible while staying well-formed.

Placement is weighted toward upward-facing skin (rain lands there) and skips anything
facing more than 55° downward, so no beads are trapped between belly and rock. They
sit 3 mm proud of the skin so they rest on the slicked fur rather than inside it.

Material `Droplet_Mat` is opaque, not transmissive — roughness 0.05 with clearcoat 1.0.
Real droplets are transparent, but 340 transparent beads means 340 sort-order problems.
Opaque and very glossy reads correctly because the bead is sold by its *highlight*, not
by refraction. No lerp needed; the morph alone handles appearance.

## Rock — `env-rock.glb`

1,408 tris, no textures at all. Stone speckle rides in `COLOR_0` using the same
multiplier trick as the seal's mottling.

Two more properties to lerp:

| property | dry (0) | wet (1) |
|---|---|---|
| `color` | 0.24, 0.22, 0.19 | 0.18, 0.17, 0.16 |
| `roughness` | 0.86 | 0.24 |
| `clearcoat` | 0.04 | 0.20 |

Note the rock's colour swing is deliberately **much smaller than the seal's**. The seal
travels 0.90 → 0.17; if the rock tracked that range it would stay the same value as the
seal at both ends and the hero would never separate. Wet rock reads wet mostly through
roughness and clearcoat, not albedo.

**Do not move the seal in X/Y without regenerating the rock.** The rock's top surface is
held deliberately flat inside an ellipse matching the seal's footprint (semi-axes 0.85 ×
0.36) and only becomes displaced outside it. Slide the seal sideways and a visible gap
opens under the belly.

## Contact shadow

Two layers, and you want both:

1. **Baked, already done** — ambient occlusion is written into the rock's `COLOR_0`,
   darkening up to 46% under the footprint with a quadratic falloff. Free: no extra draw
   call, no transparency, correct from every orbit angle.
2. **Dynamic, your side** — use drei's `<ContactShadows />` for the actual cast shadow.
   A baked decal can't follow the seal once Phase 7 makes it bounce, and a flat quad
   breaks under orbit anyway. The baked AO is the grounding floor; ContactShadows is the
   shadow.

## Honest caveat on contrast

I set the rock's albedo to roughly a 4:1 separation from the fur (0.24 against ~0.90),
but I could **not verify the separation in Blender's preview**. The preview is lit by a
flat 0.6-strength world plus one sun, which floods everything and compresses the
difference — darkening the rock from 0.58 to 0.24 barely changed the screenshot.

That preview is not your shipping lighting. Judge and retune this in R3F against the
real environment map, where the tone response will be completely different. The
numbers above are a sane starting ratio, not a final answer.

## Minor known issues

- Droplet domes have no bottom face (they sit against skin). Orbiting to look up from
  underneath at extreme angles could reveal an open shell on belly droplets. They're
  3–8 mm across, so this is theoretical rather than visible.
- The rock is faceted by design at 1,408 tris. If you want it smoother, raise `NR`/`NS`
  in the generator rather than adding a subdivision modifier — the displacement is
  evaluated per-vertex, so subdividing after the fact just smooths the noise away.