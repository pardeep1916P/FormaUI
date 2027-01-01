# Current state

**Verified:** 2027-01-02 on `feat/shadcn-multiframework-architecture`, based on `3f3fb17`. This branch is developed separately from `main`, which has its own `.agent/` content and architecture.

## Working

- **Foundation:** tokens in `packages/tokens/tokens.css` (light and dark), `cn()` in `packages/core`, and Sass compiled to standalone CSS in `packages/styles/css`.
- **Registry:** 14 components with React and Vue 3 sources in TypeScript and generated JavaScript. Regenerating the JavaScript and the index produces no diff.
- **CLI:** `list`, `init`, `add`, and `diff` for React and Vue, with dependency resolution, hash checks, path containment, `--dry-run`, and overwrite protection. It runs from this repository only.
- **Packages:** `@formaui/react` and `@formaui/vue` build from the registry. Both are private and unpublished.
- **Showcase:** Astro site with component pages, live React and Vue previews, search, theming, and a lazy-loaded Three.js hero logo. It type-checks but does not build from a clean install (see below).
- **Tests:** 9 `node --test` tests pass on an LF checkout.

## Not working or not verified

- `pnpm build:showcase` and `pnpm lint` fail, so CI for this branch cannot pass. Details in [`KNOWN_ISSUES.md`](KNOWN_ISSUES.md).
- Svelte 5, SolidJS, and Angular sources exist for all 14 components but have never been compiled, type-checked, or run. The CLI, packages, and showcase do not use them.
- There are no browser, accessibility, contrast, or visual regression tests, and no SSR tests in Next.js or Nuxt.
- Live deployments were not checked on this date.
