# FormaUI

An open-source, source-first, multi-framework UI design system delivering customizable native components, shared design foundations, a future source-installation CLI (`forma` / `@forma-ui/cli`), and an Astro showcase.

**Core principle:** _One design system. Multiple native implementations. One consistent developer experience._

> **Status (2026-12-30):** Consolidated `.agent/` ecosystem, categorized requirements, `packages/core`, `packages/styles` (compiled with `sass@2.3.0` to standalone Zinc light/dark CSS), initial four components (**Button**, **Input**, **Checkbox**, **Dialog**) in **React** and **Vue 3**, and a shadcn/ui-inspired **Astro** showcase at `/forma-ui/`. Local `pnpm build`, `pnpm typecheck`, `pnpm lint`, and context validation all **passed**. Automated unit/browser tests (`vitest`, `@playwright/test`), CLI (`packages/cli`), and registry (`registry/generated/`) are not yet implemented.

## Repository layout

| Path                                                    | Responsibility                                                                          |
| ------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| [`.agent/`](.agent/README.md)                           | Agent instructions, 12 local operational skills, 6 workflows, and persistent context    |
| [`requirements/`](requirements/README.md)               | Authoritative product requirements (`00-project-overview` – `10-governance`)            |
| [`packages/core/`](packages/core/README.md)             | Framework-independent tokens metadata, theme helpers, `cx`, ID/ARIA & focus helpers     |
| [`packages/styles/`](packages/styles/README.md)         | Dart Sass modules (`--fu-*` tokens, light/dark themes) and standalone CSS mirrors       |
| [`packages/components/`](packages/components/README.md) | Native React & Vue 3 source for Button, Input, Checkbox, and Dialog (`select` deferred) |
| [`packages/cli/`](packages/cli/README.md)               | Planned boundary for future `forma` (`@forma-ui/cli`) source installer                  |
| [`apps/showcase/`](apps/showcase/README.md)             | Astro showcase configured for `https://pardeep1916p.github.io/forma-ui/`                |
| [`registry/`](registry/README.md)                       | Planned schemas, authored manifests, and generated registry artifacts                   |
| [`examples/`](examples/README.md)                       | Reserved for future consumer apps                                                       |
| [`tests/`](tests/README.md)                             | Planned cross-package test categories                                                   |

## Initial components

| Component | React                                 | Vue 3                                | Spec                                                          | Status                    |
| --------- | ------------------------------------- | ------------------------------------ | ------------------------------------------------------------- | ------------------------- |
| Button    | `packages/components/button/react/`   | `packages/components/button/vue3/`   | [Spec](requirements/03-components/specifications/button.md)   | Implemented (unvalidated) |
| Input     | `packages/components/input/react/`    | `packages/components/input/vue3/`    | [Spec](requirements/03-components/specifications/input.md)    | Implemented (unvalidated) |
| Checkbox  | `packages/components/checkbox/react/` | `packages/components/checkbox/vue3/` | [Spec](requirements/03-components/specifications/checkbox.md) | Implemented (unvalidated) |
| Dialog    | `packages/components/dialog/react/`   | `packages/components/dialog/vue3/`   | [Spec](requirements/03-components/specifications/dialog.md)   | Implemented (unvalidated) |

## Development setup (manual validation pending)

Prerequisites: Node.js `>=22.23.4` and pnpm `12.31.0` (see `package.json`).

```sh
pnpm install
pnpm lint
pnpm typecheck
pnpm validate:context
pnpm build
```

Additional tooling recommended to install later: `sass`, `vue-tsc`, `vitest`, `@testing-library/react`, `@testing-library/vue`, `jsdom`, `@playwright/test`, `eslint-plugin-vue`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-jsx-a11y`, and `@types/node`. See [`.agent/context/KNOWN_ISSUES.md`](.agent/context/KNOWN_ISSUES.md).

## Contributing

Read [`CONTRIBUTING.md`](CONTRIBUTING.md), [`AGENTS.md`](AGENTS.md), and [`.agent/README.md`](.agent/README.md).

## License

Apache-2.0. See [`LICENSE`](LICENSE).
