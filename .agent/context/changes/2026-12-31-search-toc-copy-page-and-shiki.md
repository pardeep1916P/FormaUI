# Add search bar, On This Page TOC, Copy Page / AI menu, and Shiki highlighting

## Changed files

- `apps/showcase/src/components/CodeBlock.astro` (new — Shiki dual-theme `github-light` / `github-dark`)
- `apps/showcase/src/components/SearchDialog.astro` (new — `Ctrl+K` / `Cmd+K` command palette)
- `apps/showcase/src/components/PageActions.astro` (new — Copy Page, Copy/View Markdown, Copy for Coding Agent, Open in ChatGPT/Claude/Perplexity/GitHub)
- `apps/showcase/src/data/search.ts` (new — search index across pages, components, and examples)
- `apps/showcase/src/data/markdown.ts` (new — Markdown generator for docs pages)
- `apps/showcase/src/layouts/BaseLayout.astro` (added header `SearchDialog`, removed deprecated `execCommand` fallback)
- `apps/showcase/src/layouts/DocsLayout.astro` (3-column layout with sticky right "On This Page" TOC and scroll-spy)
- `apps/showcase/src/pages/components/[slug].astro`, `components/index.astro`, `tokens.astro`, `architecture.astro` (wired `CodeBlock`, `PageActions`, section IDs, and `toc`)
- `apps/showcase/src/styles/showcase.css`
- `.agent/context/changes/2026-12-31-search-toc-copy-page-and-shiki.md`

## Requirements affected

- `07-showcase/WEBSITE_REQUIREMENTS.md`
- `07-showcase/COMPONENT_PREVIEWS.md`
- `07-showcase/INTERACTIVE_EXAMPLES.md`

## Work completed

Added a global command-palette search dialog (`Ctrl+K` / `Cmd+K`, Arrow/Enter/Escape keyboard navigation), sticky right-hand "On This Page" sub-navigation with `IntersectionObserver` scroll-spy on every docs page, a split **Copy Page** dropdown (Copy as Markdown, View as Markdown modal, Copy for Coding Agent, Open in ChatGPT / Claude / Perplexity / GitHub), and built-in Astro Shiki dual-theme syntax highlighting (`github-light` / `github-dark`) matching `data-fu-theme`.

## Validation performed

- Local `pnpm run build`, `pnpm run typecheck`, `pnpm run lint`, and `python scripts/context/validate_context.py` run before commit.

## Remaining work

- Verify live interactive search, TOC highlighting, Markdown actions, and light/dark Shiki colors on `https://pardeep1916p.github.io/FormaUI/` after deployment.
