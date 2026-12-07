# Spec: Reactions of metals (v0.1, pending teacher review)

**Status:** Draft for build. Pending sign-off by a qualified chemistry teacher (and language reviewers for Sinhala and Tamil). Not released content.

**Product:** Pocket Lab (name may change to STEMLink; not decided).  
**Pilot experiment (a),** approved by the CEO on 7 December 2026 (Asia/Colombo). Rate of reaction is to be built first; this experiment follows.  
**Curriculum:** NIE Grade 10 Science, competency level 2.4 (the metals, activity series and displacement part of that level, not the whole).  
**Sources:** English teachers' guide pp. 21–24 [S5]; Sinhala pp. 21–24 [S26]; Tamil pp. 21–24 [S27].  
**Copy also lives on the PRD Page, section “Spec: Reactions of metals (v0.1, pending teacher review)”.**

The teachers' guides name the metals, the conditions (air, hot and cold water, dilute acids), a written sodium caution, and two displacement pairings. They do **not** name the acid, concentrations, times, or the expected observation for each metal and condition. Every such value is a placeholder until it is taken from the Educational Publications Department Grade 10 Science textbook or written down by a qualified chemistry teacher. The simulation will be fitted only to reviewer-approved reference data, not to invented chemistry. Those placeholders are listed at the end as `TBD_TEACHER`.

---

## 1. Curriculum anchor

**English heading** (p. 21): “Competency level 2.4: Uses chemical changes suitably to fulfill necessities in life.” Body page: 10 periods. Teaching sequence (p. xii): 13 periods.

**Sinhala heading** (p. 21): “නිපුණතා මට්ටම 2.4 : රසායනික විපර්යාස සුදුසු පරිදි යොදාගෙන ජීවිත අවශ්‍යතා සපුරා ගනියි.” Body page: 10 periods.

**Tamil heading** (p. 21): “தேர்ச்சி மட்டம் 2.4: வாழ்க்கைக்கு அவசியமான தேவைகளை நிறைவுத்திப்பதற்கு இரசாயன மாற்றங்களைப் பயன்படுத்துவர்.” Body page: 13 periods.

This experiment covers the metals, activity series and displacement outcomes of CL 2.4. Gas preparation in the same level is a separate experiment (b). Reaction types, equation balancing, and a blast-furnace or gold-extraction simulation are out of scope here. “State uses of activity series” is in scope as a short conclusion, not as a separate extraction practical.

### Learning outcomes in scope (quoted from the English guide, p. 21)

Student should be able to:

- conduct simple activities to demonstrate reactions of the given metals with air, water and dilute acids.
- compare reactivity of given metals with air , water and dilute acids and construct the activity series for the given metals based on their reactivity.
- state that activity series is based on reactivity of metals.
- determine the position of given metals in the activity series based on displacement reactions.
- state uses of activity series.
- accept that there is a relationship between reactivity of the metal and its position in the activity series.

The Sinhala and Tamil guides list corresponding student outcomes under the headings above.

**Guide lesson instructions** (English pp. 22–23), abridged and not reworded where quoted:

- “Direct the students to observe the changes with time, when exposing following metals to air. 1. freshly cut piece of sodium 2. Cleaned 2 cm magnesium ribbon.” Compare the reactivity of the two metals.
- “Conduct laboratory activities to observe the reactivity of the given metals separately with the followings. 1. Air 2. Hot water and cold water 3. Diluted acids. Metals: Na, Mg, Al, Zn, Fe, Cu. Caution! Never attempt to react Na with acids or hot water.”
- Compare reactivity, “arrange these metals according to decreasing order of reactivity,” introduce the activity series, and “let students check whether their findings agree with it.”
- “Conduct a laboratory practical to show the displacement reactions using the following. 1. Fe with CuSO4 2. Cu with FeSO4.”

The same metals, the same three conditions, the same two displacement pairings, and a sodium caution appear in the Sinhala (p. 23) and Tamil (pp. 23–24) guides.

