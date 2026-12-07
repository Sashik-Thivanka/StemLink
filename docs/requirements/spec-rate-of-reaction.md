# Spec: Rate of reaction (v0.1, pending teacher review)

**Status:** Draft for build. Pending sign-off by a qualified chemistry teacher (and language reviewers for Sinhala and Tamil). Not released content.

**Product:** Pocket Lab (name may change to STEMLink; not decided).  
**Pilot experiment to build first,** as directed by the CEO on 7 December 2026 (Asia/Colombo).  
**Curriculum:** NIE Grade 10 Science, competency level 2.5.  
**Sources:** English teachers' guide pp. 25–26 [S5]; Sinhala pp. 26–27 [S26]; Tamil pp. 25–26 [S27].  
**Copy also lives on the PRD Page, section “Spec: Rate of reaction (v0.1, pending teacher review)”.**

Every numeric or visual value (concentrations, temperatures, amounts, times, colours, end-points) is a placeholder until it is taken from the Educational Publications Department Grade 10 Science textbook or written down by a qualified chemistry teacher. The simulation model will be fitted to reviewer-approved reference data, not to invented numbers. Those placeholders are listed at the end as `TBD_TEACHER`.

---

## 1. Curriculum anchor

**English heading** (p. 25): “Competency level 2.5: Takes necessary measures to control the rate of reaction as required in day-to-day life.” Number of periods: 05.

**Sinhala heading** (p. 26): “නිපුණතා මට්ටම 2.5 : එදිනෙදා ජීවිතයට අවශ්‍ය පරිදි ප්‍රතික්‍රියා වේගය පාලනය සඳහා පියවර ගනියි.” Periods: 5.

**Tamil heading** (p. 25): “தேர்ச்சி மட்டம் 2.5: அன்றாட வாழ்க்கையில் தாக்கவிதத்தைக் கட்டுப்படுத்துவதற்குத் தேவையான நடவடிக்கைகளை மேற்கொள்வர்.” Periods: 05.

### Learning outcomes (quoted from the English guide, p. 25)

Student should be able to:

- give examples from day to day life for relatively fast and slow reactions.
- define the term rate of reaction.
- state the factors affecting the rate of reaction.
- conduct simple activities to demonstrate the factors affecting the rate of reaction.
- explain how a given factor affects the rate of reaction.
- accept that the rate of reaction can be controlled as required.

The Sinhala and Tamil guides list corresponding student outcomes under the headings above. One wording difference to preserve in Tamil examples: the Tamil page refers to slow, medium and fast reactions (மெதுவான, நடுத்தரமான மற்றும் விரைவான), whereas the English outcomes say “relatively fast and slow”. Language reviewers should keep that Tamil wording unless the teacher directs otherwise.

**Guide instruction to honour:** “explanation is not necessary for how catalyst affects rate of reaction” (English p. 25; same note in Sinhala p. 26 and Tamil p. 25). The catalyst activity shows that a catalyst changes the rate. It does not teach a mechanism.

**Keywords / concepts** (English p. 25): Rate of the reactions; Catalyst; Surface area; Concentration.

---

## 2. The four factors and quality inputs

The guide asks teachers to design simple activities for these four factors (English p. 25; Sinhala p. 26; Tamil p. 25):

| Code | English (guide) | Sinhala (guide) | Tamil (guide) |
|---|---|---|---|
| SA | Surface area / Physical nature | පෘෂ්ඨිය වර්ග ඵලය / භෞතික ස්වභාවය | மேற்பரப்பளவு / பௌதீகத்தன்மை |
| TEMP | Temperature | උෂ්ණත්වය | வெப்பநிலை |
| CONC | Concentration / pressure | සාන්ද්‍රණය / පීඩනය | அமுக்கம் / செறிவு (pressure listed first) |
| CAT | Catalyst | උත්ප්‍රේරක | ஊக்கி |

**Quality inputs** (English p. 26): “Na2S2O3, CaCO3, HCl acid, Iron wool and nails H2O2, MnO2 Thermometer.”

