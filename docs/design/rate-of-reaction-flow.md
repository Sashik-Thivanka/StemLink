# Rate of reaction — student flow

**Status:** Design proposal for review. Not released content. No chemistry value in this flow is final.
**Owner:** PIXEL. Drawn from [spec-rate-of-reaction.md](../requirements/spec-rate-of-reaction.md) (v0.1, pending teacher review) and from [design foundations](design-foundations.md).
**Date:** 8 December 2026. Visual language is Material 3, from the LearnLoop reference.

The practical is a lesson, one task per screen, on a 360 px-wide phone. Big targets, a visible step count, and one filled button. Feedback appears on that same screen. OLabs is a content benchmark only. None of its layout, copy, or assets are used.

Wireframes are SVG files at 360 CSS pixels wide in [wireframes/](wireframes/), restyled to the Material 3 roles. Dashed peach boxes are unsigned slots. The words inside them are for reviewers. Students will see the signed-off sentence, not the token name. The filled button is drawn at the bottom of that viewport. In the product it is the last item in the column and scrolls with the content, so it does not cover the task at 200% text. See foundations.

## Lesson shape

```mermaid
flowchart TD
  open[Open] --> defn[Definition]
  defn --> examples[Fast and slow examples]
  examples --> hub[Factor hub]
  hub --> safety[Safety card]
  safety --> aim[Aim and controls]
  aim --> setup[Set up]
  setup --> variable[Set the one variable]
  variable --> run[Run and observe]
  run --> record[Record a row]
  record -->|another condition| variable
  record -->|all conditions recorded| graph[Graph and data list]
  graph --> conclusion[Conclusion]
  conclusion --> check[Self-check]
  check -->|next question| check
  check --> done[Factor complete]
  done --> hub
```

The four factors open in any order. Finishing one is not required before opening another (ROR-2). Safety is shown before the first run of any factor (ROR-7). After the student has read it once, later factors skip that screen and the hub still has “Before you start” so it can be read again.

Guided mode is this path. Free play is not a second, denser screen. Inside a factor, the step fraction in the header opens a step list. Steps already reached are buttons. Later steps say “Not yet” and are not buttons. Locked controls stay locked in both modes (ROR-3).

## Chrome on every lesson screen

Material 3 small top app bar, 64 px. The home navigation bar is hidden so the filled button stays the only primary action.

1. **Back.** A 48 px icon button. On the open screen, Back returns to Home (the app shell owns that list). On later screens, Back returns to the previous step and does not discard the table.
2. **Step fraction**, for example “4 of 7”. It is a button. The accessible name is “Step 4 of 7, open steps”. A 4 px linear progress track under the bar repeats the fraction and is not the only cue.
3. **Language**, an outlined chip labelled with the current language’s own name: English, සිංහල, or தமிழ். Opens the language screen. The table, the graph, and written answers stay (spec: language can change mid-activity).

The hub shows “0 of 4” as text, not a button. There is no filled button on the hub, the language screen, or the step list. The rows are the actions.

Progress inside one factor is seven stages, so the bar does not jump backward when a condition is repeated:

| Stage | Screens |
|---|---|
| 1 of 7 | Safety, first visit only |
| 2 of 7 | Aim and controls |
| 3 of 7 | Set up |
| 4 of 7 | Choose the variable, run, record. Repeats until every approved condition has a row. A second line says “Condition 1”, and the count is `TBD_TEACHER_GRAPH` |
| 5 of 7 | Graph |
| 6 of 7 | Conclusion |
| 7 of 7 | Self-check, then the complete screen |

Intro progress is separate: 1 of 3, 2 of 3, 3 of 3.

Keyboard order is Back, step fraction, Language, the task from top to bottom, then the filled button. Screen-reader live regions announce Running, the timer, the end point, and (once scoring exists) Correct or Try again. The timer and the reaction state have text, not only a picture.

“Saved on this phone” means the practical’s progress is on the device. There is no account. This stage does not have to run offline.

## Screen index

