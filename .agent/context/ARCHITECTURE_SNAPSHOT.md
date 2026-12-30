# Architecture Snapshot

**Updated:** 2026-12-30

## Workspace packages (`pnpm-workspace.yaml`)

- `apps/showcase` — `@formaui/showcase` (Astro `7.5.5`, React `19.3.1`, Vue `3.5.48`), linked to all `@formaui/*` workspace packages via `workspace:*`.
- `packages/core` — `@formaui/core` (zero runtime dependencies, passes `tsc`).
- `packages/styles` — `@formaui/styles` (`sass@2.3.0` devDependency compiles core + all 4 component `.scss` sources to standalone `.css`).
- `packages/components/{button,input,checkbox,dialog}` — optional `peerDependencies` (`react >=18`, `vue >=3.5`), `@types/react` devDependency, clean `spec/`, `common/`, `react/`, `vue3/`, `styles/`, `tests/` separation.
- `packages/components/select`, `packages/cli`, `registry/`, `examples/`, `tests/`, `apps/playground` — reserved boundaries (not implemented).

## Styling & showcase design

- Monochrome Zinc palette modeled after shadcn/ui (`:root, [data-fu-theme='light']` and `[data-fu-theme='dark']`), compiled with Dart Sass into scoped `.fu-*` CSS with zero Tailwind or Sass required by consumers.
- Showcase uses a sticky translucent header, icon-based sun/moon theme toggle, homepage with live `HomeWorkbench` bento grid, docs sidebar layout, Preview/Code + React/Vue 3 switcher, copyable snippets, and live token visualizers.
- `apps/showcase/astro.config.mjs` targets `https://pardeep1916p.github.io/forma-ui/` and dedupes `react`, `react-dom`, and `vue`.
- Legacy root `context/`, `skills/`, `.agents/`, and renamed requirement stubs have been removed.
