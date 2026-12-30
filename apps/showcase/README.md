# FormaUI Showcase

Static Astro documentation and preview site configured for GitHub Pages (`site: 'https://pardeep1916p.github.io'`, `base: '/forma-ui/'`).

**Status:** Pages, theme switcher, component gallery, detail routes, token reference, architecture overview, and production-backed React + Vue 3 previews authored on disk. **Not yet typechecked, built, or browser-verified** after the 2026-12-30 restructuring.

## Layout

- `src/layouts/BaseLayout.astro` — shared shell, skip link, `/forma-ui/`-aware navigation, `data-fu-theme` switcher.
- `src/data/components.ts` — showcase metadata for Button, Input, Checkbox, Dialog.
- `src/previews/<component>/{react,vue3}/` — live demonstrations importing real production components from `packages/components/`.
- `src/pages/` — Home (`/`), Gallery (`/components/`), Detail (`/components/<slug>/`), Tokens (`/tokens/`), Architecture (`/architecture/`).
- `src/styles/global.css` — imports FormaUI CSS mirrors + isolated `showcase.css`.

## Commands (run from repository root)

- `pnpm --filter @formaui/showcase dev`
- `pnpm --filter @formaui/showcase typecheck`
- `pnpm --filter @formaui/showcase build`

Note: `src/previews/` currently uses relative imports into `packages/components/` so it does not require pre-linked workspace symlinks. Transition to `@formaui/*` package specifiers after running `pnpm install`.