**Documented caution difference:** English (p. 23) and Sinhala (p. 23) warn not to react sodium with acids or hot water. The Tamil page (p. 23) says sodium should always be avoided (Na எப்பொதும் தவிர்க்கப்பட வேண்டும்). How the simulation treats sodium — lock only the forbidden combinations, or omit all sodium practicals in the Tamil path — is `TBD_TEACHER_NA`.

**Keywords / concepts** (English p. 23) that apply here: Activity series; (from the wider list) Chemical changes; Single displacement reaction.

---

## 2. Quality inputs and what the guide leaves open

**Metals named in the lesson instructions, all three media:** Na, Mg, Al, Zn, Fe, Cu.

**Conditions named:** air; hot water and cold water; dilute acids.

**Displacement pairings named:** Fe with CuSO4; Cu with FeSO4.

**Written caution (English p. 23):** “Caution! Never attempt to react Na with acids or hot water.” Sinhala (p. 23): do not react sodium metal with hot water or with acids.

**A quantity named in the guide:** a cleaned 2 cm magnesium ribbon for the opening air comparison, plus a freshly cut piece of sodium.

**Quality inputs, English p. 24:** “Mg ribbon, Fe powder, Zn, Cu, Sulphur powder, KMnO4, KClO3, Zn, CuSO4 solution, Cu.” This printed list is incomplete relative to the activities (it omits Na, Al, acids, FeSO4 and water). The Sinhala list (p. 24) is similarly short. The Tamil list (p. 24) is longer and includes HCl, Na, Al, FeSO4 and other chemicals used in the reaction-types activities. Use the lesson instructions plus the fuller Tamil list as a starting inventory, then get teacher sign-off (`TBD_TEACHER_INPUTS`).

The guide does **not** specify: the identity or concentration of the dilute acid; whether the same acid is used for every metal; amounts other than the 2 cm magnesium ribbon; how long to observe; or the expected observation for each metal and condition, or for either displacement pairing. Those are `TBD_TEACHER`. Do not invent a reactivity table or an official series order in the build until the textbook or teacher supplies `TBD_TEACHER_SERIES` and `TBD_TEACHER_OBS`.

A **safety card** is shown before the first run. It must include the guide’s sodium caution, in the wording approved for that language, plus any further cautions the reviewer adds, clearly labelled as review additions (`TBD_TEACHER_SAFETY`).

---

## 3. Shared student flow

1. Open the experiment on a start screen that shows Grade 10, competency level 2.4, and a “this is a simulation” note, in the selected language.
2. Read and acknowledge the safety card, including the sodium caution.
3. Work through the activities in this suggested order (the student may revisit any of them): air comparison of sodium and magnesium; metals with air, with cold and hot water, and with dilute acids; arrange an order of reactivity and compare it with the approved activity series; displacement reactions.
4. For each run, choose an allowed metal and condition, start the observation, and record the approved result in a table. Forbidden combinations cannot be started (see section 4).
5. After the comparison activities, drag the six metals into a decreasing-reactivity order and compare that order with the teacher-approved activity series (`TBD_TEACHER_SERIES`).
6. Run the two named displacement reactions and use the approved outcomes to comment on relative position in the series.
7. Answer a short prompt on the uses of the activity series (`TBD_TEACHER_USES`).
8. Do the self-check (draft questions below; all marked for teacher review).

The student can return to any activity, run it again, and work offline after the first download.

---

## 4. Activity-by-activity flow

### 4.1 Air: sodium and magnesium (opening comparison)

- **Setup:** A freshly cut piece of sodium and a cleaned 2 cm magnesium ribbon, exposed to air, as the guide specifies. How “freshly cut” is shown, and any other approved details, are `TBD_TEACHER`.
- **Variable:** The metal (Na or Mg). The condition is air.
- **Observe or measure:** Changes with time, using only the approved observations (`TBD_TEACHER_OBS`). The guide asks students to compare the reactivity of the two metals.
- **Table:** One row per metal; columns as the teacher specifies (for example metal, condition, observation, inference).
- **Conclusion prompt:** “Which of these two metals is more reactive in air? What did you observe that supports that?”

### 4.2 Metals with air, with water, and with dilute acids

