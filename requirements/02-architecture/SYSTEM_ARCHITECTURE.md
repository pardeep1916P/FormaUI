# System Architecture

**Status: proposed** (core, styles, 4 React/Vue 3 components, and Astro showcase implemented and build/type/lint verified; runtime tests, npm adapter shells, CLI, and registry pending)

## Purpose and scope

Define FormaUI's universal, multi-framework, dual-distribution (npm + CLI/registry) system architecture, technology-stack evaluation, and non-functional constraints.

## Architectural layers

1. **Shared core (`packages/core/`):** Pure TypeScript token names/metadata, theme helpers, `cx()`, deterministic ID/ARIA helpers, constants, and SSR-safe focus utilities. Zero framework imports.
2. **Styling system (`packages/styles/`):** Modular Dart Sass (`sass@2.3.0`) authoring semantic `--fu-*` CSS custom properties, `.fu-*` BEM scoping, light/dark themes, and helpers, compiled to standalone CSS requiring neither Sass nor Tailwind CSS.
3. **Canonical component source (`packages/components/<name>/`):** Single source of truth per component separating `spec/` (contracts), `common/` (pure class/ARIA builders), native framework adapters (`react/`, `vue3/`, later `svelte/`, `angular/`, `solid/`, `preact/`, `lit/`), `styles/` (SCSS → compiled CSS), and `tests/`.
4. **Dual distribution layers (derived, zero duplication — [ADR 0005](../../.agent/context/decisions/0005-dual-distribution-canonical-source.md)):**
   - **npm distribution (planned M2+):** Thin per-framework adapter shells (`packages/react/`, `packages/vue/`, later `svelte/`, `angular/`, `solid/`, `lit/`) bundling canonical component source into ESM + `.d.ts` + subpath exports.
   - **CLI & registry distribution (planned M5):** `registry/schemas/` (Draft 2020-12 JSON Schemas), `registry/manifests/` (authored metadata), `registry/generated/` (deterministic outputs + SHA-256 hashes), and `packages/cli/` (`forma` installer).
5. **Documentation & showcase (`apps/showcase/`):** Static Astro `7.5.5` site (`https://pardeep1916p.github.io/FormaUI/`) with framework islands, Shiki dual-theme highlighting, search, right-hand TOC, Copy Page / Markdown export, light/dark theme toggle, and production-backed previews.

## Dependency direction

```text
packages/core        <-- packages/components/*/common & native adapters
packages/styles      <-- packages/components/*/styles (SCSS abstracts/tokens)
packages/components  <-- packages/{react,vue,svelte,angular,solid,lit} (planned build shells)
packages/components  --> registry/generated (planned reproducible generator)
registry/generated   <-- packages/cli (planned source-first installer)
packages/components  <-- apps/showcase/src/previews/* & examples/*
```

Reverse dependencies are prohibited (e.g., `packages/core` must never import framework packages, components, or apps).

## Technology stack evaluation

| Area                     | Selected / Evaluated                        | Decision                    | Rationale & Trade-offs                                                                                                                                                                                         |
| ------------------------ | ------------------------------------------- | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Language                 | TypeScript (`6.0.3` installed)              | **Adopted**                 | Strict types across core, contracts, adapters, CLI. Risk: verify `vue-tsc`, bundlers, and Angular compiler compatibility with TS 6 before pinning downstream tools.                                            |
| Styling                  | Dart Sass (`2.3.0`) + CSS custom properties | **Adopted**                 | Authoring ergonomics in SCSS; consumers receive zero-Sass, zero-Tailwind compiled CSS themed at runtime via `--fu-*` and `data-fu-theme`.                                                                      |
| Package manager          | pnpm (`12.31.0` installed)                  | **Adopted**                 | Strict isolation, workspace protocol, `allowBuilds` supply-chain guard.                                                                                                                                        |
| Monorepo orchestrator    | Turborepo                                   | **Deferred (M2/M3)**        | Current build runs 2 tasks in ~7.2s. Add `turbo.json` once >=4 compiled packages benefit from task-graph caching ([ADR 0006](../../.agent/context/decisions/0006-build-orchestration-and-release-tooling.md)). |
| Library bundling         | Per-framework native tools                  | **Planned (M2/M3)**         | `tsdown`/Vite + `tsc` (TS/React/Solid/Preact/Lit), Vite + `vue-tsc` (Vue 3), `@sveltejs/package` (Svelte 5), `ng-packagr` (Angular). Avoids forcing one bundler on incompatible compilers.                     |
| CLI                      | Commander + `@clack/prompts`                | **Planned (M5)**            | Minimal footprint, deterministic flags (`--yes`, `--json`, `--dry-run`), clean TTY UX. Preferred over heavier CLI frameworks.                                                                                  |
| Registry                 | JSON Schema Draft 2020-12 + SHA-256         | **Schema implemented (M0)** | Machine-validatable contracts (`registry/schemas/*.json`), stdlib CI validator active; `ajv`/build generator in M5.                                                                                            |
| Docs site                | Astro (`7.5.5`) vs. VitePress vs. Next.js   | **Keep Astro**              | Already live. VitePress is Vue-centric; Next.js is React-centric/heavier. Astro natively hosts multi-framework islands with zero-JS docs by default.                                                           |
| Component workbench      | Storybook                                   | **Optional / Deferred**     | Avoid duplicating previews across 5 frameworks while Astro renders live production components. Revisit for complex Tier 2 widgets (Calendar, Data Table).                                                      |
| Unit testing             | Vitest + Testing Library                    | **Planned (M2)**            | Fast Vite-aligned ESM runner across React/Vue/Svelte/Solid/core/CLI. Pair with Playwright because `jsdom` lacks full `<dialog>.showModal()`.                                                                   |
| Browser & visual testing | Playwright                                  | **Planned (M2)**            | Real-browser `<dialog>`, focus trap/restore, Escape cancel, backdrop drag safety, responsive viewports, SSR hydration, screenshot diffs.                                                                       |
| Accessibility            | `@axe-core/playwright` + manual AT          | **Planned (M2)**            | Automates ~30–50% of WCAG checks; paired with manual NVDA/VoiceOver + keyboard audits.                                                                                                                         |
| CI/CD                    | GitHub Actions                              | **Adopted**                 | Already running CI, context validation, and Pages deploy. Retain SHA-256-safe native `git clone --no-checkout` step (`pardeep1916P/FormaUI` is a SHA-256 repo).                                                |
| Release management       | Changesets                                  | **Planned (M5/M6)**         | Standard monorepo changelogs & linked/independent versioning; configure before first public npm publish.                                                                                                       |

## Non-functional constraints

- Zero Tailwind or Sass requirement for consumers; zero global CSS resets in default bundle.
- Framework-native rendering, state, and reactivity — no generic cross-framework renderer.
- SSR-safe IDs (`useId()`), guarded browser globals, explicit `'use client'` boundaries on interactive React modules.
- Product source, agent governance (`.agent/`), and generated artifacts remain strictly separated.

## Related documents

- [Repository architecture](REPOSITORY_ARCHITECTURE.md)
- [Component architecture](COMPONENT_ARCHITECTURE.md)
- [Distribution architecture](DISTRIBUTION_ARCHITECTURE.md)
- [Shared foundation](SHARED_FOUNDATION.md)
- [Roadmap (M0–M8)](../00-project-overview/ROADMAP.md)
- [ADRs](../../.agent/context/decisions/INDEX.md)
