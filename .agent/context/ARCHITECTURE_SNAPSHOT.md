# Architecture snapshot

The repository map and package exports are in [`project-overview.md`](../instructions/project-overview.md). This file describes how the parts connect.

## Layers

1. **Foundation:** `packages/tokens`, `packages/styles`, `packages/core`. No framework imports.
2. **Registry:** `registry/<name>/`, the one canonical source for each component.
3. **Distribution:** the CLI, the npm package shells, and the showcase. All read from the registry and hold no component code.

## Data flow

```text
tokens.css ─┬────────────────────────────────► formaui.css
            │  styles/src/scss/index.scss ──►  (tokens + base + components)
registry/*/styles/*.scss ─ compile-styles ─┬─► registry/*/styles/*.css
                                           └─► components.css, formaui.css
registry/*/react/ts, vue/ts ─ generate-js ───► registry/*/react/js, vue/js
registry/* ─ build-index ────────────────────► registry/generated/index.json ─► CLI
registry/*/react/ts, vue/ts ─ build-packages ► packages/react, packages/vue
registry/* (via @registry alias) ────────────► apps/showcase previews
```

`compile-styles` appends to each `registry/*/styles/*.css` the shared keyframes that file uses and the reduced-motion rule, so a stylesheet works when installed alone. The two bundles contain the shared rules once. The build fails if a component uses a `ui-` keyframe that `index.scss` does not define.

`generate-js` uses the TypeScript compiler API. For Vue it also converts type-based `defineProps`, `withDefaults`, and `defineEmits` into runtime declarations.

## Framework strategy

| Framework           | Interaction layer               | Consumer dependencies                            |
| ------------------- | ------------------------------- | ------------------------------------------------ |
| React, Next.js      | `radix-ui` primitives           | `react`, `react-dom`, `radix-ui`, `lucide-react` |
| Vue 3, Nuxt         | Hand-written, native `<dialog>` | `vue`                                            |
| Svelte 5, SvelteKit | Hand-written, runes             | Not distributed yet                              |
| SolidJS             | Hand-written, signals           | Not distributed yet                              |
| Angular             | Standalone, signal inputs       | Not distributed yet                              |

`dependencies` in `metadata.json` applies to React only; the CLI ignores it for Vue.

## Documentation site

`apps/showcase` is a static Astro site using the React and Vue integrations. `src/layouts/` holds the page shell and docs layout, `src/pages/docs/` the guides, `src/pages/components/[slug].astro` the component pages, `src/data/registry.ts` the component list and usage snippets, and `src/previews/` the live demos. `src/lib/logo3d/` is a framework-independent Three.js module with thin React and Vue wrappers.

Deployment is described in [`DEPLOYMENT.md`](DEPLOYMENT.md), decisions in [`decisions/INDEX.md`](decisions/INDEX.md).
