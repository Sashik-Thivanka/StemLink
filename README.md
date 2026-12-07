# STEMLink

Free, accessible, offline-capable virtual chemistry lab for Sri Lankan Grade 10 O/L students (EXNI / Sysco LABS GLO community project). This repository currently holds **engineering workspace and documentation only**—no product application code yet.

**Licence:** [MIT](LICENSE) — Copyright 2026 EXNI (Sashik Thivanka).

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