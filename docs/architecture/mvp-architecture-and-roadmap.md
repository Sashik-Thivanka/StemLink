# STEMLink: MVP architecture and roadmap

**Summary:** NEXUS (CTO) recommends a lightweight, offline-first 2D web app (PWA) built with TypeScript, Preact and SVG/Canvas, hosted as static files at zero cost, with no backend, no accounts and no AI in the MVP. Planning document—implementation follows CEO approval. Prepared 7 Dec 2026.

## Status / updates since 7 Dec

- **Product name** is **STEMLink** (temporary name was Pocket Lab).
- **Pilot scope** is now **Grade 10 O/L chemistry** with three CEO-approved practicals: **rate of reaction** (build first), then **metal reactivity and activity series**, then **gas preparation and tests** as screens/stubs only until a teacher supplies methods.
- This replaces the original physics/indicator experiment list in the MVP scope section below.
- **Licence:** MIT approved; **repository:** https://github.com/Sashik-Thivanka/StemLink
- **Hosting:** GitHub Pages only, at https://sashik-thivanka.github.io/StemLink/ . NEXUS chose GitHub Pages over Cloudflare Pages. See [deployment](../deployment.md).
- All reaction values remain **`TBD_TEACHER` placeholders in content files**, not in application code, until a qualified chemistry teacher signs off.

---

## Table of contents