| Screen | One task | Filled button | Wireframe |
|---|---|---|---|
| Open | Read what this practical is | Continue | [01-open.svg](wireframes/01-open.svg) |
| Definition | Say what rate of reaction means | Continue | [02-definition.svg](wireframes/02-definition.svg) |
| Examples | Name a fast and a slow reaction | Continue | [03-examples.svg](wireframes/03-examples.svg) |
| Factor hub | Pick a factor, any order | None. Each card is the action | [04-factor-picker.svg](wireframes/04-factor-picker.svg) |
| Hub, Sinhala | Same hub, guide names wrapping | None | [05-factor-picker-sinhala.svg](wireframes/05-factor-picker-sinhala.svg) |
| Safety | Read the cautions | I have read this | [06-safety.svg](wireframes/06-safety.svg) |
| Aim | Read the aim and what stays fixed | Set up the apparatus | [07-aim-controls.svg](wireframes/07-aim-controls.svg) |
| Set up | Drag or tap each piece into the vessel | Continue | [08-setup.svg](wireframes/08-setup.svg) |
| Home, phone | Continue the practical, or open another | Start, on the hero | [22-home-mobile.svg](wireframes/22-home-mobile.svg) |
| Home, wide | Same home with a navigation rail | Start, on the hero | [23-home-desktop.svg](wireframes/23-home-desktop.svg) |
| Variable, surface area | Choose the form | Start, after a choice | [09-variable-surface-area.svg](wireframes/09-variable-surface-area.svg) |
| Variable, temperature | Choose an approved temperature | Start, after a choice | [10-variable-temperature.svg](wireframes/10-variable-temperature.svg) |
| Variable, concentration | Choose an approved concentration | Start, after a choice | [11-variable-concentration.svg](wireframes/11-variable-concentration.svg) |
| Variable, catalyst | With or without a catalyst | Start, after a choice | [12-variable-catalyst.svg](wireframes/12-variable-catalyst.svg) |
| Run | Watch one condition | Record result, at the end point | [13-run-observe.svg](wireframes/13-run-observe.svg) |
| Table | See the row that was stored | Repeat with the next condition | [14-record-table.svg](wireframes/14-record-table.svg) |
| Graph, bars | Read time against condition | Conclusion | [15-graph-bars.svg](wireframes/15-graph-bars.svg) |
| Graph, lines | Read a measurement against time | Conclusion | [16-graph-lines.svg](wireframes/16-graph-lines.svg) |
| Conclusion | Say how the factor changed the rate | Self-check | [17-conclusion.svg](wireframes/17-conclusion.svg) |
| Self-check | Answer one question | Check answer | [18-self-check.svg](wireframes/18-self-check.svg) |
| Factor complete | See that the factor is saved | Back to factors | [19-factor-complete.svg](wireframes/19-factor-complete.svg) |
| Language | Switch language | None. The row applies and returns | [20-language.svg](wireframes/20-language.svg) |
| Steps | Jump to a step already reached | None. The current row is the obvious one | [21-step-list.svg](wireframes/21-step-list.svg) |

## 1. Open

![Open screen at 360 px. Grade 10, competency level 2.5, the simulation note, and Continue.](wireframes/01-open.svg)

The student sees Grade 10 Science, competency level 2.5, the title “Rate of reaction”, and “This is a simulation, not a real laboratory.” That is ROR-1. One short line says there are four factors and they can be done in any order. The learning-outcome list from the teachers’ guide is not dumped on this screen.

**Filled button:** Continue.
**Not on this screen:** a definition, examples, or any quantity.

## 2. Definition

![Definition screen. A sentence field, then an empty slot for TBD_TEACHER_DEFINITION.](wireframes/02-definition.svg)

One prompt: what is the rate of a reaction? The student writes a sentence. The approved wording (`TBD_TEACHER_DEFINITION`) is shown only after they have tried, as something to compare with, not as a mark. The definition is not invented here. Sinhala and Tamil wording is part of that same token.

**Filled button:** Continue.
**Token:** `TBD_TEACHER_DEFINITION`.

## 3. Fast and slow examples

![Examples screen. One field for a fast reaction, one for a slow reaction, and an empty TBD_TEACHER_EXAMPLES slot.](wireframes/03-examples.svg)

