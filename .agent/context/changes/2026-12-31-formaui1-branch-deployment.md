# Prepare isolated FormaUI1 preview workflows

## Changed files

- `apps/showcase/astro.config.mjs`
- `.github/workflows/ci-multiframework.yml`
- `.github/workflows/deploy-formaui1.yml`
- `context/CURRENT_STATE.md`
- `context/changes/2026-12-31-formaui1-branch-deployment.md`

## Requirements affected

- `requirements/07-showcase/GITHUB_PAGES_DEPLOYMENT.md` (isolated preview deployment on parallel branch)

## Work completed

- Updated `apps/showcase/astro.config.mjs` on `feat/shadcn-multiframework-architecture` to use `base: '/FormaUI1/'` without affecting `main` (`/FormaUI/`).
- Added `.github/workflows/ci-multiframework.yml` scoped strictly to `feat/shadcn-multiframework-architecture` using SHA-256-safe native `git clone --no-checkout`, single pnpm version from `packageManager`, and `ASTRO_TELEMETRY_DISABLED: '1'`.
- Added `.github/workflows/deploy-formaui1.yml` to build `apps/showcase/dist` and push to `pardeep1916P/FormaUI1` (`gh-pages`) when `FORMAUI1_DEPLOY_TOKEN` is configured, emitting a clear notice without failing or touching `FormaUI` Pages if the secret is not yet set.

## Validation performed

- `python scripts/context/validate_context.py` — exit 0 (`Context validation passed (2 change record(s) checked).`).
- `pnpm run typecheck` — exit 0 (`astro check`: `Result (3 files): 0 errors, 0 warnings, 0 hints`).
- `pnpm run build` — exit 0 (`1 page(s) built in 1.30s`).
- `pnpm run lint` — `eslint .` passed; Prettier flagged CRLF line endings on 83 pre-existing `6cef0a3` files (checked out on Windows). All 3 newly added files (`ci-multiframework.yml`, `deploy-formaui1.yml`, and this change record) passed Prettier with zero warnings. Linux CI checks out LF and runs `pnpm install --frozen-lockfile`.
- External check: `git ls-remote https://github.com/pardeep1916P/FormaUI1.git` returned `remote: Repository not found.` (exit 128), so external deployment cannot go live until the user creates `pardeep1916P/FormaUI1` and configures `FORMAUI1_DEPLOY_TOKEN`.

## Remaining work

- User creates `pardeep1916P/FormaUI1`, enables GitHub Pages from `gh-pages` branch, and adds fine-grained PAT (`Contents: read & write` on `FormaUI1` only) as `FORMAUI1_DEPLOY_TOKEN` in `FormaUI` repository secrets.
- Re-run `Deploy preview (FormaUI1)` workflow and verify `https://pardeep1916p.github.io/FormaUI1/` returns HTTP 200 with styled assets.
- Complete Phase 0 architecture approval before starting Phase 1–2 implementation on this branch.
