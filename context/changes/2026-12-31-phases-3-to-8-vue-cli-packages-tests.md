# Complete Phase 3 (Vue 3), Phase 4 (CLI), Phase 5 (packages), docs fix, CI & bundle report

## Changed files

- Vue 3 canonical SFCs (14 components, 15 TS + 15 AST-converted runtime JS SFCs): `registry/*/vue/{ts,js}/*.vue`, `registry/generated/index.json`.
- Registry tooling: `scripts/registry/{generate-js,build-index,validate}.mjs`.
- Zero-dep CLI: `packages/cli/{package.json,bin/formaui.mjs,src/index.mjs}`.
- npm packages & build/bundle tooling: `scripts/build/{build-packages,measure-bundle}.mjs`, `packages/react/`, `packages/vue/`.
- Tests: `tests/core/cn.test.mjs`, `tests/cli/cli.test.mjs`, `tests/integration/package-smoke.test.mjs`.
- Docs & preview switcher: `apps/showcase/src/previews/ComponentPreviewVue.vue`, `apps/showcase/src/data/registry.ts`, `apps/showcase/src/pages/components/[slug].astro`, `apps/showcase/src/pages/components/index.astro`, `apps/showcase/src/pages/docs/{index,installation,frameworks,languages}.astro`, `apps/showcase/src/components/FrameworkGrid.astro`.
- Config, CI & context: `package.json`, `eslint.config.js`, `.prettierignore`, `.github/workflows/ci-multiframework.yml`, `.agent/implementation/component-tracker.md`, `context/CURRENT_STATE.md`, and this change record.

## Requirements affected

- Phase 3 (Vue 3 TS/JS expansion), Phase 4 (registry index & CLI), Phase 5 (`@formaui/react` & `@formaui/vue` buildable packages), Phase 6 (clean React/Vue usage snippets & live Vue previews), Phase 7 (CI pipeline gates), Phase 8 (real unit/CLI/smoke tests & gzipped bundle measurement).

## Work completed

- Fixed Usage snippets across all 14 component pages to show clean `import` + `<Component />` (React) and `<script setup>` + `<template><Component /></template>` (Vue) without redundant TS/JS duplicate tabs or noisy wrapper divs.
- Built 14 native Vue 3 SFC components (`15` `.vue` files) sharing `--ui-*` tokens and `.ui-*` BEM CSS with zero extra Vue runtime dependencies.
- Upgraded `scripts/registry/generate-js.mjs` to convert Vue `<script setup lang="ts">` macros (`withDefaults(defineProps<T>(), defaults)`, `defineProps<T>()`, `defineEmits<T>()`) via the TypeScript AST into valid runtime JS SFC calls, enforced by `scripts/registry/validate.mjs`.
- Built reproducible `registry/generated/index.json` generator with SHA-256 hashes for all tokens, helpers, styles, and component variants.
- Implemented zero-dependency `packages/cli` (`list`, `init`, `add`, `diff`) with detection, transitive dependency resolution, SHA-256 integrity checks, path/symlink containment, `--dry-run`, and overwrite protection.
- Built thin derived `@formaui/react` (with emitted `.d.ts`, `'use client'` preserved, zero `workspace:*` leaks) and `@formaui/vue` workspace packages from canonical `registry/` sources.
- Added live Vue 3 previews alongside React on all 14 component doc pages, plus `tests/` suites and gzipped bundle measurement (`scripts/build/measure-bundle.mjs`).
- Upgraded motion/transitions across all components: added `--ui-ease-out` and `--ui-ease-spring` tokens, spring switch thumb glide, checkbox/radio check pop-in (`ui-check-pop`), dialog backdrop & scale/translate enter/exit (including native `dialog[open]::backdrop` for Vue 3), dropdown/select/tooltip pop-in, tabs content fade (`ui-tab-panel-in`), tactile button active press, and spring accordion chevron rotation (all honoring `prefers-reduced-motion`).

## Validation performed

- `pnpm exec prettier --write` & `eslint` — exit 0 (0 errors, 0 warnings).
- `pnpm run validate:registry` — exit 0 (`14 component(s), 15 Vue JS SFC(s), SCSS/BEM & JS/TS clean`).
- `python scripts/context/validate_context.py` — exit 0 (`7 change record(s) checked`).
- `pnpm run typecheck` — exit 0 (`@formaui/core` `tsc`, `astro check`: `Result (37 files): 0 errors, 0 warnings, 0 hints`).
- `pnpm test` — exit 0 (`9/9` passing: `cn`, CLI E2E, conflict protection, path traversal, package exports & `'use client'`).
- `pnpm run build:showcase` — exit 0 (`24 page(s) built in 11.17s`).
- Motion upgrade rebuild + `pnpm install` lockfile sync re-verified immediately before commit.

## Remaining work

- Svelte 5 / SvelteKit, Angular, SolidJS adapters; Playwright + axe-core real-browser & visual tests; live Next.js / Nuxt SSR verification; public npm publishing; user setup of `pardeep1916P/FormaUI1` + `FORMAUI1_DEPLOY_TOKEN` for `/FormaUI1/`.
