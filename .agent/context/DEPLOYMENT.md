# Deployment

- **Existing production preview (`main`):** `https://pardeep1916p.github.io/FormaUI/` — untouched.
- **Vercel branch preview (`feat/shadcn-multiframework-architecture`):** Root Directory `apps/showcase`, Framework Preset `Astro`. `apps/showcase/astro.config.mjs` resolves `base: '/'` when `env.VERCEL` is set. Otherwise the base is `/FormaUI1/`.
- **GitHub Pages preview (`https://pardeep1916p.github.io/FormaUI1/`):** `.github/workflows/deploy-formaui1.yml` builds with `base: '/FormaUI1/'` and pushes `apps/showcase/dist` to `pardeep1916P/FormaUI1` `gh-pages` branch once the user creates that repo and configures `FORMAUI1_DEPLOY_TOKEN`.
