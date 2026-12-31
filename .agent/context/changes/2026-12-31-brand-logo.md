# Add clean FormaUI brand logo and update favicon, showcase, and README

## Changed files

- `apps/showcase/public/favicon.svg` (new — adaptive light/dark SVG favicon)
- `apps/showcase/public/logo-mark-light.svg` and `apps/showcase/public/logo-mark-dark.svg` (new — 64×64 brand marks)
- `apps/showcase/public/logo-light.svg` and `apps/showcase/public/logo-dark.svg` (new — horizontal logo lockups)
- `apps/showcase/src/layouts/BaseLayout.astro` (favicon link + unified brand mark in header & footer)
- `apps/showcase/src/styles/showcase.css` (unified badge mark styling)
- `README.md` (adaptive `<picture>` logo lockup at top)
- `.agent/context/changes/2026-12-31-brand-logo.md`

## Requirements affected

- `07-showcase/WEBSITE_REQUIREMENTS.md`

## Work completed

Designed a monochrome geometric FormaUI monogram mark (three modular UI blocks forming an architectural `F` inside a rounded square), generated adaptive SVG favicon, standalone marks, and horizontal wordmarks for both light and dark modes, wired the favicon and header/footer marks into `BaseLayout.astro`, and updated `README.md` with an adaptive `<picture>` lockup.

## Validation performed

- Local `pnpm run build`, `pnpm run typecheck`, `pnpm run lint`, and `python scripts/context/validate_context.py` run before commit.
- Confirmed `apps/showcase/dist/favicon.svg` and logo SVGs are copied cleanly into the static output.

## Remaining work

- Verify the favicon and header/footer logo appear cleanly on `https://pardeep1916p.github.io/FormaUI/` and GitHub `README.md` in both light and dark modes after push.
