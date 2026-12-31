# Repository Architecture

**Status: proposed** (current layout verified on disk; planned npm shells/examples/adapters clearly labeled)

## Purpose and scope

Define the canonical directory structure and ownership boundaries of the `FormaUI` pnpm monorepo. Do not create empty speculative packages ahead of their milestone.

## Current and target layout

```text
FormaUI/
  .agent/                        # Authoritative AI agent ecosystem (ADR 0001, ADR 0004)
    instructions/                # Repo-wide rules (architecture, coding, docs, security, contrib)
    skills/                      # 17 explicitly loaded operational SKILL.md playbooks
    context/                     # Verified state, tasks, component status, changes, handoffs, ADRs
    workflows/                   # Repeatable task playbooks
    verification/                # Verification gates, SSR/a11y matrix, rollback/recovery runbooks
    requirements/README.md       # Zero-duplication index -> ../../requirements/
    decisions/README.md          # Zero-duplication index -> ../context/decisions/
  .github/
    workflows/                   # CI, context validation, GitHub Pages deploy (SHA-256 safe)
    ISSUE_TEMPLATE/
    PULL_REQUEST_TEMPLATE.md
    copilot-instructions.md      # Thin pointer -> AGENTS.md & .agent/
    CODEOWNERS
  requirements/                  # Authoritative product requirements (00–10)
  apps/
    showcase/                    # Live Astro 7.5.5 docs & preview site (/FormaUI/)
    playground/                  # Reserved for multi-theme/regression sandbox (M7)
  packages/
    core/                        # @formaui/core — framework-independent TS foundation
    styles/                      # @formaui/styles — Dart Sass source & compiled CSS
    components/                  # Canonical component source (single source of truth, ADR 0005)
      button/                    #   spec/, common/, react/, vue3/, styles/, tests/
      input/                     #   (later M3: svelte/, angular/, solid/; M8: lit/)
      checkbox/
      dialog/
      select/                    # Deferred (spec exists; pending ADR 0008 spike)
    cli/                         # Reserved for forma / @forma-ui/cli (M5)
    # Planned thin npm packaging shells (M2/M3/M8 — NOT created yet, zero source duplication):
    # react/  vue/  svelte/  angular/  solid/  preact/  lit/
  registry/
    schemas/                     # Draft 2020-12 JSON Schemas (implemented M0)
    manifests/                   # Authored component manifests (M5)
    generated/                   # Reproducible registry outputs + SHA-256 hashes (M5)
  examples/                      # Consumer verification apps (M4: next, nuxt, sveltekit, astro, ...)
  tests/                         # Cross-package suites (contracts, cli, integration, visual, compatibility)
  scripts/
    context/validate_context.py  # Enforces .agent/context/ & change record completeness
    validation/validate_registry.py # Validates registry schemas, manifests & security fixtures
    build/                       # Reserved for token parity & packaging helpers (M1/M2)
    registry/                    # Reserved for registry artifact generator (M5)
  AGENTS.md                      # Thin cross-agent entry point -> .agent/
  README.md  CONTRIBUTING.md  CHANGELOG.md  LICENSE (Apache-2.0)
  package.json  pnpm-workspace.yaml  tsconfig.base.json  eslint.config.js  prettier.config.js
  .editorconfig  .gitignore  .npmrc  .prettierignore
```

## Package responsibility summary

| Directory / Package                     | Responsibility                                                                        | Must NOT contain                                             |
| --------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `packages/core/`                        | Pure TS tokens metadata, theme helpers, `cx()`, ID/ARIA, SSR-safe focus utils         | React, Vue, Svelte, Angular, Solid, or Astro imports         |
| `packages/styles/`                      | Dart Sass authoring (`--fu-*`, `.fu-*`), light/dark themes, standalone CSS output     | Bare element global resets; Tailwind dependencies            |
| `packages/components/<name>/`           | Sole canonical `spec/`, `common/`, `styles/`, `tests/`, and native framework adapters | Showcase demos, duplicated registry copies, docs site layout |
| `packages/{react,vue,...}/` _(planned)_ | Thin npm build/export shells re-exporting canonical component source                  | Hand-edited duplicate component implementations              |
| `packages/cli/` _(planned)_             | Source-first installer (`init`, `add`, `diff`, `update`)                              | Component source code; automatic remote script execution     |
| `registry/`                             | Schemas, authored metadata manifests, reproducible build outputs                      | Development component source; hand-edited `generated/`       |
| `apps/showcase/`                        | Astro docs site & interactive previews importing real `@formaui/*` packages           | Forked/duplicated component implementations                  |
| `examples/` _(planned)_                 | Minimal meta-framework & ecosystem consumer verification apps                         | Library source code                                          |
| `tests/`                                | Cross-package contract parity, CLI, integration, visual, compatibility suites         | Always-passing placeholder tests                             |
| `.agent/`                               | Instructions, skills, workflows, context, ADRs, verification runbooks                 | Product runtime code or secrets                              |

## Notes on avoiding monorepo bloat

- Do **not** split `packages/build-tools/` or `packages/testing/` prematurely; keep small scripts under `scripts/` until shared config complexity genuinely warrants a workspace package.
- Defer `turbo.json` and `.changeset/` until their milestone gates ([ADR 0006](../../.agent/context/decisions/0006-build-orchestration-and-release-tooling.md)).
- Existing `pnpm-workspace.yaml` globs: `apps/*`, `packages/*`, `packages/components/*`.

## Open questions

- Final public npm scope: `@formaui/*` vs. `@forma-ui/*` before Milestone 6 publish.
- Linked vs. independent Changesets versioning policy after `0.x`.

## Related documents

- [System architecture](SYSTEM_ARCHITECTURE.md)
- [Distribution architecture](DISTRIBUTION_ARCHITECTURE.md)
- [ADR 0001](../../.agent/context/decisions/0001-agent-directory-consolidation.md)
- [ADR 0004](../../.agent/context/decisions/0004-documentation-and-agent-layout.md)
- [ADR 0005](../../.agent/context/decisions/0005-dual-distribution-canonical-source.md)
