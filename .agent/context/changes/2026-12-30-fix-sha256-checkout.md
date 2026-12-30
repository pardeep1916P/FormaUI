# Fix SHA-256 checkout in GitHub Actions workflows

## Changed files

- `.github/workflows/ci.yml`
- `.github/workflows/deploy-showcase.yml`
- `.github/workflows/validate-context.yml`
- `.agent/context/changes/2026-12-30-fix-sha256-checkout.md`

## Requirements affected

- `07-showcase/GITHUB_PAGES.md`

## Work completed

Diagnosed the exact GitHub Actions failure from user-provided logs: `pardeep1916P/FormaUI` uses `sha256` Git object format (`git rev-parse --show-object-format` → `sha256`), and `actions/checkout@v4` failed with `fatal: couldn't find remote ref <64-char-sha>` (exit code 128) after initializing an empty repo and fetching the raw 64-character SHA refspec. Replaced `actions/checkout@v4` across all three workflows with a native `git clone --no-checkout` step using ephemeral process-scoped `GITHUB_TOKEN` auth (never persisted to `.git/config`) so Git negotiates `object-format=sha256` directly.

## Validation performed

- Confirmed local object format via `git rev-parse --show-object-format` (`sha256`).
- Verified YAML formatting (`prettier --check`) and `python scripts/context/validate_context.py` locally.

## Remaining work

- Verify the remote `CI` and `Deploy showcase` workflow runs succeed after pushing.
- Confirm repository visibility / Pages settings and `FormaUI` vs. `forma-ui` URL casing for GitHub Pages.
