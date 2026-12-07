# Design foundations

**Status:** Design proposal for review. Not student-facing content and not application code.
**Owner:** PIXEL. Covers roadmap task T06 (design tokens and Sinhala/Tamil type) in [the MVP architecture](../architecture/mvp-architecture-and-roadmap.md).
**Date:** 7 December 2026.
**Target:** WCAG 2.2 AA, English first, Sinhala and Tamil from the layout up, low-end Android at 360 CSS pixels.

These tokens are the source of truth for later CSS. Chemistry colours, concentrations, times, and safety sentences are not tokens. They stay `TBD_TEACHER` until a chemistry teacher signs them off.

Figures: [colour swatches](wireframes/00-colour-tokens.svg), [focus ring and tap targets](wireframes/00-targets-and-focus.svg).

## How to use this

- One filled button per screen, in `primary`. Everything else is an outline, a row, or text.
- Text meets 4.5:1 even when it is large. Non-text controls, focus, icons that carry meaning, and graph strokes meet 3:1.
- Do not create a colour by adding opacity to a token. Disabled and secondary text use their own tokens.
- UI blue is reserved for chrome (the filled action, selection, progress). It is not a chemical colour. Solution and solid colours come only from `TBD_TEACHER_COLOURS`, each with a written name beside the swatch.
- The app shell owns the settings screen. These rules are what that screen must apply: text size, contrast, reduced motion, sound.

Contrast ratios below use the WCAG 2.x relative luminance formula. Pairs that fail are listed on purpose so they are not used.

## Colour

### Default theme

Classroom default is a light theme. Page `#F4F1EA` is warm paper, so a white card and a later “white solid” on the bench are not the same fill.

| Token | CSS variable | Hex | Use | Contrast |
|---|---|---|---|---|
| bg | `--color-bg` | `#F4F1EA` | Page | Ink on this: 14.50:1 |
| surface | `--color-surface` | `#FFFFFF` | Cards, inputs, plot | Ink 16.35:1 |
| surface-sunken | `--color-surface-sunken` | `#E7E2D8` | Locked chips, bench, inactive button | Ink 12.67:1. Secondary ink 7.40:1 |
| ink | `--color-ink` | `#142033` | Body and titles | 14.50:1 on bg, 16.35:1 on surface, 14.99:1 on warning-bg, 14.21:1 on selected |
| ink-secondary | `--color-ink-secondary` | `#3A4658` | Supporting sentences | 8.47:1 on bg, 9.56:1 on surface |
| ink-muted | `--color-ink-muted` | `#5C6778` | Captions only, never a question or a button label | 5.08:1 on bg, 5.73:1 on surface |
| primary | `--color-primary` | `#0C447C` | The one filled action, progress, selected border | White label 9.84:1. Border on selected-bg 8.55:1 |
| primary-pressed | `--color-primary-pressed` | `#08325C` | Pressed filled action | White label 12.95:1 |
| on-primary | `--color-on-primary` | `#FFFFFF` | Label on primary | 9.84:1 |
| selected | `--color-selected` | `#E7F0FA` | Chosen row background | Ink 14.21:1 |
| focus | `--color-focus` | `#8A3B00` | Focus ring only | 6.88:1 on bg, 7.76:1 on surface |
| border | `--color-border` | `#5E6A7A` | Input and card edges that define a control | 5.50:1 on surface, 4.88:1 on bg |
| border-decorative | `--color-border-decorative` | `#C8C2B6` | Dividers that carry no meaning | 1.77:1 on surface. Not a control edge |
| warning-bg | `--color-warning-bg` | `#FFF4DE` | Safety card, unsigned content slots | — |
| warning-ink | `--color-warning-ink` | `#6A3B00` | Text on warning-bg | 8.60:1 |
| success-ink | `--color-success-ink` | `#0E5C38` | “Done” or “Added”, always with a check | 8.06:1 on surface, 7.14:1 on bg |
| danger-ink | `--color-danger-ink` | `#8E1B1B` | “Try again”, always with an icon and those words | 9.04:1 on surface, 8.01:1 on bg |

Graph series, on `#FFFFFF`. Each series also has a dash pattern, a marker, and a written label. Colour is the extra cue. Stroke is 3 CSS pixels so the contrast is a real line, not a hairline.

