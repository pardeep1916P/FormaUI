# Architecture snapshot

The root is a pnpm workspace. `apps/showcase` is a static Astro site with React and Vue integrations. The base path is `/forma-ui/` and deployment is prepared through GitHub Pages Actions.

Planned package boundaries are documented in `requirements/02-architecture/REPOSITORY_STRUCTURE.md`: shared framework-neutral foundations (`packages/core`), styles (`packages/styles`), native components (`packages/components`), and CLI (`packages/cli`). No production package implementation currently exists. The `registry/` tree separates future schemas, source manifests, and generated artifacts.

The showcase homepage currently contains project-status information only. Interactive previews must import production components; they must not contain duplicate component implementations.
