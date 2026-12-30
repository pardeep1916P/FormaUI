# GitHub Pages

**Status: proposed** (workflow and `astro.config.mjs` configured; live deployment not yet verified)

> Replaces legacy `GITHUB_PAGES_DEPLOYMENT.md`.

## Target configuration

- **Target URL:** `https://pardeep1916p.github.io/forma-ui/`
- **Repository:** `https://github.com/pardeep1916P/FormaUI`
- **Astro config (`apps/showcase/astro.config.mjs`):**
  - `site: 'https://pardeep1916p.github.io'`
  - `base: '/forma-ui/'`
- **Workflow:** `.github/workflows/deploy-showcase.yml` builds `apps/showcase/dist`, uploads via `actions/upload-pages-artifact@v3`, and deploys via `actions/deploy-pages@v4` with least-privilege permissions (`contents: read` default; `pages: write` + `id-token: write` on the `deploy` job only).
- Trigger paths cover `apps/showcase/**`, `packages/core/**`, `packages/styles/**`, `packages/components/**`, root workspace manifests, and the workflow file itself.

## Independence

GitHub Pages deployment stays completely independent of npm publishing.

## Acceptance criteria

- GitHub repository Pages source set to **GitHub Actions**.
- Deep links (`/forma-ui/components/button/`, `/forma-ui/tokens/`, `/forma-ui/architecture/`) and assets load cleanly with zero 404s.

## Related documents

- [Website requirements](WEBSITE_REQUIREMENTS.md)