Sinhala p. 27 names the same set in words (sodium thiosulfate, calcium carbonate, hydrochloric acid, iron wool and nails, hydrogen peroxide, manganese dioxide, and a thermometer — teacher to confirm the exact Sinhala terms). Tamil p. 26 lists: Na2S2O3, CaCO3, HCl solution, iron fibre or wool (இரும்பு நார்; nails are not named), a thermometer (வெப்பமானி), H2O2, MnO2.

The guide does **not** say which chemicals are used for which factor. The pairings below are a **proposed activity map** for the teacher to approve or replace (`TBD_TEACHER_PAIRINGS`).

| Factor | Proposed activity (pending teacher approval) | Why this pairing is only a proposal |
|---|---|---|
| SA | Two options, teacher chooses one or both: (1) CaCO3 as lumps vs powder with dilute HCl; (2) iron wool vs iron nails with dilute HCl, equal mass if the teacher so requires. | Both CaCO3 and iron wool and nails appear in the quality inputs, but no recipe is written. |
| TEMP | Na2S2O3 with HCl at different temperatures, measured with the thermometer. | Common school activity; not specified in the guide. End-point is `TBD_TEACHER`. |
| CONC | Na2S2O3 with HCl, changing concentration of one named reagent. | Same caveat. **Pressure** is in the factor list but no pressure apparatus is in the quality inputs. Whether and how to include pressure is `TBD_TEACHER_PRESSURE`. Until that is decided, the simulation offers concentration and shows pressure as a labelled factor with a short “not in this activity” note, or a teacher-approved pressure demo if one is supplied. |
| CAT | H2O2 with and without MnO2. | Implied by the quality inputs; not written as a method in the guide. No mechanism text. |

A brief **open screen** precedes the four activities: the student sees the competency-level heading, a one-line definition prompt, and a request for one fast and one slow everyday example (`TBD_TEACHER_EXAMPLES` may be offered after the student has tried). Then the student picks a factor.

A **safety card** is shown before the first run. Competency level 2.5 in the teachers' guides has **no written safety cautions**. Card wording is `TBD_TEACHER_SAFETY` (likely to cover dilute acid, hydrogen peroxide, and, if the thiosulfate activity is approved, any gas given off).

---

## 3. Shared student flow (all four factors)

1. Read a short aim and the control variables for this activity (`TBD_TEACHER`).
2. Set up the approved apparatus on a 2D bench (drag or tap to add the named chemicals and the thermometer or timer).
3. Change only the one independent variable for that factor.
4. Start the run, observe the visual change, and record the approved measurement in a table. Repeat for each approved condition.
5. The app plots the approved graph from the table (no invented points; values come from the fitted model).
6. Write or choose a conclusion. The prompt is: how did this factor affect the rate, and where is that useful in daily life?
7. Do the self-check for that factor (draft questions below; all marked for teacher review).

The student can return to any factor, run it again, and work offline after the first download.

**Measurement and graph** depend on the teacher’s choice of observable (`TBD_TEACHER_MEASURE`):

- Time to an approved end-point: table of condition vs time; bar or column graph of time (shorter time = faster rate).
- Volume of gas, or mass, against time: table of time vs reading for each condition; line graph with one line per condition (steeper initial slope = faster rate).

Units, axis labels, number of runs, and the end-point itself are `TBD_TEACHER`.

---

## 4. Factor-by-factor flow

### 4.1 Surface area / physical nature (SA)

- **Setup:** The approved solid (CaCO3 and/or iron) in two physical forms, plus dilute HCl, vessel, and timer or gas/mass probe, as the teacher specifies.
- **Variable the student changes:** Physical form / surface area (for example lumps vs powder, or wool vs nails). Mass and acid (volume, concentration, temperature) stay at the approved controls.
- **Observe or measure:** The teacher-approved sign of reaction and the approved measurement (`TBD_TEACHER_MEASURE`).
- **Table and graph:** One row per form; graph as in section 3.
- **Conclusion prompt:** “From your results, how does increasing the surface area affect the rate of this reaction? Give one everyday example.”

### 4.2 Temperature (TEMP)

