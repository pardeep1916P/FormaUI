# Support Vercel root base path on preview branch

## Changed files

- `apps/showcase/astro.config.mjs`
- `context/CURRENT_STATE.md`
- `context/changes/2026-12-31-vercel-base-path.md`

## Requirements affected

- `requirements/07-showcase/GITHUB_PAGES_DEPLOYMENT.md` (isolated preview deployment compatibility)

## Work completed

- Updated `apps/showcase/astro.config.mjs` on `feat/shadcn-multiframework-architecture` using `import { env } from 'node:process'` so `base` resolves to `'/'` on Vercel (`env.VERCEL`) and `'/FormaUI1/'` for GitHub Pages builds, and `site` uses `env.VERCEL_URL` when present.
- Pushing this commit also triggers the initial Vercel deployment for `feat/shadcn-multiframework-architecture`.

## Validation performed

- Initial `eslint apps/showcase/astro.config.mjs` caught 3 `no-undef` errors for bare `process`; switched to `import { env } from 'node:process'`.
- `python scripts/context/validate_context.py` — exit 0 (`3 change record(s) checked`).
- `pnpm run typecheck` — exit 0 (`astro check`: `Result (3 files): 0 errors, 0 warnings, 0 hints`).
- `pnpm run build` — exit 0 (`1 page(s) built in 3.43s`).

## Remaining work

- Confirm Vercel deploys `feat/shadcn-multiframework-architecture` cleanly and switch Vercel Production Branch tracking if desired.
- Proceed with Phase 0 architecture docs and Phase 1–2 implementation on this branch.
