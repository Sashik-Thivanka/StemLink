# Design foundations

**Status:** Design proposal, 8 December 2026. Replaces the 7 December token set after Sashik’s Material 3 direction.
**Owner:** PIXEL. Still design docs only. No application code.
**Source:** [Material Design 3](https://m3.material.io/), using the colour roles from the LearnLoop home reference. The lesson is still one task per screen, with instant feedback, on a 360 px phone.

Chemistry values stay `TBD_TEACHER`. Illustration fills use this palette. They are not the colours of real solutions. Those remain `TBD_TEACHER_COLOURS`.

Figures: [swatches](wireframes/00-colour-tokens.svg), [focus and targets](wireframes/00-targets-and-focus.svg), [home, mobile](wireframes/22-home-mobile.svg), [home, wide](wireframes/23-home-desktop.svg).

## Colour roles, light

These are the LearnLoop roles. CSS variables use the M3 names. Ratios are WCAG 2.x contrast for the text or UI edge named in the last column.

| Role | CSS variable | Hex | Contrast |
|---|---|---|---|
| primary | `--md-sys-color-primary` | `#5B4FC4` | White label 6.25:1. Edge on white 6.25:1 |
| on-primary | `--md-sys-color-on-primary` | `#FFFFFF` | 6.25:1 on primary |
| primary-container | `--md-sys-color-primary-container` | `#E4DFFF` | on-surface 13.28:1. on-surface-variant 7.22:1 |
| on-primary-container | `--md-sys-color-on-primary-container` | `#1C1B20` | 13.28:1 on primary-container |
| secondary-container | `--md-sys-color-secondary-container` | `#FFDDB8` | on-surface 13.27:1. on-surface-variant 7.22:1 |
| on-secondary-container | `--md-sys-color-on-secondary-container` | `#1C1B20` | 13.27:1 on secondary-container |
| tertiary-container | `--md-sys-color-tertiary-container` | `#FFD8EC` | on-surface 13.27:1. on-surface-variant 7.22:1 |
| on-tertiary-container | `--md-sys-color-on-tertiary-container` | `#1C1B20` | 13.27:1 on tertiary-container |
| background | `--md-sys-color-background` | `#FCF8FF` | on-surface 16.31:1. on-surface-variant 8.87:1 |
| surface | `--md-sys-color-surface` | `#FFFFFF` | on-surface 17.11:1. on-surface-variant 9.30:1 |
| surface-container-low | `--md-sys-color-surface-container-low` | `#F6F2FA` | on-surface 15.48:1. on-surface-variant 8.42:1 |
| surface-container | `--md-sys-color-surface-container` | `#F0ECF6` | on-surface 14.70:1. on-surface-variant 7.99:1 |
| surface-container-high | `--md-sys-color-surface-container-high` | `#EAE6F1` | on-surface 13.93:1. on-surface-variant 7.57:1 |
| on-surface | `--md-sys-color-on-surface` | `#1C1B20` | See the containers above. Lowest of those is 13.28:1 |
| on-surface-variant | `--md-sys-color-on-surface-variant` | `#47464F` | Lowest on a pastel container is 7.22:1 |
| outline | `--md-sys-color-outline` | `#787680` | 4.47:1 on white, 4.26:1 on background, 4.04:1 on surface-container-low, 3.84:1 on surface-container. All meet 3:1 for a UI edge |
| outline-variant | `--md-sys-color-outline-variant` | `#CAC4D0` | 1.70:1 on white. Fails 3:1. Decorative dividers only |
| inverse-surface | `--md-sys-color-inverse-surface` | `#313036` | inverse-on-surface 11.56:1. inverse-primary 7.69:1 |
| inverse-on-surface | `--md-sys-color-inverse-on-surface` | `#F5EFF7` | 11.56:1 on inverse-surface |
| inverse-primary | `--md-sys-color-inverse-primary` | `#C8BFFF` | 7.69:1 on inverse-surface |
| error | `--md-sys-color-error` | `#BA1A1A` | 6.46:1 on white, 6.16:1 on background, 5.01:1 on each container |

Grey supporting text (`on-surface-variant` `#47464F`) clears 4.5:1 on every light surface and on the three pastel containers. The lowest pastel pair is 7.22:1.

### Derived roles

The reference did not name these. They complete M3 components. Each pair below was checked.

| Role | Hex | Why it is here | Contrast |
|---|---|---|---|
| on-error | `#FFFFFF` | Label on an error filled control | 6.46:1 on `#BA1A1A` |
| error-container | `#FFDAD6` | M3 error container, for a field error | — |
| on-error-container | `#410002` | Text on that container | 13.26:1 |
| error on error-container | `#BA1A1A` on `#FFDAD6` | Error text sitting on the container | 5.00:1 |

Secondary and tertiary *base* hues (the 40-tone colours M3 uses for some labels) were not in the reference. Tonal buttons, chips, and the navigation indicator use the containers above, with `#1C1B20` as the on-colour. Active navigation labels use `on-secondary-container`, not a separate secondary hue.

### State layers

M3 draws hover, focus, press, and drag as an overlay of the content colour: 8%, 10%, 10%, and 16%. The label stays above the overlay. Checked blends:

| Control | State | Text contrast after the overlay |
|---|---|---|
| Filled button, white on `#5B4FC4` | press 10% | 6.94:1 |
| Tonal chip, `#1C1B20` on `#FFDDB8` | press 10% | 10.96:1 |
| Hero, `#1C1B20` on `#E4DFFF` | press 10% | 10.92:1 |
| Text button, `#5B4FC4` on white | drag 16% | 4.95:1 |

The same overlays change the fill by only about 1.11:1 to 1.26:1 against the resting colour. That is not a visible keyboard focus by itself. Keyboard focus adds a 3 px `#5B4FC4` ring outside the control (6.25:1 on white, 5.95:1 on background). The ring is the focus cue. The state layer is the hover and press cue. `scroll-margin` keeps the focused control clear of the app bar and the bottom button.

### Dark scheme

Light primary `#5B4FC4` on dark background `#141218` is 2.98:1 and is not used for text or icons in dark. Dark primary is the light scheme’s inverse-primary.

| Role | Hex | Contrast |
|---|---|---|
| background, surface | `#141218` | on-surface 14.44:1. on-surface-variant 10.91:1 |
| surface-container-low | `#1C1B20` | on-surface 13.29:1. on-surface-variant 10.04:1 |
| surface-container | `#211F26` | on-surface 12.66:1. on-surface-variant 9.56:1 |
| surface-container-high | `#2B2930` | on-surface 11.15:1. on-surface-variant 8.42:1 |
| surface-container-highest | `#36343B` | on-surface 9.53:1. on-surface-variant 7.20:1 |
| on-surface | `#E6E1E9` | See above |
| on-surface-variant | `#CAC4D0` | See above |
| primary | `#C8BFFF` | on-primary 10.07:1. On background 10.94:1 |
| on-primary | `#1C1B20` | 10.07:1 on `#C8BFFF` |
| primary-container | `#3B2F80` | on-primary-container 8.56:1 |
| on-primary-container | `#E4DFFF` | 8.56:1 |
| secondary-container | `#4A3620` | on-secondary-container 8.85:1 |
| on-secondary-container | `#FFDDB8` | 8.85:1 |
| tertiary-container | `#4A283C` | on-tertiary-container 9.81:1 |
| on-tertiary-container | `#FFD8EC` | 9.81:1 |
| outline | `#948F99` | 5.89:1 on background, 4.55:1 on surface-container-high, 3.89:1 on surface-container-highest. Meets 3:1 |
| outline-variant | `#49454F` | 1.99:1 on background. Decorative only |
| error | `#FFB4AB` | 10.95:1 on background, 8.46:1 on surface-container-high |
| on-error | `#690005` | 7.72:1 on `#FFB4AB` |
| inverse-surface | `#E6E1E9` | inverse-on-surface 10.15:1 |
| inverse-on-surface | `#313036` | 10.15:1 |
| inverse-primary | `#5B4FC4` | 4.85:1 on inverse-surface |

### High-contrast scheme

A separate setting, for when grey or purple is not enough. Text does not use `on-surface-variant`.

| Role | Hex | Contrast |
|---|---|---|
| background, surface | `#FFFFFF` | on-surface 21:1 |
| on-surface, on-surface-variant, on-primary-container | `#000000` | 21:1 on white, 16.30:1 on `#E4DFFF`, 16.29:1 on `#FFDDB8` and `#FFD8EC` |
| primary, outline | `#000000` | Filled button is black |
| on-primary | `#FFFFFF` | 21:1 on the black button |
| primary-container, secondary-container, tertiary-container | unchanged pastels | Text on them is `#000000` |
| error | `#000000` | The word Error and an icon carry the meaning |
| focus | 3 px `#000000` plus 3 px `#FFE14A` outside it | Yellow on black is 16.12:1. Yellow on white is 1.30:1, so yellow is never text |

## Type

Latin and digits use Roboto. Sinhala uses Noto Sans Sinhala. Tamil uses Noto Sans Tamil. Formulae and units stay Roboto with `lang="en"` in every language. Weights are the real font weights. `font-synthesis: none`.

| M3 role | Size / line | Weight | Use |
|---|---|---|---|
| headline-medium | 28 / 36 | 400 | Screen title, such as Home |
| title-large | 22 / 28 | 400 | Section title |
| title-medium | 16 / 24 | 500 | Card title, app-bar step |
| body-large | 16 / 24 | 400 | The lesson sentence, questions, button labels when the string is long |
| body-medium | 14 / 20 | 400 | Supporting English only |
| label-large | 14 / 20 | 500 | Filled, tonal, and text buttons. Chips |
| label-medium | 12 / 16 | 500 | English meta only: a weekday letter, a percent next to a fraction |

Sinhala and Tamil multiply size by 1.125 and raise line-height: body 1.75 for Sinhala and 1.70 for Tamil, titles 1.45 and 1.40. Nothing in those scripts goes below 16 px. Label-medium is not used for them. Letter-spacing stays 0. No uppercase transform, no ellipsis on a lesson or a factor name, no `overflow: hidden` on text. The 200% text-size setting multiplies the script’s own size. The [Sinhala factor picker](wireframes/05-factor-picker-sinhala.svg) is the wrap check.

## Shape, elevation, targets

| Token | Value | Use |
|---|---|---|
| corner extra-small | 4 px | Linear progress ends |
| corner small | 8 px | Assist chips |
| corner medium | 12 px | Outlined cards |
| corner large | 16 px | Hero card |
| corner full | half the height | Filled and tonal buttons, navigation indicator, day pill |

Elevation is tonal: a higher surface-container, not a blurred shadow. The navigation bar may use M3 elevation level 2 (a small shadow, no filter). Illustrations use no filters.

Targets are at least 48 × 48 px, which covers the 44 px project floor and the M3 48 dp touch target. Filled buttons are 48 px tall and full width in a lesson, so the visible control is the hit target. Gaps between targets are at least 8 px. The filled button is the last item in the column. It scrolls with the content at 200% text.

## Components

- **Top app bar.** 64 px. Home: menu, “STEMLink” in primary, search, notifications, overflow. Each icon is a 48 px button. Icons are Material Symbols Rounded, drawn here as simple inline paths of that style. A lesson bar replaces that row with back, the step fraction, and the language chip, plus a 4 px linear progress track in `surface-container-high` and an indicator in `primary`. The fraction is text, not only the bar.
- **Navigation bar.** Phone only, 80 px, `surface-container`. Active item: a full pill in `secondary-container`, label `on-secondary-container`. Inactive label: `on-surface-variant`. Destinations: Home, Practicals, Read, You. Hidden during a lesson so the filled button stays the one primary action.
- **Navigation rail.** From 840 px wide, 80 px, same active pill. The bar is not shown. See the [wide home](wireframes/23-home-desktop.svg).
- **Buttons.** Filled: primary / on-primary. Tonal: secondary-container / on-secondary-container. Outlined: 1 px `outline` (not outline-variant) and an on-surface label. Text: primary label. One filled button on a lesson screen.
- **Cards.** Outlined, 1 px `outline`, radius 12. Hero uses primary-container, radius 16, no price and no enroll action.
- **Assist chips.** Outlined or filled with secondary-container. “Coming soon” is a chip, not a button that starts a practical.
- **Linear progress.** 4 px, with a fraction or a percent in text. On Home the percent is steps completed, and the card also says “4 of 7 steps · not a mark”.
- **Snackbar.** inverse-surface, inverse-on-surface, action in inverse-primary. One line. Used for “Saved on this phone”. It is not a second primary button.

## Home

Mapped from the LearnLoop arrangement. Nothing is for sale.

| LearnLoop block | STEMLink |
|---|---|
| Hero, primary-container, Start, illustration on the right | Continue the practical in progress. Copy: Rate of reaction, the step fraction, filled Start |
| Your progress, outlined cards, linear progress, percent | One card per practical. Percent is steps done |
| Horizontal upcoming cards, chips, one action | Metal reactivity can be opened. Gas preparation is Coming soon |
| Recommended reading | Short reads: safety (`TBD_TEACHER_SAFETY`) and the definition (`TBD_TEACHER_DEFINITION`) |
| Week strip, today as a primary pill | Same pattern. It does not store an account |

Phone wireframe: [22-home-mobile.svg](wireframes/22-home-mobile.svg). Wide wireframe, rail plus a right column (week, up next): [23-home-desktop.svg](wireframes/23-home-desktop.svg).

## Icons and fonts

This stage is online-only. Offline packaging is not a gate for the lesson. When the app is later made installable, ship these subsets instead of a font CDN:

- Roboto 400 and 500, Latin.
- Noto Sans Sinhala 400 and 500.
- Noto Sans Tamil 400 and 500.
- Material Symbols Rounded, only the names the UI uses: menu, search, notifications, more_vert, arrow_back, home, science, menu_book, play_arrow, check, close. Wireframes use inline SVG of that rounded style so this docs change does not add a font file.

## Motion and two interactions

State-layer transitions are about 120 ms. Screen changes fade in 200 ms. No bounce. `prefers-reduced-motion: reduce`, and the in-app Reduce motion setting, both win: durations become 0, the ripple does not expand, and the state layer appears at once. If either asks for less motion, motion is reduced.

**Drag to dispense.** A reagent is a chip. Dragging it onto the vessel adds it. The same chip is a button: tap, or focus and press Enter or Space. The vessel is also a button while a chip is focused (“Add to vessel”). Arrow keys move between reagents. There is no drag-only step.

**Instant feedback.** The lesson stays one task per screen. The result of Check answer appears on that screen: a check and the word Correct, or a return arrow and Try again, once `TBD_TEACHER_ITEMS` names the accepted answer. Until then the snackbar says Saved. It does not say Correct.

**Hydration colour change.** [copper-sulfate-hydration.svg](illustrations/copper-sulfate-hydration.svg) is a state machine on `data-state`: `dehydrated`, `adding-water`, `hydrating`, `hydrated`. Four stacked rects change fill, in order, `#F5F5F5`, `#DDF2F1`, `#9FDEDB`, `#4CC9C4`, `#0ABAB5`, with 80 ms delays. Three crystal polygons grow with scale and opacity. Under 40 elements, no filters. Reduced motion cuts the transitions and leaves the final fill of the current state. The formula and the water count are not drawn. They stay `TBD_TEACHER`. These teal stops are not the rate-of-reaction end point. That colour is still `TBD_TEACHER_COLOURS`.

## Colour-independent cues

A state, a selected row, a graph series, and a faster or slower result each have a shape and words. Colour repeats that meaning. Graph series keep a dash pattern, a marker, and a label. Series colours are categorical, not the brand purple alone: `#5B4FC4` solid and circle (6.25:1 on white), `#9A3412` dashed and square (7.31:1), `#3F6212` dotted and triangle (7.08:1), `#5B21B6` dash-dot and diamond (8.98:1). “Faster” and “slower” are written only after `TBD_TEACHER_GRAPH` says which direction that is.

## Deviations from Material 3

| M3 guideline | What STEMLink does | Why |
|---|---|---|
| Filled button height 40 dp, with a 48 dp target around a smaller visual | The visible button is 48 px tall | The project floor is 44 px, and a 40 px visual with an invisible pad is easy to miss on a 360 px phone |
| Keyboard focus is a 10% state layer | A 3 px primary ring outside the control, plus the state layer for hover and press | The 10% layer changes the fill by about 1.1:1, which is not a reliable focus cue |
| Outlined controls use outline-variant | Outlined cards, chips, and buttons use `outline` `#787680` | outline-variant on white is 1.70:1 and fails the 3:1 UI-edge rule |
| Label-medium is 12 sp and body-medium is 14 sp for general text | Lesson text is body-large 16. Sinhala and Tamil stay at 16 px or larger. 12 px is English meta only | Vowel signs and conjuncts need the size and the line-height. 12 px is also a poor size for a question |
| Roboto for all text | Roboto for Latin. Noto Sans Sinhala and Noto Sans Tamil for those scripts | Roboto does not cover the pilot languages |
| Navigation bar stays on screen | The bar and the rail are hidden during a lesson | A lesson has one filled action. A second navigation row competes with it |
| Active navigation label uses the secondary role | The label uses on-secondary-container `#1C1B20` | The reference did not include a secondary hue. `#1C1B20` is 13.27:1 on the peach indicator and 14.70:1 on the bar |
| Ripple expands from the pointer | Reduced motion shows the state layer instantly and does not expand a ripple | `prefers-reduced-motion` |
| Button container and label may be 3:1 | Labels on buttons meet 4.5:1 | Label-large is 14 px, which is normal text under WCAG 1.4.3, not large text |
| Every target is 48 dp | The week strip in the 360 px wireframe draws 40 px day pills | Seven 48 px pills plus gaps do not fit in 328 px. The build scrolls that strip and keeps a 48 px hit area |

## Illustrations

Original SVGs in [illustrations/](illustrations/). Flat line art: lavender `#E4DFFF` backdrop, primary `#5B4FC4` and near-black `#1C1B20` strokes, white shapes, peach `#FFDDB8` and pink `#FFD8EC` accents. No filters. Equipment files are `aria-hidden`. None of them contain a person.

People and anatomical models are not used. `student-glassware.svg` is removed. This stage is 2D only. Each vessel is layered so a simulation can change the liquid level, bubbles, crystals, and gas without redrawing the glass. The ids are in [lab-assets.md](lab-assets.md).

| File | Subject |
|---|---|
| `beaker.svg` | Empty beaker. id `beaker` |
| `conical-flask.svg` | Empty conical flask. id `conical-flask` |
| `test-tube.svg` | Empty test tube. id `test-tube` |
| `stirring-rod.svg` | Glass rod. id `stirring-rod` |
| `dropper.svg` | Dropper and one drop. id `dropper` |
| `watch-glass.svg` | Empty watch glass. id `watch-glass` |
| `spatula.svg` | Spatula. id `spatula` |
| `timer.svg` | Timer with no measured time. id `timer` |
| `copper-sulfate-crystals.svg` | Crystal cluster. id `copper-sulfate-crystals` |
| `water.svg` | Water beaker and a drop. id `water` |
| `rate-conical-flask.svg` | Scene: flask and timer. Not a LabAsset id |
| `metal-strips.svg` | Scene: three beakers and strips |
| `gas-jar.svg` | Scene: gas jar and trough |
| `copper-sulfate-hydration.svg` | Hydration state machine. Equipment only |