- **Setup:** The six named metals and the three named condition groups: air; cold water and hot water; dilute acids. The acid identity, concentration and volume are `TBD_TEACHER_ACID`. Amounts and times are `TBD_TEACHER_AMOUNTS` and `TBD_TEACHER_TIMES`.
- **Variable:** The student selects one allowed metal–condition pair at a time. All six metals are available for air and for cold water, subject to `TBD_TEACHER_NA`.
- **Hard lock, from the guide:** The student cannot start sodium with acids, or sodium with hot water. If the teacher adopts the broader Tamil caution, sodium practicals may be hidden or replaced with a short signed-off note (`TBD_TEACHER_NA`).
- **Observe or measure:** The approved observation for that pair only (`TBD_TEACHER_OBS`). Do not fill empty cells with assumed results.
- **Table:** A grid of metal against condition, filled only from completed, allowed runs.
- **Conclusion prompt:** “Using only the observations in your table, how do these metals compare in reactivity with air, with water and with dilute acids?”

### 4.3 Constructing and checking the activity series

- **Setup:** The completed observation table from 4.2 (and 4.1 if used).
- **What the student does:** Arranges Na, Mg, Al, Zn, Fe and Cu in decreasing order of reactivity, then compares that order with the teacher-approved activity series (`TBD_TEACHER_SERIES`).
- **Observe or measure:** Agreement or difference with the approved series. If the student’s order differs, a signed-off hint may point back to observations; it must not reveal an unsigned series.
- **Conclusion prompt:** “State, in the wording your teacher has approved, what the activity series is based on. Does your order agree with the series in your textbook?”

### 4.4 Displacement

- **Setup:** The two pairings named in the guide: Fe with CuSO4; Cu with FeSO4. Concentrations, volumes, temperatures and form of the metals are `TBD_TEACHER_DISP`.
- **Variable:** Which pairing is run. The student should run both.
- **Observe or measure:** The approved observation for each pairing (`TBD_TEACHER_OBS`), including whether a displacement is judged to have occurred, in the teacher’s wording.
- **Table:** One row per pairing.
- **Conclusion prompt:** “What do these two results tell you about the relative positions of iron and copper in the activity series?”

### 4.5 Uses of the activity series

- A short screen, not a separate practical. The student states or chooses teacher-approved uses (`TBD_TEACHER_USES`).
- The guide also lists three extraction methods by position in the series (electrolysis of molten compounds; reduction of the metal ore; physical methods to separate them from the impurities) and discusses iron from hematite and gold. That content may appear here as signed-off text or self-check items only. There is no blast-furnace or gold-extraction simulation in this experiment.

---

## 5. Self-check questions (draft — all for teacher review)

Three to five questions per activity block. None of the answers depend on invented observations, an invented series order, or an invented acid. Items, options and accepted answers are `TBD_TEACHER_ITEMS` until signed off. Do not ship this wording as final. Once observations and the series are approved, rewrite items so they can be marked against that pack.

**Air comparison (draft):**

1. What two metals does the opening activity ask you to expose to air, and how should the magnesium be prepared? (The guide names a freshly cut piece of sodium and a cleaned 2 cm magnesium ribbon.)
2. What are you looking for in this activity: a single final colour, or changes with time?
3. Why is the sodium described as “freshly cut”?
4. From your approved observations, which of the two metals is more reactive in air?

**Air, water and dilute acids (draft):**

1. Which six metals are used in this activity?
2. Which combinations must you not attempt, according to the teachers' guide? (Sodium with acids; sodium with hot water. Tamil wording may be stricter.)
3. Which condition is the variable when you compare two metals with the same dilute acid, and what should stay the same?
4. Why can you not fill in a result for sodium with hot water from this experiment?
5. Using only your table, which metal appears least reactive among those you were allowed to test? (Mark against the approved observations, not against an assumed series.)

**Activity series (draft):**

1. What is the activity series based on, in the wording your teacher has approved?
2. After you arrange the metals, what should you check your order against?
3. Is there a relationship between a metal’s reactivity and its position in the activity series? (The guide asks students to accept that there is.)
4. Give one teacher-approved use of the activity series.

**Displacement (draft):**

