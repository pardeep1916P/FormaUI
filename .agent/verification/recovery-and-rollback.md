# Recovery and Rollback Procedures

Repeatable recovery paths for common FormaUI operational failures. Never run destructive history rewrites (`git push --force`) without explicit maintainer approval.

## 1. GitHub Actions CI or Pages deploy failure

- **`fatal: couldn't find remote ref <64-char-sha>`:** Ensure the workflow still uses the SHA-256-safe native `git clone --no-checkout` step rather than `actions/checkout@v4`.
- **`Multiple versions of pnpm specified`:** Remove `with: version:` from `pnpm/action-setup@v4`; root `package.json` `packageManager` is the single source of truth.
- **Pages deploy 404 or unstyled HTML:** Confirm GitHub Pages source is set to **GitHub Actions** in repo settings, and confirm `apps/showcase/astro.config.mjs` `base` matches the exact repository casing (`'/FormaUI/'`).
- **Astro `EPERM` telemetry error in sandbox:** Set `ASTRO_TELEMETRY_DISABLED=1`.

## 2. Broken commit or regression on `main`

1. Identify the offending commit with `git log --oneline`.
2. Create a clean revert commit (`git revert <sha>`) — never force-push `main`.
3. Re-run `pnpm run lint`, `pnpm run typecheck`, `pnpm run validate:context`, `pnpm run validate:registry`, and `pnpm run build`.
4. Add a dated `.agent/context/changes/` record documenting the revert, root cause, and follow-up issue in `KNOWN_ISSUES.md`.

## 3. CLI partial installation or conflict failure (Milestone 5 design)

- Before writing files, CLI computes planned changes and baseline SHA-256 hashes (supports `--dry-run`).
- If any SHA-256 hash mismatch or path-containment violation occurs, abort **before** mutating the consumer project.
- On mid-write failure or user conflict cancellation, restore modified files from the CLI's temporary backup set (`.forma-backup/` during transaction) and remove partial new files, printing exact manual recovery commands if cleanup fails.
- Never overwrite user-edited files without explicit diff preview + confirmation.

## 4. Bad npm package or registry release (Milestone 6 design)

- **Registry:** Releases are immutable by version; publish a corrected patch version and mark the bad version deprecated in the registry index — never silently overwrite an existing version tag/hash.
- **npm:** Prefer `npm deprecate @formaui/<pkg>@<bad-version> "..."` plus a fixed patch release via Changesets. Unpublish only within registry policy windows when critical security defects demand it.
- Keep showcase deployment independent so rolling back a package release does not break docs availability.
