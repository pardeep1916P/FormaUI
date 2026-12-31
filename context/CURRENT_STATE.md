# Current state

**Verified as of:** 2026-12-31 (`feat/shadcn-multiframework-architecture`, branched from `6cef0a3`)

- The repository is a pnpm workspace with a minimal Astro showcase configured for React and Vue 3 integrations.
- On this branch, the showcase serves at `/` on Vercel (`VERCEL` env) and at `/FormaUI1/` (`https://pardeep1916p.github.io/FormaUI1/`) for GitHub Pages, leaving `main` and `https://pardeep1916p.github.io/FormaUI/` untouched.
- Dedicated branch-scoped workflows (`.github/workflows/ci-multiframework.yml` and `.github/workflows/deploy-formaui1.yml`) use SHA-256-safe native git checkout and omit duplicate `pnpm/action-setup` versions. Deployment to `pardeep1916P/FormaUI1` activates automatically once the repo exists and `FORMAUI1_DEPLOY_TOKEN` is configured.
- Root scripts exist for linting, showcase type checking and building, and context validation.
- `packages/`, `registry/`, `examples/`, `tests/`, and requirements directories establish planned boundaries; their detailed product functionality is not implemented.
- No production UI components, complete CLI, versioned registry, or automated component test suite are available.

Verify this file against the checkout before relying on it. See `PROJECT_STATUS.md` for milestone status.
