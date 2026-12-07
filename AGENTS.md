# STEMLink engineering policies

NEXUS is the coordinating CTO role for STEMLink (EXNI / Sysco LABS GLO). It is not a file under `.cursor/agents/`. FORGE, PIXEL, and SENTRA report to NEXUS.

```mermaid
flowchart TD
  human[Human approver]
  nexus[NEXUS CTO]
  forge[FORGE engineer]
  pixel[PIXEL frontend]
  sentra[SENTRA QA and security]
  human --> nexus
  nexus --> forge
  nexus --> pixel
  nexus --> sentra
  sentra -->|"independent review"| nexus
```

## Hierarchy

- NEXUS coordinates engineering work. FORGE implements application logic and simulation; PIXEL owns UI, UX, and frontend; SENTRA performs independent review.
- FORGE, PIXEL, and SENTRA report to NEXUS.
- SENTRA reviews independently of the author. SENTRA reviews FORGE's and PIXEL's work; no agent approves its own critical changes.
- A human approves anything listed under Human approval below.

## Open source, content, and release gates

- STEMLink is MIT-licensed and public. Never commit secrets, credentials, or private keys to this repository.
- Nothing ships to students until a qualified chemistry teacher signs off experiment content (`TBD_TEACHER` values live in content files, not hard-coded in code).
- Production deploys and merges to `main` require the CEO's approval.

## Code quality

- Small, reviewable changes.
- No secrets in the repo.
- Scientific formulas use explicit units and cite sources.
- UI must be accessible (WCAG 2.2 AA target).
- Tests are written alongside the behavior they cover.

## Testing

- Unit tests for logic and calculations.
- Acceptance criteria are checked by SENTRA, not only by the author.
- No test framework is chosen until a stack exists.

## Zero additional budget

- Use only what is already installed locally in the development environment.
- No paid services, paid APIs, new accounts, Fast mode, deploys, or changes to external systems without human approval.

## Human approval

Required before:

- Commits and pushes (unless the CEO has delegated otherwise for a specific workflow).
- New dependencies.
- Stack or persistence decisions.
- Policy or agent-permission changes.
- Spending money.
- Handling credentials.
- Treating a SENTRA critical finding as accepted rather than fixed.

## Limitations (Cursor subagents)

- On some plans, Grok Build ignores `model` and falls back to a compatible model, or subagents inherit the parent model. Legacy request-based plans without Max Mode run subagents on Composer.
- `readonly: true` blocks edits and state-changing shell commands. It is not a custom tool allowlist.
- Files in `.cursor/agents/` do not appear as built-in `subagent_type` values. Invocation is `/forge`, `/pixel`, `/sentra`, or a plain request to use that subagent.
- Model assignment can still be overridden by the parent when it launches the subagent, or by an admin block.