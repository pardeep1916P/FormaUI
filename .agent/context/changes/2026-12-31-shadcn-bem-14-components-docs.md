# Adapt 14 shadcn/ui components with SCSS/BEM and build docs site

## Changed files

- Foundation: `packages/tokens/{package.json,tokens.css,tokens.json}`, `packages/core/{package.json,tsconfig.json,src/cn.ts,src/index.ts}`, `packages/styles/{package.json,src/scss/**}`, `scripts/build/compile-styles.mjs`, `THIRD_PARTY_NOTICES.md`.
- Registry (14 adapted components): `registry/{accordion,badge,button,card,checkbox,dialog,dropdown-menu,input,radio-group,select,switch,tabs,textarea,tooltip}/{metadata.json,react/ts/*.tsx,react/js/*.jsx,styles/*.scss,styles/*.css}`, `scripts/registry/{generate-js,validate}.mjs`.
- Documentation & showcase: `apps/showcase/{astro.config.mjs,package.json,tsconfig.json,public/*.svg,src/**}`.
- Agent docs & CI: `.agent/{README.md,architecture/*.md,implementation/*.md,decisions/*.md}`, `package.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`, `.prettierignore`, `.github/workflows/{ci-multiframework,deploy-formaui1}.yml`, `context/CURRENT_STATE.md`, and this change record.

## Requirements affected

- Phase 0–2 & Phase 6 of the shadcn/ui multi-framework architecture redesign on `feat/shadcn-multiframework-architecture`.

## Work completed

- Fetched and studied official `shadcn-ui/ui` `new-york-v4` source and MIT license for all 14 foundational/interactive components.
- Installed minimal justified dependencies: `sass` (devDependency in `@formaui/styles`), `radix-ui` (`1.10.1`), and `lucide-react` (`1.97.0`) in `@formaui/showcase` with pnpm supply-chain policy passing.
- Built single-source `--ui-*` CSS Custom Properties (`packages/tokens/tokens.css`), modular Sass foundation (`packages/styles/`), and zero-dep `cn()` helper (`packages/core/`).
- Adapted all 14 components using unified `radix-ui` + strict `.ui-*` BEM SCSS (zero Tailwind, zero `class-variance-authority`, zero `tailwind-merge`), compiled all 14 `.scss` files to standalone `.css`, and generated valid Prettier-formatted `.jsx` files via the TypeScript Compiler API.
- Built `ui.shadcn.com`-inspired Astro documentation site (`apps/showcase/`) featuring live interactive `HomeWorkbench`, 14 component docs pages (Preview, TS/JS Usage, Manual/CLI/npm tabs, real TS/JS Source, SCSS/Compiled CSS, BEM & attribution table), search modal (`⌘K`), right sticky TOC scroll-spy, `PageActions`, Shiki dual-theme highlighting, light/dark themes, brand logo/favicon, and mobile drawer.
- Preserved `main` and `https://pardeep1916p.github.io/FormaUI/` untouched.

## Validation performed

- `node scripts/build/compile-styles.mjs` — exit 0 (`14` component `.scss` files compiled to `.css` + `packages/styles/css/{formaui,components,reset}.css`).
- `node scripts/registry/generate-js.mjs` — exit 0 (`14` valid Prettier-formatted `.jsx` files generated via TypeScript Compiler API).
- `pnpm run validate:registry` — exit 0 (`14 component(s), SCSS/BEM & JSX clean`).
- `python scripts/context/validate_context.py` — exit 0 (`4 change record(s) checked`).
- `pnpm run typecheck` — exit 0 (`@formaui/core` `tsc`, `astro check`: `Result (35 files): 0 errors, 0 warnings, 0 hints`).
- `pnpm run build` — exit 0 (`23 page(s) built in 21.61s` — Home, Components gallery, 14 component detail pages, Themes, 6 Docs pages).
- `pnpm exec eslint packages/core/src registry apps/showcase/src apps/showcase/astro.config.mjs scripts` — exit 0 (0 errors, 0 warnings).
- Automated runtime tests (`vitest`, Playwright, axe-core) and non-React adapters (Vue/Nuxt, Svelte/SvelteKit, Angular, SolidJS) are not yet implemented.

## Remaining work

- Verify all checks pass and push to `origin/feat/shadcn-multiframework-architecture` to trigger Vercel preview.
- Phase 3+: native Vue/Nuxt, Svelte/SvelteKit, Angular, and SolidJS adapters with JS/TS variants.
- Phase 4–5+: CLI (`npx formaui`), npm packages, automated Vitest/Playwright/axe-core test suites, and `FormaUI1` Pages repo/secret setup by maintainer.
