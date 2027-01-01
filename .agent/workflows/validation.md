# Validate a change

Run `pnpm build:styles` and `pnpm build:packages` first. The package tests read `dist/`, and other checks read the compiled CSS. After that the rest are independent and can run in parallel.

| Command                  | Proves                                                                              |
| ------------------------ | ----------------------------------------------------------------------------------- |
| `pnpm build:styles`      | SCSS compiles                                                                       |
| `pnpm build:packages`    | React and Vue package shells build                                                  |
| `pnpm lint`              | ESLint and Prettier pass                                                            |
| `pnpm typecheck`         | `packages/core` and the showcase type-check, including the React sources it imports |
| `pnpm validate:registry` | Metadata, paths, BEM block names, and generated JS are well formed                  |
| `pnpm validate:context`  | Required context files and change records exist (needs Python 3)                    |
| `pnpm test`              | `cn`, CLI flows in temporary projects, package exports                              |
| `pnpm build:showcase`    | The documentation site builds                                                       |

After editing canonical sources, run `pnpm build:registry` and confirm `git status` shows only the changes you expect.

Not covered by any command: Vue type errors (`astro check` skips `.vue` files); Svelte, SolidJS, and Angular compilation; browser behavior; accessibility; contrast; visual regression; meta-framework SSR. Check these by hand where the change touches them, or report them as unverified.

## Environment notes

- CI for this branch is `.github/workflows/ci-multiframework.yml`. It runs every command above plus `pnpm measure:bundles`.
- On Windows, clone with `core.autocrlf=false`. Registry hashes are computed from LF files, so a CRLF checkout fails the CLI tests with `Integrity check failed`.

## Releases

There is no release workflow. All packages are private and no versioning tool is installed. Do not publish or document `npm install @formaui/*` as working.
