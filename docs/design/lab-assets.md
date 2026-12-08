# Lab assets

Equipment only. No human figures and no anatomical models. This stage is a 2D simulation, in the spirit of a school virtual lab: the glassware stays on the page and the layers inside it change. There is no 3D. Offline packaging is not required for this stage. Online delivery is enough.

Each file is a drop-in for a `LabAsset` with the same `id`. Display sizes are CSS pixels. The drawing sits in a 160 × 160 box.

| id | File | Bench | Chip | Hero |
|---|---|---|---|---|
| `beaker` | [illustrations/beaker.svg](illustrations/beaker.svg) | 96 | 64 | 128 |
| `conical-flask` | [illustrations/conical-flask.svg](illustrations/conical-flask.svg) | 96 | 64 | 128 |
| `test-tube` | [illustrations/test-tube.svg](illustrations/test-tube.svg) | 96 | 64 | 128 |
| `stirring-rod` | [illustrations/stirring-rod.svg](illustrations/stirring-rod.svg) | 96 | 64 | — |
| `dropper` | [illustrations/dropper.svg](illustrations/dropper.svg) | 96 | 64 | — |
| `watch-glass` | [illustrations/watch-glass.svg](illustrations/watch-glass.svg) | 96 | 64 | — |
| `spatula` | [illustrations/spatula.svg](illustrations/spatula.svg) | 96 | 64 | — |
| `timer` | [illustrations/timer.svg](illustrations/timer.svg) | 96 | 64 | — |
| `copper-sulfate-crystals` | [illustrations/copper-sulfate-crystals.svg](illustrations/copper-sulfate-crystals.svg) | 96 | 64 | — |
| `water` | [illustrations/water.svg](illustrations/water.svg) | 96 | 64 | — |

`student-glassware.svg` is removed. Do not draw a person in its place.

The copper sulfate colours are the design palette (`#F5F5F5` through `#0ABAB5`). They are not a signed chemical colour. Liquid in the vessels uses mint `#DDF2F1` until `TBD_TEACHER_COLOURS` replaces that fill. The formula, the water count, and any measured volume stay `TBD_TEACHER`.

## Layers to animate

Do not redraw the glass when the experiment changes. Set attributes on these ids. `prefers-reduced-motion: reduce` skips travel and growth. The end state still appears.

| Layer id pattern | How to move it |
|---|---|
| `{id}-liquid-level` | `transform: scaleY(0–1)` with origin at the bottom. `0` is empty, `1` is the drawn level. |
| `{id}-liquid-fill` | `fill`, when a teacher colour exists |
| `{id}-bubble-1` … | `cy` upward and `opacity`. Reduced motion: leave them still |
| `{id}-crystal-1` … | `opacity` and `scale`. Hidden vessels start at `opacity="0"` |
| `{id}-gas` | `opacity` from 0 to 1. It starts hidden |
| `timer-hand-minute`, `timer-hand-second` | `rotate` around `80, 84` in the 160 box. No digits |
| `dropper-drop` | `translate` downward |
| `stirring-rod-shaft`, `spatula-tool` | `rotate` the whole tool |

Vessels that include liquid, bubbles, crystals, and gas: `beaker`, `conical-flask`, `test-tube`, `watch-glass`.

| id | Extra layers |
|---|---|
| `water` | `water-liquid-level`, `water-drop` |
| `dropper` | `dropper-body`, `dropper-drop` |
| `stirring-rod` | `stirring-rod-shaft` only |
| `spatula` | `spatula-tool`, `spatula-crystals` (hidden until a solid is on the blade) |
| `timer` | `timer-face`, `timer-hand-minute`, `timer-hand-second` |
| `copper-sulfate-crystals` | `copper-sulfate-crystals-1` … `4` inside `copper-sulfate-crystals-pile` |

The hydration scene [copper-sulfate-hydration.svg](illustrations/copper-sulfate-hydration.svg) uses `hydration-liquid`, `hydration-crystals`, `hydration-bubbles`, and `hydration-gas`, and the same `data-state` values as before: `dehydrated`, `adding-water`, `hydrating`, `hydrated`.

`gas-jar.svg` uses `gas-jar-bubbles` and `gas-jar-gas` (hidden until a gas practical needs it).

360 px previews of home and each lesson step are in [previews/](previews/).
