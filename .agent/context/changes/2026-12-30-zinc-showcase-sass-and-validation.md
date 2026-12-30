# Sass build, workspace linking, shadcn-style showcase, and cleanup

## Changed files

- **Removed legacy stubs:** `context/`, `skills/`, `.agents/`, `requirements/02-architecture/REPOSITORY_STRUCTURE.md`, `requirements/07-showcase/GITHUB_PAGES_DEPLOYMENT.md`, `requirements/03-components/component-specifications/`; moved `select.md` to `requirements/03-components/specifications/select.md` and updated `packages/components/select/README.md`.
- **Workspace & tooling:** `package.json` (`build:styles`, expanded `typecheck`), `pnpm-workspace.yaml` (`allowBuilds`), `pnpm-lock.yaml`, `.prettierignore` (exclude Sass-generated CSS), `packages/components/tsconfig.json` (fixed `extends`), `packages/styles/package.json` (`sass@2.3.0` + full compile script), `packages/components/{button,input,checkbox,dialog}/package.json` (optional `peerDependencies` + `@types/react`), `apps/showcase/package.json` (`workspace:*` deps), `apps/showcase/astro.config.mjs` (`vite.resolve.dedupe`).
- **Component & styling polish:** Refactored `packages/styles/src/scss/` and `packages/components/*/styles/*.scss` to a monochrome Zinc shadcn/ui-inspired palette and refined focus/shadow/motion details; compiled standalone CSS artifacts via `sass`; fixed `CheckboxProps` `value` omission conflict in `packages/components/checkbox/react/Checkbox.tsx`.
- **Showcase redesign (`apps/showcase/`):** Added `DocsLayout.astro` and `previews/home/HomeWorkbench.tsx`; upgraded `showcase.css`, `BaseLayout.astro`, `global.css` (`@formaui/*` imports), `data/components.ts` (React & Vue 3 code examples), `index.astro`, `components/index.astro`, `components/[slug].astro` (Preview/Code + React/Vue 3 toolbar with Copy button), `tokens.astro`, and `architecture.astro`; switched previews to `@formaui/*` imports and replaced deprecated `FormEvent` with `SyntheticEvent`.
- **CI & docs:** `.github/workflows/deploy-showcase.yml` now runs `pnpm build`; updated `README.md`, `packages/styles/README.md`, and `.agent/context/*` state files.

## Requirements affected

- `02-architecture/REPOSITORY_ARCHITECTURE.md`
- `03-components/specifications/{button,input,checkbox,dialog,select}.md`
- `04-styling/{DESIGN_TOKENS,SCSS_ARCHITECTURE,CSS_DISTRIBUTION,THEMING}.md`
- `07-showcase/{WEBSITE_REQUIREMENTS,COMPONENT_PREVIEWS,INTERACTIVE_EXAMPLES,GITHUB_PAGES}.md`

## Work completed

Deleted legacy redirect stubs, preserved `select.md`, installed `sass@2.3.0`, linked all `@formaui/*` workspace packages cleanly, compiled all 8 SCSS bundles into standalone CSS, upgraded the design palette and Astro showcase to a clean monochrome shadcn/ui-inspired docs & live-workbench aesthetic, fixed all TypeScript and React 19 deprecation issues, and verified build, typecheck, lint, Prettier, and context validation.

## Validation performed

- `pnpm install --no-frozen-lockfile` — passed cleanly (`Lockfile passes supply-chain policies`).
- `pnpm run build` (`build:styles` + `build:showcase`) — passed (Sass compiled 8 bundles; Astro built 8 static pages in 1.80s with `/forma-ui/` base paths verified in `dist/`).
- `pnpm run typecheck` (`@formaui/core` `tsc`, `packages/components` `tsc`, `@formaui/showcase` `astro check`) — passed (0 errors, 0 warnings, 0 hints).
- `pnpm run lint` (`eslint .` + `prettier --check .`) — passed (0 errors; all matched files formatted).
- `python scripts/context/validate_context.py` — passed.

## Remaining work

- Push commits to `origin main` and confirm `CI` and `Deploy showcase` GitHub Actions workflows succeed at `https://pardeep1916p.github.io/forma-ui/`.
- Install Vitest, Testing Library, `jsdom`, `vue-tsc`, ESLint framework plugins, and Playwright to execute runtime unit, keyboard, accessibility, and visual tests.
