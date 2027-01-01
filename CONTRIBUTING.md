# Contributing

FormaUI is an early-stage project; contributions should build the foundation without presenting planned features as available.

## Before changing code

1. Read [AGENTS.md](AGENTS.md), then the relevant [skill](.agent/skills/README.md), [context](.agent/context/README.md), and [requirement](requirements/README.md).
2. Inspect the current source, Git status, and history. Verify context claims against the repository.
3. Keep framework rendering in native component implementations and shared logic genuinely framework-independent.

## Development and validation

Use Node.js `>=22.23.4` and pnpm `12.31.0`. Run the relevant checks, normally:

```sh
pnpm lint
pnpm typecheck
pnpm validate:context
pnpm build
```

Do not add tests that merely pass without exercising behavior. For new functionality, add focused tests to the established category and document any validation that cannot run locally.

## Context and changes

Update applicable context files and add a dated `.agent/context/changes/YYYY-MM-DD-short-description.md` record in the same change. The record must include changed files, requirements affected, work completed, validation, and remaining work. Context-only changes are allowed but should still have a change record. Never claim an implementation or check without evidence.

## Pull requests

Explain the user-facing or architectural change, requirement links, checks run, and remaining work. Keep scope focused; do not include generated build artifacts, secrets, or unrelated formatting.