The student names one fast and one slow everyday reaction before any example list appears (`TBD_TEACHER_EXAMPLES` is offered after they have tried, as the spec says).

When the language is Tamil, this screen adds a third field, “A medium reaction”, if the language reviewer keeps the guide’s wording (மெதுவான, நடுத்தரமான மற்றும் விரைவான). English and Sinhala stay at two fields unless the teacher says otherwise. The English wireframe does not draw the third field, so a Tamil string is not invented.

**Filled button:** Continue.
**Token:** `TBD_TEACHER_EXAMPLES`.

## 4. Factor hub

![Factor hub. Four full-width cards: surface area, temperature, concentration, catalyst. Each says Not started. A quiet row reads Before you start.](wireframes/04-factor-picker.svg)

![The same hub in Sinhala, using the guide’s factor names, which wrap onto two lines at 360 px.](wireframes/05-factor-picker-sinhala.svg)

Cards use the guide names, including “Surface area / physical nature” and “Concentration / pressure”, so the long forms are the ones the layout has to survive. Status is a hollow circle plus “Not started”, then later a half circle plus “In progress”, or a check plus “Done”.

There is no filled button. Tapping a card opens that factor. “Before you start” is an outline row, not a second primary, and it opens the safety card.

The Sinhala wireframe uses the guide strings from the spec (ප්‍රතික්‍රියා වේගය, පෘෂ්ඨිය වර්ග ඵලය / භෞතික ස්වභාවය, උෂ්ණත්වය, සාන්ද්‍රණය / පීඩනය, උත්ප්‍රේරක). Status and header words that are not in the guide are marked `TBD_LANGUAGE` instead of being translated here.

**Tokens:** none for chemistry. Factor names are the guide’s draft strings, still to be confirmed by a language reviewer.

## 5. Safety

![Safety card. A warning triangle, the heading Before you start, an empty TBD_TEACHER_SAFETY slot, the simulation note, and I have read this.](wireframes/06-safety.svg)

Shown before the first run of any factor. The body is `TBD_TEACHER_SAFETY`. Competency level 2.5 has no cautions in the teachers’ guides, so this design writes none. The slot is where dilute acid, hydrogen peroxide, and any gas will be named if the teacher signs that wording, in each language.

The acknowledgement is the filled button, not a checkbox plus a button. There is no skip.

**Filled button:** I have read this. Proposed key `ror.safety.ack`. English draft, `TBD_LANGUAGE` for Sinhala and Tamil.
**Also on screen:** the simulation note.
**Token:** `TBD_TEACHER_SAFETY`.

## 6. Aim and fixed controls

![Aim screen for surface area. The aim is an empty TBD_TEACHER slot. Mass, acid, and temperature are locked rows with Fixed and a token instead of a number.](wireframes/07-aim-controls.svg)

The wireframe uses surface area as the example. Temperature, concentration, and catalyst use the same screen with the slots in the table below. The student reads the aim and sees the controls they must not change. Each control is a locked row: padlock, name, the word Fixed, and the token. Nothing on this screen is a stepper or a text field, so a value cannot be drifted (ROR-3).

**Filled button:** Set up the apparatus (`ror.setup`).

| Factor | Aim slot | Locked rows on this screen | The one thing they will change |
|---|---|---|---|
| Surface area | `TBD_TEACHER` | Mass `TBD_TEACHER_AMOUNTS`, acid `TBD_TEACHER_CONTROLS`, temperature `TBD_TEACHER_TEMPS` | Physical form, `TBD_TEACHER_PAIRINGS` |
| Temperature | `TBD_TEACHER` | Amounts `TBD_TEACHER_AMOUNTS`, the concentration that stays fixed `TBD_TEACHER_CONC` | Temperature, `TBD_TEACHER_TEMPS` |
| Concentration | `TBD_TEACHER` | Volume `TBD_TEACHER_AMOUNTS`, temperature `TBD_TEACHER_TEMPS` | Concentration of the named reagent, `TBD_TEACHER_CONC` |
| Catalyst | `TBD_TEACHER` | Reactant amount `TBD_TEACHER_AMOUNTS` | Catalyst present or absent, amount `TBD_TEACHER_CAT` |