- [Summary for ATLAS](#summary-for-atlas)
- [Context and assumptions](#context-and-assumptions)
- [Approaches compared](#approaches-compared)
- [Decision matrix](#decision-matrix)
- [Recommended architecture](#recommended-architecture)
- [Hosting and backend](#hosting-and-backend)
- [Accessibility and languages](#accessibility-and-languages)
- [AI features](#ai-features)
- [Children's privacy and security baseline](#childrens-privacy-and-security-baseline)
- [Repository, branching and standards](#repository-branching-and-standards)
- [MVP scope](#mvp-scope)
- [Roadmap](#roadmap)
- [Task breakdown](#task-breakdown)
- [Review gates](#review-gates)
- [Top technical risks](#top-technical-risks)
- [Decisions for CEO approval](#decisions-for-ceo-approval)
- [Sources](#sources)

## Summary for ATLAS

> **Recommendation:** Build STEMLink as an offline-capable 2D web app (PWA) in TypeScript with Preact, drawing experiments in SVG (and Canvas where needed), and serve it as static files from Cloudflare Pages free tier with GitHub Pages as a fallback. No backend, no logins and no personal data in the MVP; progress is saved only on the device. The AI lab assistant is deferred. The pilot is three Grade 10 chemistry practicals (see [MVP scope](#mvp-scope)) with WCAG 2.2 AA accessibility and English first, with Sinhala and Tamil built in from day one. Expected cost: zero.

| Lead | Title | Detail |
|------|-------|--------|
| Status | Workspace initialized | Public MIT repo and docs; product scaffold not started until CEO merges workspace PR and approves Phase 0. |
| Blocker | Teacher content | Chemistry values and methods remain `TBD_TEACHER` until sign-off; gas prep may stay stub-only until methods are supplied. |
| Timeline | About 14 weeks to a pilot beta (estimate) | Phase 0 setup (2 weeks), Phase 1 MVP (6 weeks), Phase 2 beta (6 weeks). Depends on subscription usage limits. |
| Main risks | Accessible simulations, translation quality, review independence | Biggest process risk: agents sharing one GitHub identity cannot formally review each other's PRs. |

## Context and assumptions

From ATLAS's transcript: EXNI has zero extra budget and runs on the existing SpaceXAI subscription. ATLAS's draft framework (D-002, D-004) says NEXUS joins once an MVP spec exists and no build starts until a brief is signed off. CEO approval on 7 Dec 2026 confirms STEMLink name, MIT licence, and the three chemistry pilot specs.

| Topic | What this plan uses | Basis |
|-------|---------------------|-------|
| Company and budget | EXNI; zero additional spend; existing SpaceXAI subscription; GitHub via connectors | Confirmed (CEO brief, ATLAS) |
| Org | ATLAS (COO) coordinates; NEXUS (CTO) leads FORGE, PIXEL and SENTRA; NOVA (CPO) owns requirements | Confirmed (CEO brief, ATLAS) |
| Target users | Secondary school students and teachers, Sri Lanka first | Confirmed for pilot (Grade 10 O/L) |
| Curriculum | Grade 10 O/L science chemistry practicals (CL 2.4, 2.5) for pilot | Confirmed (CEO 7 Dec 2026; NOVA specs) |
| Devices | Low-end Android phones (2–3 GB RAM, Chrome), school labs, patchy or metered data | Assumption |
| Languages | English, Sinhala and Tamil | Assumption (Sri Lanka focus) |
| Accessibility goal | WCAG 2.2 AA plus screen-reader and keyboard access inside experiments | Assumption based on "accessible" in the brief |
| Business model | Free for students; nothing to sell in the MVP | Assumption |

## Approaches compared

| Approach | Strengths | Weaknesses for STEMLink | Licence |
|----------|-----------|-------------------------|---------|
| Web 2D: SVG/Canvas with TypeScript (PixiJS optional) | Smallest downloads; SVG in the page for a11y; offline-friendly; AI agents know it well | No rich 3D apparatus; need a small simulation framework | Preact, PixiJS: MIT |
| SceneryStack (PhET's own framework) | Proven accessible toolkit: descriptions, voicing, keyboard, offline builds | Smaller community; steeper learning curve | MIT (npm v3.0.0) |
| Web 3D: Three.js, R3F, Babylon.js | Realistic benches | Poor screen-reader support; heavy on low-end phones | Three.js MIT; Babylon Apache-2.0 |
| Godot web export | Full engine | ~9 MB+ compressed before content; weak mobile web a11y | MIT |
| Unity WebGL | Asset ecosystem | Proprietary; large downloads; poor web a11y | Proprietary |
| Reuse PhET simulations | Research-backed; CC BY assets | Not our product; GPLv3 if we fork sim code | CC BY / GPLv3 mix |

| Physics/maths library | Use in STEMLink | Licence |
|-----------------------|-----------------|---------|
| Hand-written models (closed-form, simple integrators) | Default for MVP chemistry models; deterministic tests | Ours |
| Matter.js 0.20 | Only if a later experiment needs 2D rigid bodies | MIT |
| Rapier (WASM) | High performance if needed; adds weight | Apache-2.0 |
| cannon-es 0.20 | 3D: out of scope | MIT |

## Decision matrix

Scores 1–5 (5 is best); weights in brackets sum to 100. Weighted score out of 5.

| Option | Access. (25) | Low-end (20) | AI speed (20) | Cost (10) | Lock-in (10) | Maint. (15) | Score |
|--------|--------------|--------------|---------------|-----------|--------------|-------------|-------|
| Web 2D: TS + Preact + SVG/Canvas | 5 | 5 | 5 | 5 | 5 | 4 | **4.85** |
| SceneryStack | 5 | 4 | 3 | 5 | 4 | 3 | 4.00 |
| Reuse PhET only | 4 | 4 | 4 | 5 | 2 | 3 | 3.75 |
| Web 3D (Three.js / R3F / Babylon) | 2 | 2 | 4 | 5 | 4 | 3 | 3.05 |
| Godot web export | 1 | 2 | 2 | 5 | 3 | 3 | 2.30 |
| Unity WebGL | 1 | 1 | 2 | 4 | 1 | 2 | 1.65 |

Recommended: **Web 2D (4.85)**. "Reuse PhET only" makes STEMLink a portal, not a product. SceneryStack is runner-up: in Phase 0, FORGE spends 1–2 days testing it vs our own accessibility layer.

## Recommended architecture

```mermaid
flowchart LR
  user[Student or teacher]
  sw[Service worker]
  shell[App shell Preact TS]
  a11y[Accessibility layer]
  i18n[Language catalogues en si ta]
  exp[Experiment modules lazy]
  model[Simulation model TS]
  view[View SVG Canvas]
  idb[(IndexedDB local)]
  cdn[Static hosting]
  ci[GitHub Actions]
  user -->|opens| sw
  sw --> shell
  shell --> a11y
  shell --> i18n
  shell -->|lazy load| exp
  exp --> model
  exp --> view
  model -.->|descriptions| a11y
  shell --> idb
  ci -->|deploy after approval| cdn
  cdn -.->|first visit updates| sw
```

| Layer | Choice | Why |
|-------|--------|-----|
| Language | TypeScript (strict) | Catches mistakes; well understood by agents |
| UI | Preact 11 with Signals | Small bundle; React-compatible |
| Build | Vite + vite-plugin-pwa (Workbox) | Code-split per experiment; offline precache |
| Rendering | SVG apparatus; Canvas 2D when needed | Labels and focus on SVG |
| Simulation | Pure TypeScript per experiment | Unit-testable; data files for `TBD_TEACHER` content |
| Charts | In-house SVG plot + data table | Accessible alternative to charts |
| Storage | IndexedDB (`idb`), local only | No server or accounts |
| Fonts | Self-hosted Noto Sans, Sinhala, Tamil subsets | Offline trilingual text |

**Performance budgets (CI):** app shell under 150 KB compressed JS; each experiment under 100 KB; first load under 3 s on emulated slow 4G; Lighthouse performance and accessibility ≥ 90; ≥ 30 fps on low-end test device.

## Hosting and backend

| Option | Free tier (checked Dec 2026) | Lock-in and caveats | Verdict |
|--------|------------------------------|---------------------|---------|
| Cloudflare Pages | Unlimited static requests/bandwidth; 500 builds/mo; custom `_headers` | Needs free Cloudflare account (CEO) | **Primary** |
| GitHub Pages | 1 GB site; ~100 GB/mo bandwidth | No custom security headers | Fallback mirror |
| Netlify Free | 300 credits/mo; sites pause when exhausted | Traffic spike risk | Not chosen |
| No backend (local-first) | Fully offline MVP | None | **MVP choice** |
| Supabase Free | DB/auth free tier | Children's data if used | Deferred |
| Firebase Spark | Proprietary SDKs | High lock-in | Avoid |

CI on GitHub Actions is free for public repos.

## Accessibility and languages

| Requirement | How STEMLink meets it | How it is checked |
|-------------|----------------------|-------------------|
| WCAG 2.2 AA | Semantic HTML, contrast, targets, focus | axe-core in Playwright; Lighthouse ≥ 90 |
| Screen readers in experiments | Scene summary, labelled controls, live announcements (PhET-style) | NVDA, TalkBack each release |
| Keyboard / switch | Tab/arrows; no drag-only (WCAG 2.5.7) | Playwright keyboard journeys |
| Data and charts | Table + text summary per graph | Unit/visual tests |
| Motion and sound | `prefers-reduced-motion`; sound off by default | Tests with reduced motion |
| Sinhala and Tamil | JSON catalogues from day one; Noto fonts | Native-speaker review before ship |

> **Warning:** axe-core does not cover live simulation screen-reader experience; beta testing with visually impaired students is required.

## AI features

**Recommended now (zero cost)**

- Grok Build agents draft text and translations—always human-reviewed
- Hand-written hint trees in experiments; no runtime AI in MVP
- Hint UI designed so an assistant can plug in later

**Deferred until after MVP**

- Cloud LLM lab assistant (cost, privacy, CEO approval)
- Chrome Gemini Nano (desktop-only, heavy hardware)
- WebLLM on-device (too large for low-end phones)

## Children's privacy and security baseline

| Rule | What it means for STEMLink |
|------|----------------------------|
| Sri Lanka PDPA (2022, amended 2025) | Child under 16; processing duties from 1 Jan 2027; minimise collection |
| US COPPA (2026) | If US under-13s targeted, parental consent required |
| EU/UK GDPR Art. 8 / Age Appropriate Design | Privacy by default for children |
| Our approach | Collect nothing in MVP; progress on device only; later data needs PIA + CEO approval |

**Security steps**

1. **Secrets** — None in repo; scanning on; deploy tokens in GitHub Environments only  
2. **Supply chain** — Lockfile, Dependabot, pinned Actions, licence check  
3. **Code scanning** — CodeQL on PRs; TS strict; ESLint security  
4. **Browser hardening** — Strict CSP via `_headers`; HTTPS only  
5. **Access** — 2FA; protected `main`; production needs human approval  
6. **Disclosure** — `SECURITY.md`; SENTRA threat model in Phase 0  

## Repository, branching and standards

One repository (not a monorepo) for the static app.

```
stemlink/
├─ src/
│  ├─ app/            # shell, routing, settings, offline banner
│  ├─ core/           # sim loop, a11y announcer, keyboard map, i18n, storage
│  ├─ ui/             # accessible components
│  └─ experiments/
│     └─ rate-of-reaction/   # model, view, content data, strings, tests
├─ tests/e2e/         # Playwright + axe
├─ docs/              # requirements, architecture (this repo today)
├─ public/            # icons, fonts, manifest, _headers
└─ .github/           # workflows, CODEOWNERS, templates (Phase 0)
```

| Area | Standard |
|------|----------|
| Branching | Protected `main`; `feat/`, `fix/`, `chore/` branches; squash merge; tags `v0.x.y` |
| Pull requests | Small PRs; a11y checklist; reviewer ≠ author; CODEOWNERS for security/a11y |
| Required CI (Phase 0+) | Typecheck, lint, Vitest, Playwright, axe, Lighthouse, bundle size, CodeQL |
| Commits and docs | Conventional Commits; ADRs; README per experiment with science sources |
| Environments | PR previews; production from tagged release after CEO approval |

## MVP scope

**CEO-approved pilot (7 Dec 2026)** — replaces the original physics-first experiment list.

| Experiment | Subject | What students do | Build order / status |
|------------|---------|-------------------|----------------------|
| Rate of reaction | Chemistry CL 2.5 | Four factors (SA, TEMP, CONC, CAT); table and graph; self-check | **Build first** — [spec](../requirements/spec-rate-of-reaction.md) |
| Reactions of metals | Chemistry CL 2.4 | Air, water, acids; activity series; displacement | Second — [spec](../requirements/spec-metal-reactivity.md) |
| Gas preparation (H₂, O₂, CO₂) | Chemistry CL 2.4 | Prepare, collect, properties, tests, uses | Third — **stubs/screens until teacher supplies methods** — [spec](../requirements/spec-gas-preparation.md) |

Every shipped experiment includes: guided and free-play modes, results table, plot with table version, keyboard and screen-reader use, offline support, English first (Sinhala and Tamil per spec gates).

**In the MVP**

- Installable offline PWA  
- Three chemistry practicals as above  
- Accessibility settings (text size, contrast, reduced motion, sound)  
- Language switcher (en, si, ta)  
- Progress on device only  

**Explicitly out of scope**

- Accounts, teacher dashboards, backend analytics  
- AI lab assistant at runtime  
- 3D, game engines, VR/AR, native app stores  
- Payments, ads, multiplayer, user uploads  
- Full syllabus coverage and graded assessments  
- Copying OLabs or PhET sim code (links with attribution only if CEO approves N-11)  

## Roadmap

Durations are estimates and depend on subscription usage limits.

| Phase | Weeks | Milestones | Exit gate |
|-------|-------|------------|-----------|
| Phase 0: setup and spikes | 1–2 | Repo scaffold, CI, branch protection, ADRs; SceneryStack spike; a11y prototype; threat model | CEO approves architecture; SENTRA signs off CI baseline |
| Phase 1: MVP | 3–8 | Experiment template; rate of reaction full; metals; gas stubs; PWA; i18n path; budgets | CI green; SENTRA review; teacher science sign-off; CEO preview approval |
| Phase 2: beta pilot | 9–14 | Full trilingual review; gas methods if supplied; school pilot; privacy notice | CEO production deploy + pilot approval |
| Phase 3: later | 15+ | Teacher features, backend, AI study, more experiments | Separate CEO decisions |

### Task breakdown

| ID | Task | Owner | Model | Reviewer | Phase |
|----|------|-------|-------|----------|-------|
| T01 | ADRs, experiment interface, performance budgets | NEXUS | Grok 4.7 | SENTRA + CEO | 0 |
| T02 | Repo scaffold: Vite, Preact, TS, lint, Vitest, Playwright | FORGE | Composer 2.5 | SENTRA | 0 |
| T03 | CI, branch protection, CodeQL, Dependabot, previews | FORGE | Composer 2.5 | SENTRA | 0 |
| T04 | SceneryStack vs own a11y layer (1–2 days) | FORGE | Grok 4.7 | NEXUS + SENTRA | 0 |
| T05 | Threat model, security headers, privacy checklist | SENTRA | Grok 4.7 | NEXUS | 0 |
| T06 | Design system: tokens, Sinhala/Tamil type | PIXEL | Grok 4.7 | SENTRA | 0 |
| T07 | Accessible components: slider, table, plot, announcer | PIXEL | Composer 2.5 | SENTRA | 1 |
| T08 | Simulation core: loop, keyboard map, i18n, IndexedDB | FORGE | Grok 4.7 | SENTRA | 1 |
| T09 | Description pattern and strings | PIXEL | Grok 4.7 | SENTRA + teacher | 1 |
| T10 | Pilot experiments from template (RoR, metals, gas) | FORGE | Composer 2.5 | SENTRA + teacher | 1 |
| T11 | Chemistry model accuracy vs approved reference data | FORGE | Grok 4.7 | Human expert | 1 |
| T12 | Offline PWA, update prompt, install | FORGE | Composer 2.5 | SENTRA | 1 |
| T13 | E2E, axe, keyboard, Lighthouse | SENTRA | Composer 2.5 | FORGE | 1 |
| T14 | NVDA/TalkBack manual scripts | SENTRA | Composer 2.5 | Human tester | 1–2 |
| T15 | si/ta translations (AI draft, human review) | PIXEL | Composer 2.5 | Native speakers | 2 |
| T16 | Pilot fixes, release notes | FORGE | Composer 2.5 | SENTRA | 2 |
| T17 | Security and privacy review before release | SENTRA | Grok 4.7 | NEXUS + CEO | 2 |

### Review gates

1. **G0, scope:** CEO approves plan before product build (workspace PR is docs-only).  
2. **G1, architecture:** ADRs reviewed by SENTRA, approved by CEO; NEXUS does not approve own ADRs.  
3. **G2, every PR:** Author does not self-approve; CI passes; core/CI/security need SENTRA + human.  
4. **G3, experiment done:** SENTRA a11y/security pass; teacher confirms science and content version.  
5. **G4, release:** Production deploy only after CEO approval; no agent deploys to production.  
6. **G5, data or AI:** Personal data, backend, or AI features need privacy review and CEO decision.  

## Top technical risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| Teacher content not signed off | Wrong or unsafe chemistry in UI | `TBD_TEACHER` in data files; ROR/MET/GAS gates; no release without sign-off record |
| One GitHub identity for all agents | Cannot formalise independent PR review | CEO reviews protected paths; optional bot account for SENTRA (N-08) |
| Screen-reader simulations | Misses accessibility promise | PhET-style descriptions from day one; beta with real users |
| Sinhala and Tamil quality | Wrong science text | AI draft only; native-speaker teachers |
| AI-written science errors | Teacher distrust | Deterministic models + tests vs approved data; gate G3 |
| Slow on low-end phones | Excludes users | CI budgets; SVG first; real device tests |
| Subscription limits | Timeline slips | Composer for routine work; small PRs |
| Free-tier hosting changes | Downtime | Static files; GitHub Pages fallback |
| GPLv3 PhET code | Licence conflict | No sim code fork; attribution links only |
| Scope creep (3D, AI, accounts) | Delays MVP | Out-of-scope list; CEO via ATLAS |

## Decisions for CEO approval

| ID | Decision | NEXUS recommends |
|----|----------|------------------|
| N-01 | Target users, curriculum, countries | Sri Lankan Grade 10 O/L chemistry pilot confirmed; expand later via NOVA |
| N-02 | Stack: 2D PWA (TS, Preact, SVG/Canvas) | Approve |
| N-03 | Public repo and licence | **Approved:** public MIT (7 Dec 2026) |
| N-04 | Hosting: Cloudflare Pages + GitHub Pages fallback | **Updated:** GitHub Pages only, at https://sashik-thivanka.github.io/StemLink/ . Cloudflare Pages is not used. |
| N-05 | No backend, accounts, or personal data in MVP | Approve |
| N-06 | Defer AI lab assistant | Approve |
| N-07 | MVP experiments and languages | **Updated:** three chemistry practicals (RoR, metals, gas stubs); en first, si/ta per spec gates |
| N-08 | Independent review (one GitHub identity) | CEO approves protected PRs and production; optional SENTRA bot account |
| N-09 | Volunteer reviewers (teacher, si/ta, screen-reader users) | Approve search; ATLAS coordinates |
| N-10 | Accessibility target | WCAG 2.2 AA + in-experiment screen-reader and keyboard |
| N-11 | Link curated PhET sims as extra material | Links + attribution only; no PhET branding |

## Sources

- [PhET Software Agreement (CC BY 4.0, GPLv3, MIT)](https://phet-dev.colorado.edu/license.html)  
- [SceneryStack](https://scenerystack.org/)  
- [PhET accessibility (Perkins)](https://www.perkins.org/resource/phet-accessible-simulations-physics-and-more/)  
- [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/)  
- [Cloudflare Pages product](https://www.cloudflare.com/en-gb/products/pages/)  
- [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)  
- [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)  
- [Netlify credit-based plans](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/)  
- [Supabase pricing](https://supabase.com/pricing)  
- [Firestore quotas](https://firebase.google.com/docs/firestore/quotas)  
- [Godot 4.5 web export](https://docs.godotengine.org/en/4.5/tutorials/export/exporting_for_web.html)  
- [Godot web export sizes](https://mekaigames.com/devlog/godot-4-web-export-itch-io)  
- [Chrome built-in AI](https://developer.chrome.com/docs/ai/get-started)  
- [WebLLM](https://github.com/mlc-ai/web-llm)  
- [Sri Lanka DPA background](http://www.dpa.gov.lk/Background)  
- [PDPA Amendment Act 22 of 2025](https://www.parliament.lk/uploads/acts/gbills/english/6384.pdf)  
- [Sri Lanka PDPA child age](https://globaldatarules.com/country/LK)  
- [Amended COPPA Rule](https://www.federalregister.gov/documents/full_text/html/2025/04/22/2025-05904.html)  
- [COPPA in effect (Finnegan)](https://www.finnegan.com/en/insights/articles/coppas-amended-rule-is-now-in-full-effect-what-operators-need-to-know.html)  
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)  
- [Rapier.js licence](https://github.com/dimforge/rapier.js/blob/master/LICENSE)  
- [Matter.js](https://github.com/liabru/matter-js/)  
- [Babylon.js licence](https://github.com/BabylonJS/Babylon.js/blob/master/license.md)  