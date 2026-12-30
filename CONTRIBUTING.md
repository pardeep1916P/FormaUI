# Contributing

Thank you for contributing to FormaUI. Keep product requirements, agent rules, current context, source code, and showcase previews clearly separated.

## Before changing code

1. Read [`AGENTS.md`](AGENTS.md) and [`.agent/README.md`](.agent/README.md).
2. Read [`.agent/context/README.md`](.agent/context/README.md) (`CURRENT_STATE.md`, `ACTIVE_TASKS.md`, `NEXT_STEPS.md`).
3. Explicitly load relevant skills from [`.agent/skills/README.md`](.agent/skills/README.md) and review the matching playbook in [`.agent/workflows/README.md`](.agent/workflows/README.md).
4. Inspect relevant requirements under [`requirements/`](requirements/README.md) and verify context claims against actual source files.

## Architecture conventions

- Keep `packages/core/` strictly framework-independent.
- Author styling in SCSS (`.fu-*`, `--fu-*`) and never require Sass or Tailwind from consumers.
- Keep React and Vue 3 implementations native inside `packages/components/<name>/{react,vue3}/`.
- Keep showcase previews under `apps/showcase/src/previews/` importing real production components.
- Record provenance and license attribution whenever adapting open-source code.

## Validation

Use Node.js `>=22.23.4` and pnpm `12.31.0`:

```sh
pnpm lint
pnpm typecheck
pnpm validate:context
pnpm build
```

Do not add always-passing placeholder tests. Report exact command outcomes and clearly label any check that could not be executed.

## Context and change records

Update affected `.agent/context/` files and add a dated record under `.agent/context/changes/YYYY-MM-DD-short-description.md` containing **Changed files**, **Requirements affected**, **Work completed**, **Validation performed**, and **Remaining work**. Do not include a commit's own full SHA inside the same commit.

## Pull requests

Complete [`.github/PULL_REQUEST_TEMPLATE.md`](.github/PULL_REQUEST_TEMPLATE.md) with requirement links, compatibility notes, checks run, and remaining work.
