# Refine docs UX, smooth transitions, and framework installation cards

## Changed files

- `apps/showcase/src/styles/docs.css`
- `apps/showcase/src/layouts/BaseLayout.astro`
- `apps/showcase/src/layouts/DocsLayout.astro`
- `apps/showcase/src/components/SearchDialog.astro`
- `apps/showcase/src/components/PageActions.astro`
- `apps/showcase/src/components/FrameworkGrid.astro`
- `apps/showcase/src/data/registry.ts`
- `apps/showcase/src/previews/HomeWorkbench.tsx`
- `apps/showcase/src/pages/index.astro`
- `apps/showcase/src/pages/themes.astro`
- `apps/showcase/src/pages/components/index.astro`
- `apps/showcase/src/pages/components/[slug].astro`
- `apps/showcase/src/pages/docs/index.astro`
- `apps/showcase/src/pages/docs/installation.astro`
- `apps/showcase/src/pages/docs/architecture.astro`
- `apps/showcase/src/pages/docs/styling.astro`
- `apps/showcase/src/pages/docs/frameworks.astro`
- `apps/showcase/src/pages/docs/languages.astro`
- `apps/showcase/src/pages/docs/licensing.astro`
- `context/changes/2026-12-31-refine-docs-ux-transitions-frameworks.md`

## Requirements affected

- Documentation showcase UX, smooth navigation, responsive framework installation grid, and clean component pages on `feat/shadcn-multiframework-architecture`.

## Work completed

- Added Astro `<ClientRouter />` with `transition:persist` on the sticky header and left sidebar, subtle fade/rise view transition on `.docs-main`, zero-flash `data-theme` restoration on `astro:after-swap`, and deduped `astro:page-load` handlers across tabs, search, page actions, copy buttons, and TOC scroll-spy.
- Fixed inconsistent sticky sidebar / TOC drift by giving `.docs-sidebar` and `.docs-toc` fixed viewport heights (`calc(100dvh - var(--docs-header-h))`) with `overflow-y: auto` and `overscroll-behavior: contain`, enabled `scroll-behavior: smooth`, and hid default scrollbars cleanly across scrollable containers while preserving full scroll interaction.
- Removed `Previous` / `Next` pagers across all docs and component pages.
- Removed raw internal TSX/JSX source dumps, raw SCSS/CSS dumps, and repetitive upstream attribution banners from component doc pages and footer (retaining required MIT/ISC notices cleanly in `THIRD_PARTY_NOTICES.md`, `registry/*/metadata.json`, source headers, and `/docs/licensing/`).
- Added `FrameworkGrid.astro` (monochrome light/dark adaptive logo cards for React, Next.js, Vue, Nuxt, Svelte, SvelteKit, Angular, SolidJS) and `/docs/installation/`, featured on both the homepage and Installation docs page.

## Validation performed

- `pnpm exec prettier --write` (on `docs.css`, `registry.ts`, `HomeWorkbench.tsx`, and this record) — exit 0.
- `pnpm exec eslint apps/showcase/src/data/registry.ts apps/showcase/src/previews/HomeWorkbench.tsx` — exit 0.
- `pnpm run validate:registry` — exit 0 (`14 component(s), SCSS/BEM & JSX clean`).
- `python scripts/context/validate_context.py` — exit 0 (`6 change record(s) checked`).
- `pnpm run typecheck` — exit 0 (`@formaui/core` `tsc`, `astro check`: `Result (37 files): 0 errors, 0 warnings, 0 hints`).
- `pnpm run build` — exit 0 (`24 page(s) built in 10.33s`).

## Remaining work

- Verify all checks pass and push to `origin/feat/shadcn-multiframework-architecture`.
