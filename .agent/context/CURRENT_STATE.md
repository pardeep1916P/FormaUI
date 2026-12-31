# Current State

**Updated:** 2026-12-31  
**Live demo:** `https://pardeep1916p.github.io/FormaUI/` (base path fixed to `/FormaUI/`; live HTML & CSS HTTP 200 confirmed prior to `fb1722a`..`93b967e`; live check after `93b967e` pending).

## What is implemented and verified

- **Agent ecosystem (`.agent/`):** `instructions/`, **17 `skills/`** (added `svelte-development`, `angular-development`, `solid-development`, `npm-packaging`, `verification-and-recovery`), `workflows/`, `verification/` (foundation checklist, SSR/a11y matrix, rollback/recovery runbook), zero-duplication pointer indexes (`requirements/README.md`, `decisions/README.md`), and `context/` with ADRs `0001`–`0007`.
- **Requirements & roadmap (`requirements/`):** Canonical `00-project-overview` through `10-governance` hierarchy, including new [`ROADMAP.md`](../../requirements/00-project-overview/ROADMAP.md) (Milestones 0–8), [`DISTRIBUTION_ARCHITECTURE.md`](../../requirements/02-architecture/DISTRIBUTION_ARCHITECTURE.md) (dual npm + CLI/registry from one canonical source), full phased framework matrix, component categories/template, token/reset/breakpoint/icon spec, and QA matrix.
- **Registry schemas & validator (Milestone 0):** Draft 2020-12 schemas at [`registry/schemas/component.schema.json`](../../registry/schemas/component.schema.json) and [`registry-index.schema.json`](../../registry/schemas/registry-index.schema.json), validated via [`scripts/validation/validate_registry.py`](../../scripts/validation/validate_registry.py) (with 8 in-memory valid/negative security self-checks) wired into `package.json` and `.github/workflows/ci.yml`.
- **Shared foundation (`packages/core/`):** Framework-independent TypeScript utilities, tokens, themes, constants, and SSR-safe focus helpers. Passes `tsc`.
- **Styling (`packages/styles/`):** Dart Sass (`sass@2.3.0`) compiles all 8 SCSS bundles (core tokens, Zinc monochrome light/dark themes, helpers, and 4 component stylesheets) cleanly to standalone CSS.
- **Initial four components (`packages/components/{button,input,checkbox,dialog}/`):** Native React 18/19 and Vue 3.5+ implementations visually adapted from shadcn/ui `new-york-v4` (MIT) with shared `spec/` and `common/`, optional `peerDependencies` (`react`, `vue`), `@types/react` devDependency, and compiled CSS. Passes `tsc`, ESLint, Prettier, and Astro SSR + client build.
- **Astro showcase (`apps/showcase/`):** Responsive shadcn/ui-inspired monochrome Zinc Astro `7.5.5` site targeting `https://pardeep1916p.github.io/FormaUI/`. Includes brand logo + favicon, sticky header, mobile drawer, sun/moon theme switcher, `HomeWorkbench` bento grid, `SearchDialog` (`Ctrl+K`/`Cmd+K`), 3-column `DocsLayout` with right-hand sticky TOC & scroll-spy, `PageActions` (Copy Page / Markdown / Coding Agent / ChatGPT / Claude / Perplexity / GitHub), Shiki dual-theme `CodeBlock`, 15 individual live React/Vue 3 examples with Lucide icons, tokens visualizer, and architecture page.
- **GitHub Workflows:** SHA-256-safe native `git clone --no-checkout` across `ci.yml`, `deploy-showcase.yml`, and `validate-context.yml`; `ci.yml` adds `pnpm validate:registry`.

## Remaining gaps

- Automated unit/contract tests (`vitest`, Testing Library), `@playwright/test`, `@axe-core/playwright`, `vue-tsc`, and framework/a11y ESLint plugins are **not yet installed** (queued as Milestone 2).
- `packages/components/*/common/classes.ts` still imports `../../../core/src` relatively (must switch to `@formaui/core` in Milestone 2 before thin npm shells / CLI source rewriting).
- Thin per-framework npm adapter shells (`packages/react`, `packages/vue`, later `svelte`, `angular`, `solid`, `preact`, `lit`), Turborepo (`turbo.json`), Changesets (`.changeset/`), `packages/cli`, `registry/manifests/`, `registry/generated/`, and `examples/*` are **not yet implemented**.
- Live Pages deployment verification after `93b967e` (and any new push) has not been re-run.
