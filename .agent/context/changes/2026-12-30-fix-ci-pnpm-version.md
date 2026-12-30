# Fix duplicate pnpm version in GitHub Actions workflows

## Changed files

- `.github/workflows/ci.yml`
- `.github/workflows/deploy-showcase.yml`
- `.agent/context/changes/2026-12-30-fix-ci-pnpm-version.md`

## Requirements affected

- `07-showcase/GITHUB_PAGES.md`

## Work completed

Removed the duplicate `with: version: 12.31.0` input from `pnpm/action-setup@v4` in both `ci.yml` and `deploy-showcase.yml` so the action reads `packageManager: "pnpm@12.31.0"` from root `package.json` as the single source of truth (avoiding `Multiple versions of pnpm specified` failures in GitHub Actions). Added `ASTRO_TELEMETRY_DISABLED: '1'` for deterministic CI runs.

## Validation performed

- Clean local CI simulation (`pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm typecheck`, `python scripts/context/validate_context.py`, `pnpm build`) after removing `apps/showcase/dist` and `apps/showcase/.astro` — see command output recorded for this commit.
- Remote GitHub Actions logs and live Pages status could not be fetched directly (`api.github.com/repos/pardeep1916P/FormaUI` returned `404` unauthenticated; GitHub MCP returned `401 Bad credentials`).

## Remaining work

- Verify the remote `CI` and `Deploy showcase` workflow runs after pushing.
- Confirm repository visibility / Pages plan (private repos need GitHub Pro/Team/Enterprise for Pages), **Settings → Pages → Source = GitHub Actions**, and repo-name URL casing (`FormaUI` vs. `forma-ui`).
- Paste the exact GitHub Actions error log if another step fails remotely.
