# shadcn/ui parity, responsive showcase, icons, and per-example docs

## Changed files

- **Styling & shadcn/ui `new-york-v4` parity:** `packages/styles/src/scss/abstracts/_mixins.scss`, `packages/components/{button,input,checkbox,dialog}/styles/*.scss`, compiled `.css` outputs, and MIT provenance notices in `packages/components/*/README.md`.
- **Icons:** Replaced deprecated `lucide-vue-next` with `@lucide/vue` alongside `lucide-react` in `apps/showcase/package.json` and `pnpm-lock.yaml`; added reusable `apps/showcase/src/components/CopyButton.astro` (Copy → Check feedback icon).
- **Responsive showcase & per-example previews:** `apps/showcase/src/styles/showcase.css`, `apps/showcase/src/layouts/BaseLayout.astro` (mobile drawer menu + global copy/clipboard handler with fallback), `apps/showcase/src/previews/home/HomeWorkbench.tsx`, `apps/showcase/src/previews/{button,input,checkbox,dialog}/{react,vue3}/*` (example prop + Lucide icons), `apps/showcase/src/data/components.ts` (usage + 15 curated examples), `apps/showcase/src/pages/index.astro`, `apps/showcase/src/pages/components/[slug].astro` (Hero demo, Usage, per-example Preview/Code cards, synced React/Vue 3 switcher persisted in `localStorage`, Prev/Next pager).
- **Docs & context:** `README.md`, `.agent/context/CURRENT_STATE.md`, `.agent/context/COMPONENT_STATUS.md`, and this record.

## Requirements affected

- `03-components/specifications/{button,input,checkbox,dialog}.md`
- `04-styling/{SCSS_ARCHITECTURE,CSS_DISTRIBUTION,THEMING}.md`
- `07-showcase/{WEBSITE_REQUIREMENTS,COMPONENT_PREVIEWS,INTERACTIVE_EXAMPLES,GITHUB_PAGES}.md`

## Work completed

Verified live `https://pardeep1916p.github.io/FormaUI/` and its compiled CSS bundle both returned HTTP 200. Updated all four component SCSS stylesheets to match shadcn/ui `new-york-v4` proportions, 3px `color-mix` focus rings, mobile `16px` input font sizing (preventing iOS zoom), `svg` icon alignment inside buttons, and responsive stacked dialog footers, with explicit MIT attribution. Added Lucide icons (`lucide-react` + `@lucide/vue`), a reusable Copy/Check icon button, a mobile slide-down navigation drawer, responsive breakpoints down to `320px`, Usage + 15 individual live Preview/Code examples across React and Vue 3 with synced framework selection, and a cleanly rewritten `README.md`.

## Validation performed

- Verified live `https://pardeep1916p.github.io/FormaUI/` (HTTP 200) and CSS bundle (HTTP 200, 29,263 bytes).
- Local `pnpm run build`, `pnpm run typecheck`, `pnpm run lint`, and `python scripts/context/validate_context.py` run before commit.

## Remaining work

- Verify updated live pages across mobile and desktop viewports after GitHub Actions deploys.
- Install Vitest, Testing Library, `vue-tsc`, and Playwright for automated unit, keyboard, a11y, and visual tests.
