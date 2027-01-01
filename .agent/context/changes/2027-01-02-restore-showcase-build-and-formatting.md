# Restore the showcase build and Prettier check

## Changed files

- `apps/showcase/package.json`, `pnpm-lock.yaml`
- `apps/showcase/src/previews/ComponentPreviewVue.vue`
- `registry/{button,checkbox,dialog,radio-group,switch,tabs}/vue/ts/*.vue`
- `registry/{dialog,tabs}/vue/js/*.vue` and `registry/generated/index.json` (regenerated)
- `.agent/context/` state files

## Requirements affected

- None.

## Work completed

- Added `three` 0.188.0 to the showcase. `src/lib/logo3d/` imports it, but only `@types/three` was declared.
- Formatted 7 Vue sources with Prettier and regenerated the JavaScript files and the hash index. Whitespace only; no behavior change.

## Validation performed

- Passed in an LF clone on Windows: `build:styles`, `build:packages`, ESLint, Prettier, core and showcase type checks, `validate:registry`, `validate:context`, 9 of 9 tests, `build:showcase`, and `measure:bundles`.

## Remaining work

- Confirm the GitHub Actions run after the branch is pushed.
- The other defects in `KNOWN_ISSUES.md` are unchanged.