| Series | Hex | On white | Pattern | Marker |
|---|---|---|---|---|
| 1 | `#0C447C` | 9.84:1 | Solid, diagonal hatch | Circle |
| 2 | `#9A3412` | 7.31:1 | Dashed 8 5, horizontal hatch | Square |
| 3 | `#3F6212` | 7.08:1 | Dotted 2 6, cross hatch | Triangle |
| 4 | `#5B21B6` | 8.98:1 | Dash-dot 10 4 2 4 | Diamond |

Four series is the maximum the patterns cover. A fifth condition still gets a number and a direct label. The label is mandatory on every series even when there are only two.

### Pairs that fail

Do not put these together:

| Pair | Ratio | Why it matters |
|---|---|---|
| `#8A3B00` on `#0C447C` | 1.27:1 | The focus colour disappears on the filled button. The ring sits outside the button, on the page, with a 2 px gap in the page colour. |
| `#FFE14A` on `#FFFFFF` | 1.30:1 | High-contrast yellow is an outer ring against black, never text or an icon on white. |
| `#C8C2B6` on `#FFFFFF` | 1.77:1 | Decorative only. An input, a card that is a button, or a graph axis uses `border` or `ink`. |

### Focus ring

Default theme, on every keyboard focus (`:focus-visible`):

1. 2 px gap in the colour behind the control (`bg` on the page, `surface` on a card).
2. 3 px solid `focus` (`#8A3B00`).

The ring is outside the control. On the filled button the ring is on the page (6.88:1), not on the blue. Focused controls must not sit under the header or the bottom button: `scroll-margin-top: 80px` and `scroll-margin-bottom: 96px` (WCAG 2.4.11 Focus Not Obscured).

### High-contrast theme

Turned on from settings. It removes colour as a carrier of meaning. Shape, pattern, and words stay.

| Token | Hex | Notes |
|---|---|---|
| bg, surface, sunken, selected, warning-bg | `#FFFFFF` | Separation is a 2 px `#000000` border, not a grey fill |
| ink, secondary, muted, success-ink, danger-ink, warning-ink, series 1–4 | `#000000` | 21:1 on white |
| primary, primary-pressed | `#000000` | White label, 21:1 |
| focus | `#000000` inner 3 px, `#FFE14A` outer 3 px | Yellow on black is 16.12:1. Yellow on white is not used |

Selected rows: 3 px black border plus the word “Selected”. Graph series: black strokes, the same dash patterns and markers, direct labels. Status icons stay, drawn in black, with their words.

### Inactive filled action

If the student cannot continue yet, the button stays in the tab order with `aria-disabled="true"`. Its accessible name includes the reason (“Start, choose a form first”). Fill is `surface-sunken`, label is `ink-secondary` (7.40:1 on sunken). Do not fade it with opacity.

Placeholder text inside a field is never the only label. It uses `ink-muted` (at least 5.08:1) and a visible label sits above the field.

## Colour-independent cues

WCAG 1.4.1. Reaction state, a selected row, a locked control, a faster or slower result, and a graph series are never colour alone. Every cue has a shape and words. Colour repeats the same meaning.

| Meaning | Shape | Words | Colour, extra |
|---|---|---|---|
| Not started | Hollow circle | Not started | Ink |
| In progress | Half-filled circle | In progress | Primary |
| Done | Check in a filled circle | Done | Success ink |
| Selected | Dot inside a ring | Selected | Primary border, selected fill |
| Not selected | Hollow ring | The group’s label | Border |
| Fixed control | Padlock | Fixed | Secondary ink on sunken |
| Running | Play triangle in a ring | Running | Primary |
| End point | Square | End point | Ink |
| Added to the bench | Check | Added | Success ink |
| Not added | Hollow square | Add | Ink |
| Faster | Arrow up | Faster | Not green alone |
| Slower | Arrow down | Slower | Not red alone |
| Correct | Check | Correct | Success ink |
| Not the accepted answer | Return arrow | Try again | Danger ink |
| Safety | Triangle with an exclamation | Before you start | Warning ink on warning-bg |
| Simulation | “i” in a ring, if an icon is used | This is a simulation, not a real laboratory. | Ink |
| Graph series | Dash pattern, marker, hatch, label on the series | The condition name | Series colour |

“Faster” and “slower” are only written when the signed-off graph says which direction means faster (`TBD_TEACHER_GRAPH`). The UI does not assume that a shorter time, or a steeper line, is the result.