- **Setup:** The approved reaction mixture and a thermometer.
- **Variable the student changes:** Temperature, using the approved set of values `TBD_TEACHER_TEMPS` (unit °C). Other conditions stay fixed.
- **Observe or measure:** Temperature actually used (the thermometer reading) and the approved measurement.
- **Table and graph:** One row per temperature; graph as in section 3.
- **Conclusion prompt:** “From your results, how does increasing the temperature affect the rate of this reaction? Give one everyday example.”

### 4.3 Concentration / pressure (CONC)

- **Setup:** The approved reaction (proposed: Na2S2O3 and HCl) at the approved concentrations `TBD_TEACHER_CONC`.
- **Variable the student changes:** Concentration of the named reagent. Other conditions stay fixed.
- **Observe or measure:** The approved measurement at each concentration.
- **Table and graph:** One row per concentration; graph as in section 3.
- **Conclusion prompt:** “From your results, how does increasing the concentration affect the rate of this reaction? Give one everyday example.”
- **Pressure:** Only if `TBD_TEACHER_PRESSURE` supplies a method. Otherwise a short note that pressure is a listed factor but is not part of this activity.

### 4.4 Catalyst (CAT)

- **Setup:** H2O2, with and without MnO2, in the approved amounts `TBD_TEACHER_CAT`.
- **Variable the student changes:** Presence or absence of the catalyst (and, if the teacher approves, amount of MnO2). Other conditions stay fixed.
- **Observe or measure:** The approved measurement, typically how quickly gas is produced.
- **Table and graph:** At least two conditions (without / with catalyst).
- **Conclusion prompt:** “What happened to the rate when the catalyst was added? Name one everyday or industrial use of a catalyst if your teacher has approved an example.”
- **Content rule:** No on-screen text explains *how* a catalyst works, unless a reviewer later writes and signs off such a sentence.

---

## 5. Self-check questions (draft — all for teacher review)

Three to five questions per factor. None of the answers depend on invented times or concentrations. Items, options, and the accepted answers are `TBD_TEACHER_ITEMS` until signed off. Do not ship these wording as final.

**SA (draft):**

1. In this activity, which one thing should you change, and which things should you keep the same?
2. For the same mass of solid, which form has the larger surface area: lumps or powder / nails or wool? (Use the approved pair.)
3. If the graph or table shows a shorter time, or a steeper early slope, for the larger surface, what does that say about the rate?
4. Why would using different masses of solid make the comparison unfair?
5. Choose the better everyday illustration of surface area affecting rate from the teacher-approved list (`TBD_TEACHER_EXAMPLES`).

**TEMP (draft):**

1. Which instrument in this activity is used to measure the variable you are changing?
2. What should stay the same when you change the temperature?
3. From your graph or table, what happens to the rate when temperature increases?
4. A student heats only one run and forgets to record the temperature. Why is that result hard to use?
5. Which teacher-approved everyday example matches temperature affecting rate?

**CONC (draft):**

1. What does concentration tell you about a solution, in the wording your teacher has approved?
2. Which reagent’s concentration are you changing in this activity?
3. From your results, how is rate related to that concentration?
4. Why must the volume of the mixture and the temperature be kept the same if you are testing concentration?
5. Pressure is also named as a factor in the syllabus. In one sentence, when does pressure matter? (Only if the teacher has approved an answer; otherwise omit this item.)

**CAT (draft):**

1. In this activity, what is the catalyst?
2. Compare the two runs: what evidence shows that the catalyst affected the rate?
3. Does the catalyst activity in this experiment require you to explain how the catalyst works? (The guide says no.)
4. After the reaction, is the catalyst expected to be used up as a reactant, according to the teacher-approved wording?
5. Pick one teacher-approved everyday or industrial use of a catalyst.

---

## 6. Trilingual UI string keys

All visible text goes through a string catalogue. Sinhala and Tamil labels that already appear in the teachers' guides may be used as a starting point and must still be confirmed by a language reviewer against the guide and the textbook. Do not ship unreviewed strings.