Which reaction belongs to which factor is `TBD_TEACHER_PAIRINGS`. The spec’s proposals (calcium carbonate or iron with acid, thiosulfate with acid, hydrogen peroxide with manganese dioxide) are not drawn as chosen recipes.

## 7. Set up

![Setup screen. A vessel, an Acid chip over it, and three rows. Solid and Timer say Added. Acid says Tap or Enter.](wireframes/08-setup.svg)

The bench is a schematic we draw, not a copied figure. The vessel has no liquid colour, because `TBD_TEACHER_COLOURS` is unsigned. The student can drag the reagent chip onto the vessel. The same row is a button: tap it, or focus it and press Enter or Space. Arrow keys move between rows. The vessel is a button while a row is focused (“Add to vessel”). Nothing is drag-only.

The wireframe shows Acid mid-drag, with Solid and Timer already added. Continue stays inactive until every required item is in, and its name says which item is missing.

Setup is kept for the later conditions of the same factor. The student does not rebuild the bench to change the one variable.

**Filled button:** Continue.
**Tokens:** `TBD_TEACHER_PAIRINGS` on the named pieces, `TBD_TEACHER_MEASURE` on the timer or probe.

Per factor, the rows swap but the screen does not:

| Factor | Rows, all still tokens |
|---|---|
| Surface area | Solid, acid, timer or gas/mass probe |
| Temperature | The approved mixture, thermometer |
| Concentration | The approved solutions |
| Catalyst | Reactant, catalyst |

## 8. The one variable

Only approved values are offered, as a radio group of big rows. There is no free slider and no typed number. Start stays inactive until one row is selected. Locked reminders sit under the choices.

### Surface area

![Two unselected rows, Form 1 and Form 2, each labelled TBD_TEACHER_PAIRINGS. Mass and acid are locked. Start is inactive.](wireframes/09-variable-surface-area.svg)

The spec’s examples (lumps or powder, wool or nails) are not chosen here. The teacher sets the pair in `TBD_TEACHER_PAIRINGS`. If the teacher allows both the carbonate activity and the iron activity, a previous screen of this same pattern asks which activity, then this screen asks which form.

### Temperature

![Three unselected rows, Temperature 1 to 3, each in degrees Celsius and labelled TBD_TEACHER_TEMPS. The note says approved values only, no free slider.](wireframes/10-variable-temperature.svg)

Three rows show the pattern. The count is not a recommendation. The set is `TBD_TEACHER_TEMPS`, in °C. The thermometer is named as the instrument for the variable they change. Other conditions stay on the locked rows from the aim screen.

### Concentration

![Three concentration rows labelled TBD_TEACHER_CONC, then a dashed note TBD_TEACHER_PRESSURE.](wireframes/11-variable-concentration.svg)

The reagent and the values are `TBD_TEACHER_CONC`. The pressure note is always here unless `TBD_TEACHER_PRESSURE` supplies a method: pressure is named in the syllabus and is not part of this activity. If a method is signed off later, it becomes another activity of this same shape, not a control on this screen.

### Catalyst

![Two rows, Without catalyst and With catalyst. The with-catalyst row is TBD_TEACHER_CAT. A card says you are not expected to explain how a catalyst works.](wireframes/12-variable-catalyst.svg)

At least two conditions, as the spec requires: without the catalyst, and with it. Identity and amount are `TBD_TEACHER_CAT`. The proposed catalyst in the spec is MnO2. It is not printed as a fact on the button.

The sentence “You are not expected to explain how a catalyst works.” is the English draft `ror.cat.no_mechanism` from the spec. Sinhala and Tamil are `TBD_LANGUAGE`. No catalyst screen, including aim, setup, conclusion, and self-check, adds a mechanism (ROR-6). There is no energy diagram.

**Filled button on all four:** Start (`ror.start`), only once a row is selected.

## 9. Run and observe

![A run in progress. A play icon and the word Running, a timer at 0:00, an uncoloured vessel, and empty slots for the end point and the measurement. Record result is inactive.](wireframes/13-run-observe.svg)