1. Which two pairings does this activity use?
2. For each pairing, did a displacement occur, according to the approved observations?
3. What do the two results tell you about the relative positions of iron and copper in the activity series?
4. Why is it useful to run both pairings, not only one?
5. A student uses different concentrations of the two solutions. Why would that make the comparison harder to trust?

---

## 6. Trilingual UI string keys

All visible text goes through a string catalogue. Confirm every label with a language reviewer. Do not ship unreviewed strings. Formulae and symbols (Na, Mg, Al, Zn, Fe, Cu, CuSO4, FeSO4) stay the same in all three languages.

| Key | English (draft) | Sinhala / Tamil |
|---|---|---|
| `met.title` | Reactions of metals, the activity series and displacement | `TBD_LANGUAGE` |
| `met.cl` | Grade 10 Science, competency level 2.4 | `TBD_LANGUAGE` |
| `met.air` | Metals with air | `TBD_LANGUAGE` |
| `met.water` | Metals with water | `TBD_LANGUAGE` |
| `met.acid` | Metals with dilute acids | `TBD_LANGUAGE` |
| `met.series` | Activity series | `TBD_LANGUAGE` |
| `met.disp` | Displacement reactions | `TBD_LANGUAGE` |
| `met.cold_water` | Cold water | `TBD_LANGUAGE` |
| `met.hot_water` | Hot water | `TBD_LANGUAGE` |
| `met.observe` | Observation | `TBD_LANGUAGE` |
| `met.table` | Observation table | `TBD_LANGUAGE` |
| `met.order` | Arrange in decreasing order of reactivity | `TBD_LANGUAGE` |
| `met.compare` | Compare with the activity series | `TBD_LANGUAGE` |
| `met.uses` | Uses of the activity series | `TBD_LANGUAGE` |
| `met.blocked` | This combination is not attempted. See the safety note. | `TBD_LANGUAGE` |
| `met.caution_na` | Caution! Never attempt to react Na with acids or hot water. (English guide wording; confirm Sinhala and Tamil.) | Confirm against each guide |
| `met.safety` | Before you start | `TBD_LANGUAGE` |
| `met.sim_note` | This is a simulation, not a real laboratory. | `TBD_LANGUAGE` |
| `met.check` | Self-check | `TBD_LANGUAGE` |

---

## 7. Offline behaviour and accessibility

- After first load, this experiment (all activities, strings, fonts and the fitted observation set) runs with no network (PRD O-1 to O-4).
- No video or streaming. 2D only. Stays inside the agreed download and performance budgets (PRD O-2, O-3).
- Language can be switched mid-activity without losing the table or the student’s series order (PRD L-1).
- WCAG 2.2 AA contrast and 200% text size; touch targets at least 44 px; reduced-motion option (PRD A-1, A-3, A-4).
- Do not use colour alone for an observation, a blocked combination, or a series position: every state has a text label (PRD A-2).
- Screen-reader labels on metals, conditions, blocked actions, table cells and the series ranking control (PRD A-4).
- Safety and instruction language at Grade 10 reading level, confirmed per language (PRD A-5). The sodium lock must be announced to assistive technology, not only shown visually.

---

## 8. Acceptance criteria (testable)

| ID | Criterion |
|---|---|
| MET-1 | The start screen shows Grade 10, competency level 2.4, and the “this is a simulation” note, in the selected language. |
| MET-2 | The activities can be revisited in any order after they are unlocked. The sodium safety card has been acknowledged before any metal run. |
| MET-3 | Sodium with acids, and sodium with hot water, cannot be started. The student sees the signed-off caution, not a simulated reaction. |
| MET-4 | If the teacher adopts the broader Tamil caution, the Tamil (or all-language) path follows `TBD_TEACHER_NA` and still cannot run the English-guide forbidden pairs. |
| MET-5 | Each allowed, completed run writes one complete row or cell into the observation table, using only approved observation text. Empty cells are empty, not guessed. |
| MET-6 | The student’s reactivity order can be compared with the signed-off activity series. The series used in the build is the signed-off one, not an unsigned default. |
| MET-7 | Both named displacement pairings can be run. Outcomes match the signed-off pack. |
| MET-8 | Self-check items can be completed after the relevant runs; scores stay on the device in MVP (no student account). |
| MET-9 | Airplane-mode test: the air, water, acid, series and displacement paths, the table and the self-check run end to end after one download. |
| MET-10 | A string-catalogue check finds no untranslated keys in Sinhala, Tamil or English before release of that language. |
| MET-11 | The build does not ship this experiment until the chemistry sign-off record names the reviewer, the date and the content version (PRD section 6). |
| MET-12 | Accessibility: colour-vision simulation still leaves blocked states and table entries identifiable; TalkBack can complete one allowed metal–condition run and hear the sodium lock. |

