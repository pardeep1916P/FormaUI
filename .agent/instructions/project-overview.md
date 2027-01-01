# Project overview

FormaUI gives developers source-owned UI components with one shared design foundation and native implementations per framework. Components are adapted from shadcn/ui `new-york-v4` (MIT, attributed in `THIRD_PARTY_NOTICES.md` and each `metadata.json`) and restyled with SCSS, BEM, and CSS custom properties, so consumers need neither Tailwind nor Sass. FormaUI itself is Apache-2.0.

## Repository map

| Path                               | Role                                                                                             | Edited by hand? |
| ---------------------------------- | ------------------------------------------------------------------------------------------------ | --------------- |
| `registry/<name>/`                 | Canonical component source: `metadata.json`, `styles/`, and one directory per framework          | Yes (see below) |
| `registry/generated/index.json`    | Index with SHA-256 hashes, read by the CLI                                                       | No, generated   |
| `packages/tokens/tokens.css`       | Only source of token values (`--ui-*`), light and dark                                           | Yes             |
| `packages/styles/src/scss/`        | Sass abstracts (mixins, breakpoints, prefix), shared keyframes, opt-in reset                     | Yes             |
| `packages/styles/css/`             | `formaui.css` (tokens + base + components), `components.css`, `reset.css`                        | No, generated   |
| `packages/core/`                   | Framework-independent `cn()` class joiner and `UI_PREFIX`                                        | Yes             |
| `packages/react/`, `packages/vue/` | npm package shells; `dist/` and `package.json` are written by `scripts/build/build-packages.mjs` | No, generated   |
| `packages/cli/`                    | `formaui` source installer, no runtime dependencies                                              | Yes             |
| `packages/components/`             | Placeholder READMEs from the original scaffold; not component source                             | No              |
| `apps/showcase/`                   | Astro documentation site with live React and Vue previews                                        | Yes             |
| `scripts/`                         | `build/`, `registry/`, and `context/` automation                                                 | Yes             |
| `tests/`                           | `node --test` suites in `core/`, `cli/`, `integration/`; the other directories hold READMEs only | Yes             |
| `requirements/`                    | Product specification (status: proposed)                                                         | Yes             |

## Inside a component

```text
registry/<name>/
  metadata.json            title, category, bemBlock, attribution, dependencies, registryDependencies, frameworks
  styles/<name>.scss       authored        styles/<name>.css       generated
  react/ts/<name>.tsx      authored        react/js/<name>.jsx     generated
  vue/ts/<Name>.vue        authored        vue/js/<Name>.vue       generated
  svelte/{ts,js}/          authored by hand, both languages
  solid/{ts,js}/           authored by hand, both languages
  angular/ts/              authored
```

## Package exports

- `@formaui/react`: `.`, `./<component>` (ESM and `.d.ts`), `./styles/<component>.css`, `./styles/tokens.css`, `./styles/formaui.css`. Peers: `react`, `react-dom`, `radix-ui`, `lucide-react`.
- `@formaui/vue`: the same subpaths, shipping `.vue` files rather than compiled JS. Peer: `vue`.
- `@formaui/styles`: `./css`, `./css/components`, `./css/reset`, `./scss/abstracts`. `@formaui/tokens`: `./css`, `./json`. `@formaui/core`: `.`, `./cn`.
- Every package is `private: true`. Nothing is published to npm.

Framework status is tracked in [`COMPONENT_STATUS.md`](../context/COMPONENT_STATUS.md); data flow and deployment in [`ARCHITECTURE_SNAPSHOT.md`](../context/ARCHITECTURE_SNAPSHOT.md) and [`DEPLOYMENT.md`](../context/DEPLOYMENT.md).
