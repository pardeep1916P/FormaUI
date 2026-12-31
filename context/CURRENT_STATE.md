# Current state

**Verified as of:** 2026-12-31 (`feat/shadcn-multiframework-architecture`)

- Independent branch implementing FormaUI's **shadcn/ui-adapted, SCSS + BEM (`.ui-*`), single-source CSS Custom Properties (`--ui-*`)** architecture. `main` and `https://pardeep1916p.github.io/FormaUI/` remain untouched.
- **Design foundation:** `packages/tokens/tokens.css` (light + `[data-theme="dark"]`), `packages/core/` (zero-dep `cn()`), `packages/styles/` (Dart Sass compiling 14 component `.scss` files + `formaui.css` / `components.css` / opt-in `reset.css`).
- **Component registry (`registry/`):** 14 adapted components in **both React (`ts` + AST-generated `js`) and native Vue 3 (`ts` + AST macro-converted runtime `js` SFCs — 15 Vue files)**, plus deterministic `registry/generated/index.json` with SHA-256 hashes.
- **CLI (`packages/cli/`):** Working zero-dependency `formaui` CLI (`list`, `init`, `add`, `diff`) supporting framework/language/lockfile detection, transitive dependency resolution, SHA-256 integrity checks, path/symlink containment, `--dry-run`, and overwrite protection.
- **npm packages (`packages/react/`, `packages/vue/`):** Thin build-derived packages built directly from `registry/` (zero duplicated source) with ESM, `.d.ts` (React), `'use client'` preservation, subpath `exports`, `sideEffects: ["*.css"]`, `LICENSE`, and `THIRD_PARTY_NOTICES.md`.
- **Documentation & showcase (`apps/showcase/`):** Refined `ui.shadcn.com`-style Astro site with `<ClientRouter />`, persistent header/sidebar, hidden scrollbars, smooth scrolling, framework logo cards (`/docs/installation/`), **live React & Vue 3 preview switchers + clean import/component-tag usage snippets** on all 14 component pages (imports stay consistent across JS and TS).
- **Automated tests (`tests/`):** 9 passing `node --test` tests covering `cn`, CLI end-to-end temp projects, conflict protection, path traversal rejection, and package export/directive smoke checks.
- **Remaining:** Svelte 5/SvelteKit, Angular, SolidJS adapters; Playwright + axe-core real-browser/visual tests; Next.js/Nuxt live SSR app tests; public npm publish; and user creation of `pardeep1916P/FormaUI1` + `FORMAUI1_DEPLOY_TOKEN` for GitHub Pages `/FormaUI1/`.