---

## 9. Values that must come from the textbook or a chemistry teacher

Do not invent replacements for any item in this list. The model is fitted only to reviewer-approved reference data.

| ID | What is needed |
|---|---|
| `TBD_TEACHER_ACID` | Identity, concentration and volume of the dilute acid, and whether the same acid is used for every metal. |
| `TBD_TEACHER_AMOUNTS` | Amounts and physical form of each metal and each solution, other than the 2 cm magnesium ribbon already named in the guide. |
| `TBD_TEACHER_TIMES` | How long each condition is observed, and how “changes with time” in air are shown. |
| `TBD_TEACHER_OBS` | The approved observation and inference for every allowed metal–condition pair, and for both displacement pairings, including colours and any gas or surface change, with a text name for each colour, preferably from a teacher photograph. |
| `TBD_TEACHER_SERIES` | The activity series (order and exact wording) as it should appear in the app, from the textbook in each medium. |
| `TBD_TEACHER_DISP` | Concentrations, volumes, temperature and metal form for Fe with CuSO4 and Cu with FeSO4, and the approved conclusion about relative position. |
| `TBD_TEACHER_NA` | Whether sodium practicals are limited to the English/Sinhala caution or omitted more widely, as the Tamil page suggests, and the on-screen wording in each language. |
| `TBD_TEACHER_INPUTS` | The signed-off chemical and apparatus inventory, reconciling the short English/Sinhala quality-input lists with the fuller Tamil list and the lesson instructions. |
| `TBD_TEACHER_USES` | Approved uses of the activity series, in all three languages, and how much extraction-method text (if any) appears on the uses screen. |
| `TBD_TEACHER_SAFETY` | Safety-card wording per language, including the guide’s sodium caution and any extra reviewer cautions, labelled as review additions. |
| `TBD_TEACHER_ITEMS` | Final self-check items, options, accepted answers and any marks scheme, written after observations and the series are approved. |
| `TBD_LANGUAGE` | Remaining UI strings in Sinhala and Tamil, aligned with the NIE guides, the textbook and official glossaries. |

---

## 10. Engineering handoff for NEXUS

Turn the following into tasks. This experiment is approved for the pilot but is not the first to build (rate of reaction is first). Block release on chemistry sign-off (MET-11). Until the teacher pack exists, implement the shell, the sodium lock, and a clearly labelled stub for observations.

1. Add a Metals experiment in the shared lab engine: 2D bench, metal–condition selector, observation table, language switch.
2. Implement the four practical activities (air comparison; air / water / acid grid; series ranking; two displacement runs) from a data file. No hard-coded observations or series order in code.
3. Enforce the sodium lock (no Na + acid, no Na + hot water) as a product rule taken from the guide, configurable if `TBD_TEACHER_NA` later widens it.
4. Series-ranking control that compares the student’s order with the signed-off series only.
5. Safety card, simulation note, and assistive-technology announcement of blocked combinations.
6. Self-check item engine loaded from a reviewed question file.
7. String catalogue for the keys in section 6, with font and layout checks at 360 px in all three languages.
8. Offline cache of this experiment inside the existing PWA budget; airplane-mode test.
9. Accessibility pass on the grid, blocked states, ranking control and TalkBack for one allowed run.
10. Content-pipeline hook: unsigned versions cannot be in a release build. Handover note lists every open `TBD_TEACHER`.

**Out of scope for this experiment:** gas preparation (experiment b), a full reaction-types or equation-balancing lab, blast-furnace or gold-extraction simulations, accounts, video, 3D, and any copied OLabs assets. Do not copy apparatus art or procedure text from other virtual labs.
