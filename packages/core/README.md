# `@formaui/core` — Shared Foundation

**Status:** Implemented (unverified — `pnpm install`, `tsc`, ESLint, and unit tests have not been run).

Framework-independent foundation shared by FormaUI components and tooling:

- `src/constants/` — CSS prefix (`fu`), theme attribute (`data-fu-theme`), supported targets (`react`, `vue3`).
- `src/tokens/` — Semantic CSS custom-property names and `cssVar()` helper.
- `src/themes/` — SSR-safe theme types and helpers (`light` / `dark`).
- `src/utils/` — Zero-dependency `cx()`, deterministic `createIdPart()`, and `joinDescribedBy()`.
- `src/a11y/` — SSR-safe `getFocusableElements()` and `trapFocusKeydown()` DOM helpers.

## Rules

- Zero imports from `react`, `vue`, `astro`, or any UI framework.
- Zero runtime dependencies.
- Keep token names aligned with `packages/styles/src/scss/base/_tokens.scss` and themes.

See [shared foundation requirements](../../requirements/02-architecture/SHARED_FOUNDATION.md).
