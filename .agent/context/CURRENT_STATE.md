# Current State

**Updated:** 2026-12-30  
**Verification status:** Sass build, workspace typecheck (`core`, `components`, `showcase`), ESLint, Prettier, Astro static build (8 pages), and context validation all **passed** locally on 2026-12-30. Component unit tests and Playwright browser/a11y tests are **not yet installed or run**.

## What is implemented and verified

- **Agent ecosystem (`.agent/`):** Consolidated under `.agent/` (`instructions/`, 12 `skills/`, 6 `workflows/`, `context/` with ADRs `0001`–`0003`, change records, handoff). All legacy root directories (`context/`, `skills/`, `.agents/`) and renamed requirement stubs have been **removed**; `select.md` moved to `requirements/03-components/specifications/select.md`.
- **Requirements (`requirements/`):** Canonical `00-project-overview` through `10-governance` hierarchy.
- **Shared foundation (`packages/core/`):** Framework-independent TypeScript utilities, tokens, themes, constants, and SSR-safe focus helpers. Passes `tsc`.
- **Styling (`packages/styles/`):** Dart Sass (`sass@2.3.0`) compiles all 8 SCSS bundles (core tokens, Zinc monochrome light/dark themes, helpers, and 4 component stylesheets) cleanly to standalone CSS.
- **Initial four components (`packages/components/{button,input,checkbox,dialog}/`):** Native React 18/19 and Vue 3.5+ implementations with shared `spec/` and `common/`, optional `peerDependencies` (`react`, `vue`), `@types/react` devDependency, and compiled CSS. Passes `tsc`, ESLint, Prettier, and Astro SSR + client build.
- **Astro showcase (`apps/showcase/`):** shadcn/ui-inspired monochrome Zinc showcase configured for `https://pardeep1916p.github.io/forma-ui/`. Includes sticky blurred header, sun/moon theme switcher, homepage with live `HomeWorkbench` bento grid, docs sidebar layout, Preview/Code + React/Vue 3 switcher with copyable snippets, design tokens visualizer, and architecture flow page. Consumes workspace packages (`@formaui/*`) directly. Builds all 8 static pages cleanly.
- **GitHub Pages workflow:** `.github/workflows/deploy-showcase.yml` runs `pnpm install --frozen-lockfile` and `pnpm build` (Sass + Astro), deploying `apps/showcase/dist`.

## Remaining gaps

- Automated unit/contract tests (`vitest`, Testing Library) and real-browser/a11y/visual tests (`@playwright/test`) are not yet installed.
- `vue-tsc` and ESLint plugins for `.vue`/`.astro` are not yet installed.
- GitHub Pages live deployment status must be confirmed after pushing to `main`.
- CLI (`packages/cli`), registry (`registry/generated/`), and `select` remain deferred.
