# Lab assets

Equipment only. No human figures, no anatomical models, and no 3D files. Sashik will add 3D models later. Until then the app uses these SVGs.

Each file is a drop-in for a `LabAsset` with the same `id`. Display sizes are CSS pixels. The drawing is a three-quarter front view, centred in a 160 × 160 box.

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

The copper sulfate colours in `copper-sulfate-crystals` and in [copper-sulfate-hydration.svg](illustrations/copper-sulfate-hydration.svg) are the design palette (`#F5F5F5` through `#0ABAB5`). They are not a signed chemical colour. The formula and the water count stay `TBD_TEACHER`.

Scene files that are also equipment-only, and are not `LabAsset` ids: `rate-conical-flask.svg`, `metal-strips.svg`, `gas-jar.svg`. `student-glassware.svg` is removed. Do not draw a person in its place.

## Future 3D slot

Same `id`. Do not commit a model. When a model is added, it replaces the SVG in `LabAsset` without renaming the id.

| id | Viewpoint | Scale | Notes |
|---|---|---|---|
| `beaker` | Three-quarter, about 25° above the lip, facing the spout | 80 mm tall | Empty glass. Liquid is a separate material, not baked into the mesh |
| `conical-flask` | Same camera | 90 mm tall | Empty |
| `test-tube` | Same camera, slight tilt kept | 120 mm long | Empty |
| `stirring-rod` | Side three-quarter | 200 mm long | No hand |
| `dropper` | Side three-quarter, bulb up | 140 mm long | Bulb and glass separate materials |
| `watch-glass` | Above and in front, shallow | 80 mm diameter | Empty |
| `spatula` | Side three-quarter | 180 mm long | No load of powder |
| `timer` | Front three-quarter | 70 mm wide | Face has no digits until the lesson passes a time |
| `copper-sulfate-crystals` | Three-quarter pile | 40 mm across | Swap colour only after `TBD_TEACHER_COLOURS` |
| `water` | Three-quarter beaker plus a drop | 60 mm beaker | Volume is not a measured amount |

360 px previews of home and each lesson step, with state, feedback, and motion notes, are in [previews/](previews/).