Correct and Try again are specified so the chrome exists later. They are not shown against a guessed answer. See the [rate-of-reaction flow](rate-of-reaction-flow.md).

## Type

Families, self-hosted, as in the architecture. This document does not add font files.

| Script | Stack | Weights |
|---|---|---|
| English (`en`) | Noto Sans, sans-serif | 400 body, 600 headings and buttons |
| Sinhala (`si`) | Noto Sans Sinhala, Noto Sans, sans-serif | 400 and 600 |
| Tamil (`ta`) | Noto Sans Tamil, Noto Sans, sans-serif | 400 and 600 |
| Formulae and units | Noto Sans, sans-serif, `lang="en"` | 400 |

`font-synthesis: none`. Do not fake a bold: it smears Sinhala conjuncts and Tamil vowel signs. If a subset cannot ship 600, use 700, not a synthesised 600.

### Scale

Root is 16 px at the 100% text-size setting. Sinhala and Tamil multiply the scale by `--script: 1.125` before that setting is applied. The text-size control (100%, 125%, 150%, 200%) sets `font-size` on `html` and multiplies the script’s own size. Sinhala at 200% is 200% of the Sinhala size, not 200% and then another bump.

| Token | rem before script bump | English at 100% | Sinhala and Tamil at 100% | Weight | Line-height en | si | ta |
|---|---|---|---|---|---|---|---|
| display | 1.75 | 28 px | 31.5 px | 600 | 1.30 | 1.45 | 1.40 |
| title | 1.375 | 22 px | 24.75 px | 600 | 1.35 | 1.50 | 1.45 |
| body | 1.125 | 18 px | 20.25 px | 400 | 1.50 | 1.75 | 1.70 |
| label | 1 | 16 px | 18 px | 600 | 1.40 | 1.60 | 1.55 |
| caption | 0.875 en, 1 si/ta | 14 px | 18 px | 400 | 1.40 | 1.55 | 1.50 |

Body is 18 px in English because the lesson is one sentence at a time on a cheap phone, and because 18 px still needs 4.5:1 (it is below the WCAG large-text threshold). Caption is the floor: 14 px English, 18 px Sinhala and Tamil. Captions are meta (“Saved on this phone”), never the task, the question, or the button.

Buttons use the label token. A long Sinhala or Tamil label wraps to two lines. The button grows; it does not shrink the type.

### Script rules

- Set `lang` on the document and on any formula inside a Sinhala or Tamil sentence. HCl, Na2S2O3, H2O2, MnO2, CaCO3, °C, s, cm3, and g stay in Latin in all three languages, as in the spec.
- Western digits for measurements in all three languages.
- Line-height never below 1.5 for body. Sinhala and Tamil use the higher values in the table so vowel signs above and below the line do not collide.
- Letter-spacing is 0 for Sinhala and Tamil. Do not set `text-transform`, small-caps, or justification. Those scripts have no case, and letter-spacing breaks combining marks.
- No auto hyphenation. Words wrap only at spaces. `overflow-wrap: break-word` is a last resort for a single token that cannot fit, not the normal path.
- No `text-overflow: ellipsis` on a lesson, a factor name, a question, a safety sentence, or a button. The card grows taller.
- No `overflow: hidden` on a text container. Fixed heights are not used for text. Tap targets use `min-height`, and the content may be taller.
- WCAG 1.4.12: if a student or a browser sets line-height to 1.5, letter-spacing to 0.12 em, word-spacing to 0.16 em, and paragraph spacing to 2 em, nothing is clipped. We do not apply that letter-spacing ourselves to Sinhala or Tamil. We only refuse to clip when it is applied.

The Sinhala factor picker ([wireframe](wireframes/05-factor-picker-sinhala.svg)) is the wrapping check. The longest guide strings, “පෘෂ්ඨිය වර්ග ඵලය / භෞතික ස්වභාවය” and “සාන්ද්‍රණය / පීඩනය”, wrap inside the card at 360 px. Header and status words on that screen stay in English where a translation does not exist yet (`TBD_LANGUAGE`).

## Spacing

Base unit 4 px.

| Token | px | rem |
|---|---|---|
| space-1 | 4 | 0.25 |
| space-2 | 8 | 0.5 |
| space-3 | 12 | 0.75 |
| space-4 | 16 | 1 |
| space-5 | 24 | 1.5 |
| space-6 | 32 | 2 |
| space-7 | 48 | 3 |
| space-8 | 64 | 4 |

