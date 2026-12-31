# ADR 0006: Build Orchestration, Docs Platform, CLI, and Release Tooling

- **Status:** Proposed
- **Date:** 2026-12-31
- **Related requirements:** [`requirements/02-architecture/SYSTEM_ARCHITECTURE.md`](../../../requirements/02-architecture/SYSTEM_ARCHITECTURE.md), [`requirements/07-showcase/WEBSITE_REQUIREMENTS.md`](../../../requirements/07-showcase/WEBSITE_REQUIREMENTS.md), [`requirements/10-governance/RELEASE_PROCESS.md`](../../../requirements/10-governance/RELEASE_PROCESS.md)

## Context

The Universal UI architecture evaluation examined Turborepo, Vite + library bundlers, CLI libraries, VitePress vs. Next.js vs. Astro for documentation, Storybook, Vitest, Playwright, axe-core, GitHub Actions, and Changesets.

## Problem

Adopting every proposed tool immediately would add unnecessary dependencies, root configuration churn, and multi-framework maintenance drag before FormaUI even has automated unit tests or publishable npm packages.

## Options

1. Install Turborepo, Storybook, Changesets, VitePress/Next.js, and all bundlers immediately in Milestone 0.
2. Evaluate each tool against current repository maturity, multi-framework requirements, and maintenance cost; adopt only what pays off at each milestone.

## Decision

Adopt **Option 2** with these specific choices:

- **Documentation site — Keep Astro (`apps/showcase/`, already live):** Rejected VitePress (Vue-centric; awkward for first-class React/Svelte/Solid/Angular live islands) and custom Next.js (React-centric; heavier JS payload, weaker multi-framework islands). Astro already ships zero-JS-by-default docs, official React/Vue/Svelte/Solid/Preact/Lit integrations, Shiki dual-theme highlighting, search, TOC, Copy Page/Markdown, and GitHub Pages output at `https://pardeep1916p.github.io/FormaUI/`.
- **Turborepo — Defer until Milestone 2/3:** Current `pnpm build` runs 2 tasks (`build:styles` + `build:showcase`) in ~7.2s. Add `turbo.json` only once >=4 compiled packages (`core`, `styles`, `react`, `vue`, `cli`, `registry`) run parallel `build`/`typecheck`/`test` graphs.
- **Per-framework library bundlers:** Match each ecosystem's standard tool rather than forcing one generic bundler (`tsdown` or `tsc` for pure TS/CLI/React/Solid/Preact/Lit; Vite library mode + `vue-tsc` for Vue 3; `@sveltejs/package` for Svelte 5; `ng-packagr` for Angular). Verify `typescript@6.0.3` compatibility before pinning versions.
- **CLI library — Commander + optional `@clack/prompts`:** Predictable subcommands/flags, non-interactive CI mode (`--yes`, `--json`), tiny dependency footprint.
- **Testing & a11y — Vitest + Testing Library + Playwright + `@axe-core/playwright`:** Adopt in Milestone 2.
- **Storybook — Optional, deferred:** Avoid duplicating interactive previews across 5 frameworks while Astro serves live production previews. Re-evaluate only for complex stateful widgets (Data Table, Calendar, Combobox).
- **Changesets — Adopt in Milestone 5/6:** Configure right before first public npm publish (keeping `private: true` packages safe until ready).
- **CI/CD — GitHub Actions (already active):** Keep the SHA-256-safe native `git clone --no-checkout` step across all workflows because `pardeep1916P/FormaUI` uses SHA-256 Git object format.

## Consequences

- **Positive:** Lean root repository, zero premature tooling churn, best-in-class framework-native packaging, and preserves the working live Astro showcase.
- **Negative:** Requires re-evaluating `turbo.json`, `typescript@6.0.3` plugin compatibility, and `@changesets/cli` setup at their designated milestone gates.
