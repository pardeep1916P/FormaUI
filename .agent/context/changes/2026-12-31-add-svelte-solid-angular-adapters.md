# Add Svelte 5, SolidJS, and Angular adapters

## Changed files

- `registry/*/svelte/ts/*.svelte` (14 files) and `registry/*/svelte/js/*.svelte` (14 files)
- `registry/*/solid/ts/*.tsx` (14 files) and `registry/*/solid/js/*.jsx` (14 files)
- `registry/*/angular/ts/*.component.ts` (14 files)
- `eslint.config.js`
- `.agent/implementation/component-tracker.md`
- `context/CURRENT_STATE.md`
- `apps/showcase/src/pages/docs/frameworks.astro`
- `context/changes/2026-12-31-add-svelte-solid-angular-adapters.md`

## Requirements affected

- Multi-framework architecture targets for Svelte 5, SolidJS, and Angular alongside existing React
  and Vue 3 implementations, reusing shared `.ui-*` BEM styles and `--ui-*` CSS custom properties.

## Work completed

- Added 28 native Svelte 5 rune components (`ts` and `js`) covering all 14 core components.
- Added 28 native SolidJS signal components (`ts` and `js`) covering all 14 core components.
- Added 14 native Angular standalone signal components (`ts`) covering all 14 core components,
  using attribute selectors on native controls (`button[uiButton]`, `input[uiInput]`,
  `textarea[uiTextarea]`).
- Added `registry/*/solid/js/**` to `eslint.config.js` ignores to match `react/js` and `vue/js`.
- Updated component tracking, `context/CURRENT_STATE.md`, and `/docs/frameworks/` to label all
  three new framework adapters honestly as authored (unverified).

## Validation performed

- No local scripts, linters, formatters, builds, typechecks, or tests were run for this commit per
  explicit user instruction (`dont run any scripts in there just right and push the code`).
- Formatting and ESLint compliance were reviewed manually against `prettier.config.js`
  (`singleQuote: true`, `trailingComma: 'all'`, `printWidth: 100`) and `eslint.config.js`.
- All three new adapters remain unverified until CI (`.github/workflows/ci-multiframework.yml`)
  and framework-specific compilers/tests run.

## Remaining work

- Verify ESLint, Prettier, and existing tests pass in CI after push.
- Add compiler/typecheck tooling and unit/browser tests for Svelte 5, SolidJS, and Angular.
- Wire Svelte 5, SolidJS, and Angular into `scripts/registry/build-index.mjs`,
  `scripts/registry/validate.mjs`, `packages/cli/`, and npm packages.
- Complete Playwright + axe-core visual/accessibility verification and live SSR app checks.
