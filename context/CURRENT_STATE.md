# Current state

**Verified as of:** 2026-12-31 (`feat/shadcn-multiframework-architecture`)

- Independent branch implementing FormaUI's **shadcn/ui-adapted, SCSS + BEM (`.ui-*`), single-source CSS Custom Properties (`--ui-*`)** architecture. `main` and `https://pardeep1916p.github.io/FormaUI/` remain untouched.
- **Design foundation:** `packages/tokens/tokens.css` (single source of truth, light + `[data-theme="dark"]`), `packages/core/` (zero-dep `cn()`), `packages/styles/` (Dart Sass mixins/animations compiling 14 component stylesheets + `formaui.css` / `components.css` / opt-in `reset.css`).
- **Component registry (`registry/`):** 14 components adapted from official `shadcn-ui/ui` `new-york-v4` (MIT, Copyright (c) 2023 shadcn) using unified `radix-ui` + `lucide-react` (`button`, `input`, `textarea`, `checkbox`, `radio-group`, `select`, `switch`, `badge`, `card`, `dialog`, `dropdown-menu`, `tooltip`, `tabs`, `accordion`). Canonical `.tsx`, AST-generated `.jsx` (`scripts/registry/generate-js.mjs`), `.scss`, compiled `.css`, and `metadata.json`.
- **Documentation & showcase (`apps/showcase/`):** `ui.shadcn.com`-inspired Astro site with sticky blurred header, logo/favicon, `SearchDialog` (`⌘K`), theme toggle, mobile drawer, 3-column `DocsLayout` with sticky TOC scroll-spy, `PageActions` (Copy Page / Markdown / Coding Agent / ChatGPT / Claude / Perplexity / GitHub), Shiki dual-theme code blocks, live interactive `HomeWorkbench` and 14 component detail pages with Preview / Usage (TS/JS) / Install / Source (TS/JS) / SCSS & CSS tabs.
- Serves at `/` on Vercel (`env.VERCEL`) and `/FormaUI1/` on GitHub Pages (`deploy-formaui1.yml`, awaiting user-created `pardeep1916P/FormaUI1` repo + `FORMAUI1_DEPLOY_TOKEN` secret).
- **Remaining:** automated unit/browser/a11y tests (`vitest`, Playwright, axe-core), native Vue/Nuxt, Svelte/SvelteKit, Angular, and SolidJS adapters, CLI (`npx formaui`), and npm distribution packages.