| Key | English (draft) | Sinhala start (from guide, to confirm) | Tamil start (from guide, to confirm) |
|---|---|---|---|
| `ror.title` | Rate of reaction | ප්‍රතික්‍රියා වේගය | தாக்கவீதம் |
| `ror.cl` | Grade 10 Science, competency level 2.5 | 10 ශ්‍රේණිය, නිපුණතා මට්ටම 2.5 | வகுப்பு 10, தேர்ச்சி மட்டம் 2.5 |
| `ror.factor.sa` | Surface area / physical nature | පෘෂ්ඨිය වර්ග ඵලය / භෞතික ස්වභාවය | மேற்பரப்பளவு / பௌதீகத்தன்மை |
| `ror.factor.temp` | Temperature | උෂ්ණත්වය | வெப்பநிலை |
| `ror.factor.conc` | Concentration / pressure | සාන්ද්‍රණය / පීඩනය | செறிவு / அமுக்கம் |
| `ror.factor.cat` | Catalyst | උත්ප්‍රේරක | ஊக்கி |
| `ror.aim` | Aim of this activity | `TBD_LANGUAGE` | `TBD_LANGUAGE` |
| `ror.setup` | Set up the apparatus | `TBD_LANGUAGE` | `TBD_LANGUAGE` |
| `ror.start` | Start | `TBD_LANGUAGE` | `TBD_LANGUAGE` |
| `ror.repeat` | Repeat with the next condition | `TBD_LANGUAGE` | `TBD_LANGUAGE` |
| `ror.table` | Observation table | `TBD_LANGUAGE` | `TBD_LANGUAGE` |
| `ror.graph` | Graph | `TBD_LANGUAGE` | `TBD_LANGUAGE` |
| `ror.time` | Time | `TBD_LANGUAGE` | `TBD_LANGUAGE` |
| `ror.conclusion` | Conclusion | `TBD_LANGUAGE` | `TBD_LANGUAGE` |
| `ror.check` | Self-check | `TBD_LANGUAGE` | `TBD_LANGUAGE` |
| `ror.safety` | Before you start | `TBD_LANGUAGE` | `TBD_LANGUAGE` |
| `ror.sim_note` | This is a simulation, not a real laboratory. | `TBD_LANGUAGE` | `TBD_LANGUAGE` |
| `ror.cat.no_mechanism` | You are not expected to explain how a catalyst works. | `TBD_LANGUAGE` | `TBD_LANGUAGE` |

Formulae, symbols and SI units (HCl, Na2S2O3, H2O2, MnO2, CaCO3, °C, s, cm3, g) stay the same in all three languages.

---

## 7. Offline behaviour and accessibility

- After first load, this experiment (all four factors, strings, fonts, and the fitted model) runs with no network (PRD O-1 to O-4).
- No video or streaming. 2D only. Stays inside the agreed download and performance budgets (PRD O-2, O-3).
- Language can be switched mid-activity without losing the table or graph (PRD L-1).
- WCAG 2.2 AA contrast and 200% text size; touch targets at least 44 px; reduced-motion option (PRD A-1, A-3, A-4).
- Do not use colour alone for the state of a reaction or a graph series: every series and state has a text label (PRD A-2).
- Screen-reader labels on controls, readings, table cells and graph summaries (PRD A-4).
- Safety and instruction language at Grade 10 reading level, confirmed per language (PRD A-5).

---

## 8. Acceptance criteria (testable)

| ID | Criterion |
|---|---|
| ROR-1 | The start screen shows Grade 10, competency level 2.5, and the “this is a simulation” note, in the selected language. |
| ROR-2 | The four factors can be opened in any order. Completing one is not required before opening another. |
| ROR-3 | In each activity the student can change only the independent variable for that factor; controls are pre-set to the approved values and cannot be drifted accidentally. |
| ROR-4 | Each approved condition writes one complete row into the observation table, and the graph uses only those table values. |
| ROR-5 | For any two approved conditions, the direction of the change in rate (faster or slower) matches the reviewer-approved reference data. No numeric target is set in this spec. |
| ROR-6 | The catalyst screens contain no mechanism explanation, unless a later signed-off sentence is added. |
| ROR-7 | The safety card appears before the first run of any factor and is signed off per language. |
| ROR-8 | Self-check items for a factor can be completed after that factor’s runs; scores stay on the device in MVP (no student account). |
| ROR-9 | Airplane-mode test: all four factors, the table, the graph and the self-check run end to end after one download. |
| ROR-10 | A string-catalogue check finds no untranslated keys in Sinhala, Tamil or English before release of that language. |
| ROR-11 | The build does not ship this experiment until the chemistry sign-off record names the reviewer, the date and the content version (PRD section 6). |
| ROR-12 | Accessibility: colour-vision simulation still leaves every graph series identifiable; TalkBack can complete one factor. |

