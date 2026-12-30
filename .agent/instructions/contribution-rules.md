# Contribution Rules

## Expected workflow

1. Start from [`AGENTS.md`](../../AGENTS.md) and `.agent/README.md`.
2. Read the active context files and relevant requirements before editing.
3. Explicitly load relevant skills from [`.agent/skills/README.md`](../skills/README.md).
4. Follow the matching playbook in [`.agent/workflows/README.md`](../workflows/README.md).
5. Keep changes tightly scoped to the requested task; do not bundle unrelated refactoring or speculative features.

## Quality gates

When execution is permitted in the environment, run the applicable checks before completing work:

- `pnpm lint`
- `pnpm typecheck`
- `pnpm validate:context`
- `pnpm build`
- Relevant unit, contract, accessibility, and browser tests (once configured)

Report exact commands and outputs. If a check could not be run, explicitly state why and mark validation as **Not run / Pending**.

## Context and change records

Every meaningful repository change must include:

- Updated relevant `.agent/context/` files (`CURRENT_STATE.md`, `PROJECT_STATUS.md`, `ACTIVE_TASKS.md`, `NEXT_STEPS.md`, `ARCHITECTURE_SNAPSHOT.md`, `COMPONENT_STATUS.md`, `KNOWN_ISSUES.md`).
- A new or updated chronological record in `.agent/context/changes/YYYY-MM-DD-short-description.md` containing the five validator-required headings:
  1. `## Changed files`
  2. `## Requirements affected`
  3. `## Work completed`
  4. `## Validation performed`
  5. `## Remaining work`
- Do not record a commit's own full SHA inside the same commit.

## Licensing and provenance

- All original contributions are licensed under Apache-2.0 (see [`LICENSE`](../../LICENSE)).
- Any code adapted from external open-source projects (for example shadcn/ui or shadcn-vue) must preserve attribution, license notices, and provenance records in the component README and change record.

## Pull requests

Use [`.github/PULL_REQUEST_TEMPLATE.md`](../../.github/PULL_REQUEST_TEMPLATE.md) and link affected requirements, note framework compatibility impacts, list checks actually run, and call out remaining work.
