# Foundation Verification Checklist

Run these gates from the repository root (`C:\Users\CharanChaitanyaDevan\Downloads\temp\FormaUI` or CI Linux runner).

## Core automated gates (Milestone 0 — active today)

1. **Lint & formatting:** `pnpm run lint` (ESLint + Prettier check).
2. **Type checking:** `pnpm run typecheck` (`@formaui/core` `tsc`, `packages/components` `tsc`, `@formaui/showcase` `astro check`).
3. **Context integrity:**
   - Linux/macOS CI: `pnpm run validate:context`
   - Windows local: `python scripts/context/validate_context.py`
4. **Registry schemas & security self-checks:**
   - Linux/macOS CI: `pnpm run validate:registry`
   - Windows local: `python scripts/validation/validate_registry.py`
5. **Production build:** `pnpm run build` (Dart Sass compiles 8 CSS bundles + Astro builds static showcase; set `ASTRO_TELEMETRY_DISABLED=1` in restricted sandboxes).

## Structural invariants

- [ ] `packages/core/`, `packages/components/*/spec/`, and `packages/components/*/common/` contain zero framework imports (`react`, `vue`, `svelte`, `@angular/*`, `solid-js`, `lit`, `astro`).
- [ ] `packages/styles/css/formaui.css` contains zero bare HTML element resets.
- [ ] `apps/showcase/src/previews/` imports real `@formaui/*` workspace packages (no forked copies).
- [ ] `apps/showcase/astro.config.mjs` keeps `base: '/FormaUI/'` (case-sensitive for GitHub Pages).
- [ ] `.github/workflows/*.yml` keeps SHA-256-safe native `git clone --no-checkout` and omits duplicate `with: version:` on `pnpm/action-setup@v4`.
- [ ] No new unrequested dependencies or empty speculative packages added.

## Milestone 2+ gates (not active yet — mark Pending until installed)

- [ ] `vitest` unit & contract parity suites (`packages/components/*/tests/`, `tests/contracts/`)
- [ ] `vue-tsc` strict Vue 3 SFC typecheck
- [ ] ESLint framework & a11y plugins (`vue`, `react-hooks`, `jsx-a11y`)
- [ ] `@playwright/test` + `@axe-core/playwright` real-browser tests
- [ ] `publint` + `@arethetypeswrong/cli` + isolated `npm pack` install smoke tests (M6)
