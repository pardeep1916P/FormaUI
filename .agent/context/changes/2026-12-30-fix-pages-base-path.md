# Fix GitHub Pages base path (/FormaUI/) and polish homepage

## Changed files

- `apps/showcase/astro.config.mjs`
- `apps/showcase/README.md`
- `apps/showcase/src/pages/architecture.astro`
- `apps/showcase/src/pages/index.astro`
- `apps/showcase/src/styles/showcase.css`
- `requirements/07-showcase/GITHUB_PAGES.md`
- `.agent/context/changes/2026-12-30-fix-pages-base-path.md`

## Requirements affected

- `07-showcase/GITHUB_PAGES.md`
- `07-showcase/WEBSITE_REQUIREMENTS.md`

## Work completed

Verified live `https://pardeep1916p.github.io/FormaUI/` returned HTTP 200 while all CSS/JS/link URLs pointed to `/forma-ui/...` (HTTP 404 because GitHub Pages project URLs match repository name case-sensitively: `FormaUI`). Switched Astro `base` from `'/forma-ui/'` to `'/FormaUI/'` and updated docs. Refined the homepage hero and framed live workbench strip to align closer to `ui.shadcn.com` (centered hero, quick component strip, dot-grid bordered preview frame).

## Validation performed

- Confirmed live URL casing mismatch via HTTP probes (`FormaUI`: 200, `forma-ui`: 404).
- Local `pnpm run build`, `pnpm run lint`, `pnpm run typecheck`, `python scripts/context/validate_context.py`, and `dist/` check for zero `/forma-ui/` paths — executed in the same turn prior to commit.

## Remaining work

- Verify live `https://pardeep1916p.github.io/FormaUI/` loads CSS, JS, and interactive React/Vue 3 components with HTTP 200 after GitHub Actions redeploys.
