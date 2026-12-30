# FormaUI showcase

This is the minimal static Astro project site. React and Vue 3 integrations are configured for future interactive previews; no component implementation is duplicated here. Production component source will live in `packages/components/`, with demonstration source under `src/previews/` once real components exist.

The site uses the project base path `/forma-ui/` for GitHub Pages. Run `pnpm --filter @formaui/showcase dev`, `typecheck`, or `build` from the repository root.

GitHub Pages must use **GitHub Actions** as its build and deployment source. The workflow is independent of npm publishing.