One condition at a time. The state is a play icon plus “Running”. The timer reads 0:00 in the wireframe because there is no reference time. `TBD_TEACHER_TIMES` will drive the model later. The vessel is not coloured (`TBD_TEACHER_COLOURS`). The end point is unnamed (`TBD_TEACHER_ENDPOINT`). The unit is `TBD_TEACHER_MEASURE`.

Record result becomes the filled button when the end point is reached. Before that it is inactive and the line above it says why. The wireframe shows the waiting state.

If the student leaves the screen during a run, the clock stops and that condition is not stored. They start that condition again. A time recorded while the phone was asleep would not be a measurement.

Reduced motion uses the same words as named stills. No bubble animation. The timer text still updates.

**Tokens:** `TBD_TEACHER_ENDPOINT`, `TBD_TEACHER_COLOURS`, `TBD_TEACHER_MEASURE`, `TBD_TEACHER_TIMES`.

## 10. Observation table

![A stacked card for form 1 with time and unit as tokens, a second card for the next condition marked Not started, and the button Repeat with the next condition.](wireframes/14-record-table.svg)

One card per condition, not a wide grid, so 200% text and Sinhala do not need horizontal scrolling. Each card labels the condition, the measurement, and the unit. The graph is allowed to use only these rows (ROR-4).

One row per approved condition. Running a condition again replaces that row. Replicate runs are not added unless `TBD_TEACHER_GRAPH` says how many.

**Filled button:** “Repeat with the next condition” (`ror.repeat`) while a condition remains. It wraps to two lines rather than shrinking. When every approved condition has a row, that same slot reads “Graph” (`ror.graph`) and opens the graph. The wireframe shows the mid-state, with a condition still to run.

**Tokens:** `TBD_TEACHER_PAIRINGS`, `TBD_TEACHER_TIMES`, `TBD_TEACHER_MEASURE`, `TBD_TEACHER_GRAPH` for the count.

## 11. Graph

The screen always has three parts: one sentence (`TBD_TEACHER_GRAPH`), the plot, and the same readings as a list. The plot is `role="img"` with that sentence as its name. The list is what a screen reader and a colour-blind student can use without the picture (ROR-12). Series use a hatch or a dash, a marker shape, and a label, as in the foundations. Bar heights in the wireframe are equal on purpose. They are not results.

Which chart is used depends on `TBD_TEACHER_MEASURE` and `TBD_TEACHER_GRAPH`:

- Time to an end point: bars. Shorter or taller is not described as faster until the teacher signs that reading.
- A reading against time (gas volume, mass, or another signed observable): lines, one pattern per condition. Steeper is not described as faster until the teacher signs that reading.

![Bar chart with equal hatched bars, both marked TBD, a data list repeating the tokens, and the line Heights are not results.](wireframes/15-graph-bars.svg)

![Empty axes, no plotted points, a solid line with a circle and a dashed line with a square in the legend, and a note that direction is unsigned.](wireframes/16-graph-lines.svg)

**Filled button:** Conclusion (`ror.conclusion`).
**Tokens:** `TBD_TEACHER_GRAPH`, `TBD_TEACHER_TIMES`, `TBD_TEACHER_MEASURE`.

## 12. Conclusion

![The surface-area prompt from the spec, a writing area, and Self-check.](wireframes/17-conclusion.svg)

The prompt changes with the factor. These are the spec’s draft prompts, not measured values:

| Factor | Prompt |
|---|---|
| Surface area | From your results, how does increasing the surface area affect the rate of this reaction? Give one everyday example. |
| Temperature | From your results, how does increasing the temperature affect the rate of this reaction? Give one everyday example. |
| Concentration | From your results, how does increasing the concentration affect the rate of this reaction? Give one everyday example. |
| Catalyst | What happened to the rate when the catalyst was added? Name one everyday or industrial use of a catalyst if your teacher has approved an example. |

The catalyst prompt does not ask how a catalyst works. Everyday examples the student might compare with are `TBD_TEACHER_EXAMPLES`, shown only if the teacher has approved them, and not as the “right” answer.

