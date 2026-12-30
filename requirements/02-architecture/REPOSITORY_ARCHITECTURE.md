# Repository Architecture

**Status: proposed** (structure implemented on disk; legacy redirect stubs pending manual cleanup)

> Replaces legacy `REPOSITORY_STRUCTURE.md`.

## Purpose and scope

Define the canonical directory layout of the `forma-ui` pnpm monorepo.

## Directory layout

```text
forma-ui/
  .agent/                  # Authoritative agent instructions, skills, workflows, context
    instructions/
    skills/
    context/
    workflows/
  .github/                 # Copilot entry point, workflows, PR/issue templates, CODEOWNERS
  requirements/            # Authoritative product requirements (00–10)
  apps/
    showcase/              # Astro public showcase & docs site (/forma-ui/)
    playground/            # Reserved for future consumer playground
  packages/
    core/                  # Framework-independent TypeScript foundation
    styles/                # SCSS source & standalone CSS distribution
    components/            # Initial components: button, input, checkbox, dialog (select deferred)
    cli/                   # Reserved boundary for future @forma-ui/cli
  registry/
    schemas/               # Future JSON Schemas
    manifests/             # Future authored source manifests
    generated/             # Future reproducible generated artifacts
  examples/                # Reserved for React & Vue 3 consumer examples
  tests/                   # Cross-package tests (contracts, cli, integration, visual, compatibility)
  scripts/                 # Maintained automation (context validator)
  AGENTS.md                # Lightweight cross-agent entry point -> .agent/
  README.md                # Project overview and quick start
  CONTRIBUTING.md          # Contributor workflow
  LICENSE                  # Apache-2.0
  CHANGELOG.md             # Notable unreleased/released changes
  package.json
  pnpm-workspace.yaml
  tsconfig.base.json
  eslint.config.js
  prettier.config.js
  .editorconfig
  .gitignore
  .npmrc
```

## Constraints

- One authoritative home per artifact; no duplicate `context/` or `skills/` trees.
- Avoid empty placeholder files; every file must carry clear responsibility.
- Workspace globs in `pnpm-workspace.yaml` cover `apps/*`, `packages/*`, and `packages/components/*`.

## Open questions

- Independent per-component package versions vs. coordinated monorepo versioning before public npm publishing.
- Whether `@formaui/*` internal scope remains or aligns with `@forma-ui/*` before publishing.

## Related documents

- [System architecture](SYSTEM_ARCHITECTURE.md)
- [ADR 0001](../../.agent/context/decisions/0001-agent-directory-consolidation.md)
- [`.agent/instructions/architecture-rules.md`](../../.agent/instructions/architecture-rules.md)
