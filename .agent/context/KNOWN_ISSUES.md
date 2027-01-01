# Known issues and limitations

Verified on 2027-01-02 unless noted.

## Defects

- **CLI installs have no animations or reduced-motion handling.** Component CSS refers to keyframes such as `ui-dialog-in` that exist only in `packages/styles/src/scss/index.scss`. `formaui init` and `add` copy `tokens.css` and per-component CSS, neither of which contains them. `@formaui/styles/css/components` and the packages' `./styles/<component>.css` files have the same gap; `formaui.css` is complete.
- **CRLF checkouts break the CLI.** Hashes in `registry/generated/index.json` come from LF files and there is no `.gitattributes`. With `core.autocrlf=true`, 3 of 9 tests fail with `Integrity check failed`.

## Limitations

- `generate-js.mjs` formats only the script block of Vue files. Format the TypeScript sources before regenerating, or the generated templates fail Prettier.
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