**Filled button:** Self-check (`ror.check`).

## 13. Self-check

![One draft question, three choices labelled TBD_TEACHER_ITEMS, and Check answer.](wireframes/18-self-check.svg)

One question per screen. The wireframe shows the spec’s first surface-area draft: “In this activity, which one thing should you change, and which things should you keep the same?” It is marked as a draft. The other drafts stay in the spec (section 5). They are not rewritten here.

Choices, the accepted answer, how many questions (the spec’s draft is three to five), and any marks are `TBD_TEACHER_ITEMS`. Until that file names an accepted answer, Check answer stores the choice on the phone and does not say Correct or Try again. Guessing a key would invent the science.

When an accepted answer exists, feedback is immediate and stays on this screen: a check plus “Correct”, or a return arrow plus “Try again”, in the page and in a one-line snackbar. Then the filled button becomes the next question. Colour is not the only cue. Until an accepted answer exists, the snackbar says Saved and does not say Correct. The score stays on the device (ROR-8). No percentage is shown before a marks scheme exists. The complete screen says so.

The catalyst questions do not ask for a mechanism. The spec’s catalyst item 3 says the guide does not require one.

**Filled button:** Check answer. Proposed key `ror.check.submit`.

## 14. Factor complete

![A check and the word Done, Saved on this phone, an empty marks slot, Run again as an outline button, and Back to factors as the filled button.](wireframes/19-factor-complete.svg)

The factor card on the hub then shows a check and “Done”. Run again is an outline button. It is not a second filled action. Running again replaces rows as in the table section. The student can still open the other factors.

**Filled button:** Back to factors.
**Token:** `TBD_TEACHER_ITEMS` for any score. No score is drawn.

## 15. Language

![Three rows: English selected, Sinhala, Tamil. A line says the table and answers stay on this phone.](wireframes/20-language.svg)

A full screen, so each language is an 80 px row. Choosing a row applies it and returns to the same step. Nothing in the table or the answers is cleared. Formulae and units stay in Latin. Strings that are still `TBD_LANGUAGE` stay on the English draft until a language reviewer supplies them, and the build does not ship a language with missing keys (ROR-10).

## 16. Steps

![The surface-area steps. Done steps have a check. Runs is the current row, with a primary border and the word Continue. Graph, conclusion, and self-check say Not yet.](wireframes/21-step-list.svg)

Opened from the step fraction. This is the free-play movement. The current step is the row with the primary border and the word Continue. Reached steps can be reopened. Unreached steps are not buttons, so the first visit still passes the safety card and the setup. The intro’s “1 of 3” opens the same pattern with Open, Definition, and Examples.

## Strings

Visible text goes through the catalogue in spec section 6. This flow adds only the chrome those screens need. English below is a design draft. Sinhala and Tamil for these keys are `TBD_LANGUAGE`. Do not ship them without language review.

| Proposed key | English draft | Where |
|---|---|---|
| `ror.back` | Back | Header |
| `ror.continue` | Continue | Open, definition, examples, setup |
| `ror.saved` | Saved on this phone | Open, complete |
| `ror.safety.ack` | I have read this | Safety |
| `ror.not_started` | Not started | Hub, table |
| `ror.in_progress` | In progress | Hub, steps |
| `ror.done` | Done | Hub, complete, steps |
| `ror.fixed` | Fixed | Locked controls |
| `ror.added` | Added | Setup |
| `ror.add` | Add | Setup, while missing |
| `ror.selected` | Selected | Language, choices |
| `ror.running` | Running | Run |
| `ror.record` | Record result | Run, at the end point |
| `ror.check.submit` | Check answer | Self-check |
| `ror.correct` | Correct | Only after `TBD_TEACHER_ITEMS` |
| `ror.try_again` | Try again | Only after `TBD_TEACHER_ITEMS` |
| `ror.run_again` | Run again | Complete |
| `ror.back_factors` | Back to factors | Complete |
| `ror.not_yet` | Not yet | Step list |
| `ror.fast` | A fast reaction | Examples |
| `ror.slow` | A slow reaction | Examples |
| `ror.medium` | A medium reaction | Examples, Tamil only, if the reviewer keeps the guide |
| `ror.your_sentence` | Your sentence | Definition |
| `ror.your_answer` | Your answer | Conclusion |

