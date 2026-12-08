# STEMLink

Free, accessible, offline-capable virtual chemistry lab for Sri Lankan Grade 10 O/L students (EXNI / Sysco LABS GLO community project).

The app is a minimal offline shell (Vite, Preact, TypeScript). Practicals are not implemented yet. After a deploy from `main`, the site is https://sashik-thivanka.github.io/StemLink/ — see [docs/deployment.md](docs/deployment.md).

**Licence:** [MIT](LICENSE) — Copyright 2026 EXNI (Sashik Thivanka).

## Run locally

Node.js 22.12 or newer.

```bash
npm ci
npm run dev
```

Open http://127.0.0.1:5173/StemLink/ . To check the production build and service worker:

```bash
npm run build
npm run preview
```

Open http://127.0.0.1:4173/StemLink/ .

## Reporting line

- **NEXUS** (CTO, coordinating agent—not a `.cursor/agents/` file) directs **FORGE** (engineering), **PIXEL** (UI/frontend), and **SENTRA** (independent QA and security).
- Product requirements are owned by **NOVA** (CPO). Operations coordination is **ATLAS** (COO). The CEO approves scope, `main` merges, and production deploys.

## Invoking project subagents

Use slash commands or natural language:

| Subagent | Command / phrasing | Role |
|----------|------------------|------|
| FORGE | `/forge` or “Use the forge subagent to …” | Application logic, simulations, tests, integrations |
| PIXEL | `/pixel` or “Use the pixel subagent to …” | Accessible UI, visualizations, i18n, frontend |
| SENTRA | `/sentra` or “Use the sentra subagent to …” | Read-only review of changes, science, security, acceptance criteria |

NEXUS delegates from each agent file's `description`. Built-in Task types (`explore`, `generalPurpose`, etc.) are separate from these three files.

## Documentation

See [docs/README.md](docs/README.md) for the documentation index.

## Policies

Engineering policies, approval gates, and agent rules: [AGENTS.md](AGENTS.md).