At 360 px the page padding is 16 px, so the column is 328 px. Choice cards are full width with 12 px between them. The gap between the task and the filled button is at least 24 px. Corner radius is 12 px on controls and 16 px on cards. Radius does not change the hit area.

## Tap targets

The project minimum is 44 × 44 CSS pixels (the spec’s touch target, stricter than WCAG 2.5.8’s 24 px). Targets never shrink below that when type grows. Gaps between adjacent targets are at least 8 px.

| Control | Minimum | Notes |
|---|---|---|
| Filled action | 56 px tall, full column width | One per screen. Grows if the label wraps |
| Choice card, factor, language, step | Full width, 72 px tall, taller when the label wraps | The whole card is the button |
| Header control (Back, progress, Language) | 44 × 44, drawn wider when the label needs it | The glyph can be 24 px inside the 44 px hit area |
| Locked row | Not a button | Still at least 48 px so the lock and the words are easy to read |
| Text link in a paragraph | Not used for a task | “Before you start” is its own row, at least 44 px |

Dragging a piece of apparatus onto the bench is optional. Every piece is also a button in a list (WCAG 2.5.7 Dragging Movements). There is no drag-only step.

The filled button is the last item in the column, not a sticky bar. When the screen is short it rests at the bottom (`margin-top: auto` in a column that is at least `100dvh`). When type is at 200%, or the script is Sinhala, the page scrolls and the button follows the content, so it cannot cover the question. A sticky bar would fail Focus Not Obscured on a 360 px screen at 200% text.

## Motion

| Token | Duration | Use |
|---|---|---|
| instant | 0 ms | Reduced motion |
| fast | 120 ms | Press, opacity only |
| screen | 200 ms | Fade between screens |
| reveal | 240 ms | Show a signed-off definition after the student has tried |

Easing is `cubic-bezier(0.2, 0, 0, 1)`. No bounce and no elastic. Screens fade. They do not slide.

### prefers-reduced-motion and the in-app setting

Both exist. If either one asks for less motion, motion is reduced. The in-app setting cannot override the operating system toward more motion. Some school phones do not expose the system setting, so the in-app control has to be able to reduce motion on its own. The architecture already lists reduced motion as a setting.

Reduced motion means:

- Durations for transforms and decorative animation are 0. Screen changes are instant. No fade is required.
- The graph appears complete. Bars and lines do not grow.
- A reaction is a sequence of named stills (“No change”, then the end-point words from `TBD_TEACHER_ENDPOINT`). No particles, no bubbling animation.
- The “Running” indicator does not pulse. The play triangle and the word Running stay.
- The timer text still updates once a second. That is the measurement, not decoration. The background does not flash.
- Sheets and drawers are not used. Language and the step list are full screens.

When motion is allowed:

- Particles, if any, stay inside the vessel, cycle no faster than 1.2 s, are `aria-hidden`, and never replace the text state.
- A running pulse, if used, cycles at 1 s or slower.
- Nothing flashes more than three times in one second (WCAG 2.3.1).

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

The same declarations apply under `[data-motion="reduce"]` when the in-app setting is on. The timer is not an animation. It is a text update.

Sound is off by default. No information is sound-only. A correct answer, once scoring is signed off, is a check and the word Correct.

There is no time limit on reading (WCAG 2.2.1). The reaction timer measures the experiment. It is not a session timeout.

## Viewport

Design width is 360 CSS pixels, the logical width of the low-end Android phones in the architecture (often 720 physical pixels at a device pixel ratio of 2). Layout is one column. It also reflows at 320 CSS pixels (WCAG 1.4.10) without a horizontal scrollbar.

At 200% text size on a 360 px width:

- Titles wrap.
- Cards and the filled button grow in height.
- The observation table is stacked cards (one card per condition, each cell labelled), not a grid that scrolls sideways.
- The graph keeps a one-sentence summary and the same data as a list. The picture can shrink. The list must not.

Header order on a lesson screen, left to right: Back (44 px or wider), the step fraction (a button, 44 px or wider), Language (the name of the current language, wide enough for “English”, “සිංහල”, and “தமிழ்”). Those three fit in 360 px with 8 px gaps. Details are in the [rate-of-reaction flow](rate-of-reaction-flow.md).