Keys already in the spec and used as written: `ror.title`, `ror.cl`, `ror.factor.sa`, `ror.factor.temp`, `ror.factor.conc`, `ror.factor.cat`, `ror.aim`, `ror.setup`, `ror.start`, `ror.repeat`, `ror.table`, `ror.graph`, `ror.time`, `ror.conclusion`, `ror.check`, `ror.safety`, `ror.sim_note`, `ror.cat.no_mechanism`.

## Acceptance criteria

| ID | Where this flow meets it |
|---|---|
| ROR-1 | Open screen: Grade 10, competency level 2.5, simulation note, in the selected language once strings exist |
| ROR-2 | Hub. Any factor, in any order |
| ROR-3 | Locked rows and discrete approved values. No slider, no typed quantity |
| ROR-4 | One card per condition. The graph and its list use only those cards |
| ROR-5 | Not a layout item. The model must follow signed reference data. No number is drawn here |
| ROR-6 | Catalyst screens carry the no-mechanism sentence and no diagram |
| ROR-7 | Safety before the first run, and a way back to it from the hub |
| ROR-8 | Self-check after that factor’s runs. Stored on the phone. No score until items are signed off |
| ROR-9 | No network call inside the lesson. Shell owns the download. Progress is on the device |
| ROR-10 | Every new key above is `TBD_LANGUAGE` for Sinhala and Tamil |
| ROR-11 | Unsigned tokens stay visible to reviewers. A release build is out of scope for this document |
| ROR-12 | Graph series have a pattern, a marker, and a label. The list repeats the data. TalkBack’s path is the same buttons, in header-then-task order |

## Tokens still open

Do not invent replacements. The full list and its meanings are in spec section 9. This flow leaves every one of them empty:

`TBD_TEACHER_PAIRINGS`, `TBD_TEACHER_PRESSURE`, `TBD_TEACHER_CONC`, `TBD_TEACHER_TEMPS`, `TBD_TEACHER_AMOUNTS`, `TBD_TEACHER_MEASURE`, `TBD_TEACHER_ENDPOINT`, `TBD_TEACHER_TIMES`, `TBD_TEACHER_COLOURS`, `TBD_TEACHER_SAFETY`, `TBD_TEACHER_DEFINITION`, `TBD_TEACHER_EXAMPLES`, `TBD_TEACHER_ITEMS`, `TBD_TEACHER_CONTROLS`, `TBD_TEACHER_GRAPH`, `TBD_TEACHER_CAT` (the catalyst amount in spec section 4.4; section 9 also covers the mass of MnO2 under `TBD_TEACHER_AMOUNTS`), and `TBD_LANGUAGE`.

## Hydration colour change

[copper-sulfate-hydration.svg](illustrations/copper-sulfate-hydration.svg) is the animation pattern from the design direction: four stacked beds, fills `#F5F5F5` then `#DDF2F1` then `#9FDEDB` then `#4CC9C4` then `#0ABAB5`, and crystals that grow. The state attribute is `dehydrated`, `adding-water`, `hydrating`, or `hydrated`. Reduced motion skips the transition. The formula and the water count stay `TBD_TEACHER`. This file does not replace `TBD_TEACHER_COLOURS` on the rate-of-reaction run screen. Equipment drawings are one file per piece, with no people and no 3D. Liquid, bubbles, crystals, gas, and the timer hands are separate ids so the 2D sim can move them. The list is in [lab-assets.md](lab-assets.md). Annotated 360 px previews of home and every lesson step are in [previews/](previews/).

## Not in this design

- Application code, components, font files, routes, or a workflow.
- A second layout for free play, a dense bench with every control visible, or a 3D apparatus.
- A score, a grade, or a leaderboard.
- Accounts, a class dashboard, video, or a runtime AI hint.
- Copied OLabs or PhET artwork.
- Safety, definition, example, colour, time, temperature, concentration, or amount copy written by this design.
