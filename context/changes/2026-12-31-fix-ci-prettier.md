# Fix Prettier formatting flagged by branch CI

## Changed files

- `.agent/implementation/component-tracker.md`
- `apps/showcase/src/previews/HomeWorkbench.tsx`
- `eslint.config.js`
- `packages/tokens/tokens.json`
- `registry/badge/react/ts/badge.tsx`
- `registry/button/react/ts/button.tsx`
- `registry/dropdown-menu/react/ts/dropdown-menu.tsx`
- `registry/input/react/ts/input.tsx`
- `registry/select/react/ts/select.tsx`
- `registry/textarea/react/ts/textarea.tsx`
- `context/changes/2026-12-31-fix-ci-prettier.md`

## Requirements affected

- Branch CI formatting gate (`.github/workflows/ci-multiframework.yml`).

## Work completed

- Formatted the 10 files flagged by `prettier --check .` in Linux CI. No runtime behavior changed.

## Validation performed

- `pnpm exec prettier --write` on all 10 files — exit 0.
- `node scripts/registry/validate.mjs` — exit 0 (`14 component(s), SCSS/BEM & JSX clean`).

## Remaining work

- Maintainer must check `pardeep1916P/FormaUI` Settings → Pages → Source is set to **GitHub Actions** (not *Deploy from a branch*) to stop `actions/jekyll-build-pages@v1` from running against `.astro` files on branch pushes.
