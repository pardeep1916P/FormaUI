# FormaUI Agent Entry Point

FormaUI is an open-source, source-first, multi-framework UI design system targeting native **React** and **Vue 3** implementations with shared framework-independent foundations.

All repository-local agent instructions, skills, workflows, and persistent context live under **[`.agent/`](.agent/README.md)**.

## Mandatory start-up

Coding agents do **not** automatically discover `.agent/skills/`. Before modifying files:

1. Read [`.agent/README.md`](.agent/README.md).
2. Read [`.agent/context/README.md`](.agent/context/README.md), [`CURRENT_STATE.md`](.agent/context/CURRENT_STATE.md), [`ACTIVE_TASKS.md`](.agent/context/ACTIVE_TASKS.md), and [`NEXT_STEPS.md`](.agent/context/NEXT_STEPS.md).
3. Read relevant product requirements under [`requirements/`](requirements/README.md).
4. Explicitly select and read the relevant skill(s) from [`.agent/skills/README.md`](.agent/skills/README.md).
5. Verify context claims against actual source files before editing.

## Non-negotiable boundaries

- `requirements/` — authoritative product requirements.
- `.agent/` — authoritative agent instructions, skills, workflows, and context.
- `packages/core/` — framework-independent foundation (zero React/Vue imports).
- `packages/styles/` — SCSS authoring and standalone CSS distribution (no consumer Sass/Tailwind requirement).
- `packages/components/<name>/` — native React and Vue 3 implementations (`button`, `input`, `checkbox`, `dialog`).
- `apps/showcase/src/previews/` — demonstrations importing production components (never duplicates).

## Closing workflow

Update affected files under `.agent/context/` and add a dated change record under `.agent/context/changes/` before committing. Run existing checks (`pnpm lint`, `pnpm typecheck`, `pnpm validate:context`, `pnpm build`) when execution is allowed, and report exact verified vs. unrun status. See [`.github/copilot-instructions.md`](.github/copilot-instructions.md) for Copilot-specific entry guidance.
