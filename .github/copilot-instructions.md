# GitHub Copilot Instructions

Follow the repository-wide [`AGENTS.md`](../AGENTS.md) and [`.agent/README.md`](../.agent/README.md).

## Start here

1. Read [`.agent/context/README.md`](../.agent/context/README.md), `CURRENT_STATE.md`, `ACTIVE_TASKS.md`, and `NEXT_STEPS.md`.
2. Inspect actual source files before relying on context claims.
3. Explicitly select and read relevant skills from [`.agent/skills/README.md`](../.agent/skills/README.md) (skills are not auto-loaded).
4. Treat [`requirements/`](../requirements/README.md) as the product specification and [`.agent/context/`](../.agent/context/README.md) as current verified state.

## Key rules

- Keep `packages/core/` framework-independent; keep React and Vue 3 implementations native under `packages/components/<name>/{react,vue3}/`.
- Author styles in SCSS (`.fu-*`, `--fu-*`) and never require Sass or Tailwind from consumers.
- Keep showcase previews importing production components from `packages/components/`.
- Update `.agent/context/` and add a dated `.agent/context/changes/*.md` record for every meaningful change.
- Report exact validation results; never claim unrun checks passed or planned features are implemented.
