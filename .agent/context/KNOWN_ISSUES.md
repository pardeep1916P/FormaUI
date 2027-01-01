# Known issues and limitations

Verified on 2027-01-02 unless noted.

## Defects

- **Showcase build fails on a clean install.** `apps/showcase/src/lib/logo3d/` imports `three`, but `apps/showcase/package.json` and the lockfile contain only `@types/three`. `pnpm build:showcase` stops with `Rolldown failed to resolve import "three/examples/jsm/loaders/GLTFLoader.js"`. Type checking still passes. The change record `2026-12-31-add-3d-hero-logo.md` says `three` 0.188.0 was added.
- **`pnpm lint` fails.** ESLint passes, but Prettier reports `ComponentPreviewVue.vue` and, under `registry/`, the TypeScript `Button`, `Checkbox`, `Dialog`, `RadioGroup`, `Switch`, and `Tabs` SFCs plus the generated JavaScript `Dialog` and `Tabs` SFCs. `generate-js.mjs` formats only the script block, so regenerate after formatting the sources and check again.
- **CLI installs have no animations or reduced-motion handling.** Component CSS refers to keyframes such as `ui-dialog-in` that exist only in `packages/styles/src/scss/index.scss`. `formaui init` and `add` copy `tokens.css` and per-component CSS, neither of which contains them. `@formaui/styles/css/components` and the packages' `./styles/<component>.css` files have the same gap; `formaui.css` is complete.
- **CRLF checkouts break the CLI.** Hashes in `registry/generated/index.json` come from LF files and there is no `.gitattributes`. With `core.autocrlf=true`, 3 of 9 tests fail with `Integrity check failed`.

## Limitations

- React and Vue APIs differ for composite components: compound parts in React, one SFC with data props and slots in Vue.
- The CLI and package builder rewrite cross-component imports for `button` only.
- The CLI reads the registry from the repository checkout, so `packages/cli` would not work if published as is.
- Vue sources are never type-checked. `astro check` skips `.vue` files and `vue-tsc` is not installed.
- `@formaui/vue` ships TypeScript `.vue` files without type declarations or compiled JavaScript.
- `metadata.json` marks Vue, Svelte, Angular, and SolidJS as `planned`. The index builder overrides this for Vue only.
- The validator covers React and Vue. It does not check Svelte, SolidJS, or Angular files, and `registry/schemas/` has no schema.
- `packages/tokens/tokens.json` is not checked against `tokens.css`.

## Stale documentation

- `README.md`, `apps/showcase/README.md`, `registry/README.md`, `packages/components/`, and the `core`, `styles`, and `cli` package READMEs say nothing is implemented.
- The showcase architecture page lists the CLI and npm packages as planned.
- `requirements/` still describes the React and Vue scaffold, `packages/components/` as the source location, and the `/forma-ui/` base path.