---

## 9. Values that must come from the textbook or a chemistry teacher

Do not invent replacements for any item in this list. The model is fitted only to reviewer-approved reference data.

| ID | What is needed |
|---|---|
| `TBD_TEACHER_PAIRINGS` | Which reaction is used for each factor; whether SA uses CaCO3, iron, or both; whether TEMP and CONC share the thiosulfate reaction. |
| `TBD_TEACHER_PRESSURE` | Whether pressure is simulated, and if so the method, apparatus and expected qualitative result. |
| `TBD_TEACHER_CONC` | Concentrations (and units) of Na2S2O3, HCl and any other solutions; which reagent’s concentration is varied and over which set of values. |
| `TBD_TEACHER_TEMPS` | The set of temperatures (°C) and how the mixture is brought to each temperature. |
| `TBD_TEACHER_AMOUNTS` | Volumes and masses of every reagent, including equal-mass rules for SA, particle-size labels for CaCO3, and the mass of MnO2. |
| `TBD_TEACHER_MEASURE` | What is measured (time to end-point, gas volume vs time, mass vs time, or another approved observable) and its unit. |
| `TBD_TEACHER_ENDPOINT` | The observable end-point (for example a named colour change, a mark becoming hidden, or bubbling stopping). Not assumed here. |
| `TBD_TEACHER_TIMES` | Reference times or curves for each approved condition, from the textbook or from teacher-measured runs, used to fit the model. |
| `TBD_TEACHER_COLOURS` | Colours of solutions, solids, precipitates or turbidity, with a text name for each colour, preferably from a teacher photograph. |
| `TBD_TEACHER_SAFETY` | Safety-card wording per language, including any gas hazard if thiosulfate + acid is used. |
| `TBD_TEACHER_DEFINITION` | The approved wording of the definition of rate of reaction, in all three languages. |
| `TBD_TEACHER_EXAMPLES` | Everyday examples of fast and slow reactions, and of each factor being controlled, in all three languages. Tamil examples should allow slow, medium and fast if the reviewer keeps the guide’s wording. |
| `TBD_TEACHER_ITEMS` | Final self-check items, options, accepted answers and any marks scheme. |
| `TBD_TEACHER_CONTROLS` | The control variables for each activity, as they should appear on screen. |
| `TBD_TEACHER_GRAPH` | Graph type, axis labels, units and the number of points or runs. |
| `TBD_LANGUAGE` | Remaining UI strings in Sinhala and Tamil, aligned with the NIE guides, the textbook and official glossaries. |

---

## 10. Engineering handoff for NEXUS

Turn the following into tasks. Block release on chemistry sign-off (ROR-11), not on having all three languages if the CEO accepts a first English build — confirm that with the CEO.

1. Add a Rate of reaction experiment in the shared lab engine: 2D bench, timer, observation table, graph plotter, language switch.
2. Implement four factor activities behind a simple selector, using a data file for amounts, conditions and model parameters (no hard-coded “magic” numbers in code).
3. Plug in a rate model that reads reviewer-approved reference data and interpolates only within that set; ship a clearly labelled stub until the data file is signed off.
4. Safety card, simulation note, and the no-mechanism rule on the catalyst screens.
5. Self-check item engine loaded from a reviewed question file.
6. String catalogue for the keys in section 6, with font and layout checks at 360 px in all three languages.
7. Offline cache of this experiment inside the existing PWA budget; airplane-mode test.
8. Accessibility pass on controls, table, graph and colour-independent series labels.
9. Content-pipeline hook: unsigned versions cannot be in a release build.
10. Handover note: list of every `TBD_TEACHER` still open, the signed-off source pack when it exists, and known gaps.

**Out of scope for this experiment:** other Grade 10 chemistry practicals, accounts, class dashboards, video, 3D, and any copied OLabs assets.
