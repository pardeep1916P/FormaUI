# Repository foundation

> Migrated verbatim from legacy `context/changes/2026-12-30-repository-foundation.md` during `.agent/` consolidation.

## Changed files

- Root: `AGENTS.md`, `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `package.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`, `tsconfig.base.json`, `eslint.config.js`, `prettier.config.js`, `.editorconfig`, `.gitignore`, `.npmrc`, `.prettierignore`.
- `.agents/README.md`; `.github/` Copilot guidance, instructions, issue/PR templates, CODEOWNERS, and three workflows.
- `apps/showcase/` Astro app and `apps/playground/README.md`.
- `context/`, `requirements/`, and `skills/` documentation; `scripts/context/validate_context.py`.
- `packages/`, `registry/`, `examples/`, and `tests/` boundary documentation.

## Requirements affected

Repository scaffolding, agent instructions, persistent context, requirement hierarchy, initial showcase, workspace tooling, CI, and Pages deployment.

## Work completed

Established documentation and planned boundaries without adding production components, a complete CLI, or registry implementation. Added a minimal static Astro homepage and context-validation workflow.

## Validation performed

- `pnpm install` — completed and generated the workspace lockfile.
- `pnpm install --frozen-lockfile` — passed.
- `pnpm lint` — ESLint and Prettier passed.
- `pnpm typecheck` — Astro reported 0 errors, 0 warnings, and 0 hints.
- `pnpm validate:context` — passed with one change record.
- `pnpm build` — built one static Astro page.
- Parsed all package/TypeScript JSON files and checked local Markdown links — passed.

## Remaining work

Review the proposed requirements and confirm the Pages deployment in GitHub Actions and repository settings. No product components, CLI, registry implementation, or product test suite has been added.
