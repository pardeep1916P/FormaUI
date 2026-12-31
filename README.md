<p>
  <a href="https://pardeep1916p.github.io/FormaUI/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./apps/showcase/public/logo-dark.svg" />
      <source media="(prefers-color-scheme: light)" srcset="./apps/showcase/public/logo-light.svg" />
      <img alt="FormaUI" src="./apps/showcase/public/logo-light.svg" height="40" />
    </picture>
  </a>
</p>

An open-source, source-first, multi-framework UI design system providing native **React** and **Vue 3** components with shared design foundations, SCSS authoring, and standalone compiled CSS.

**Live demo:** [https://pardeep1916p.github.io/FormaUI/](https://pardeep1916p.github.io/FormaUI/)

> **One design system. Multiple native implementations. Zero Tailwind required.**

## Status

FormaUI is currently in early **v0.1 alpha**:

- Live responsive showcase with light/dark themes, mobile navigation drawer, React/Vue 3 switcher, copyable examples, and Lucide icons.
- Four initial components implemented natively in **React** and **Vue 3**, visually adapted from **shadcn/ui `new-york-v4`** (MIT License) into standalone SCSS/CSS.
- Local lint, typecheck (`core`, `components`, `showcase`), Sass compilation, Astro static build, and context validation pass.
- Automated runtime unit tests (`vitest`), `vue-tsc`, and Playwright browser tests, plus the `forma` CLI (`packages/cli/`) and registry (`registry/generated/`), are planned next.

## Components

| Component    | React                                                                        | Vue 3                                                                      | Docs & Live Examples                                                    |
| ------------ | ---------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| **Button**   | [`packages/components/button/react/`](packages/components/button/react/)     | [`packages/components/button/vue3/`](packages/components/button/vue3/)     | [Button](https://pardeep1916p.github.io/FormaUI/components/button/)     |
| **Input**    | [`packages/components/input/react/`](packages/components/input/react/)       | [`packages/components/input/vue3/`](packages/components/input/vue3/)       | [Input](https://pardeep1916p.github.io/FormaUI/components/input/)       |
| **Checkbox** | [`packages/components/checkbox/react/`](packages/components/checkbox/react/) | [`packages/components/checkbox/vue3/`](packages/components/checkbox/vue3/) | [Checkbox](https://pardeep1916p.github.io/FormaUI/components/checkbox/) |
| **Dialog**   | [`packages/components/dialog/react/`](packages/components/dialog/react/)     | [`packages/components/dialog/vue3/`](packages/components/dialog/vue3/)     | [Dialog](https://pardeep1916p.github.io/FormaUI/components/dialog/)     |

## Quick Start (Local Development)

Prerequisites: **Node.js `>=22.23.4`** and **pnpm `12.31.0`** (managed via `packageManager`).

```sh
pnpm install
pnpm run build       # Compiles SCSS -> CSS and builds the Astro showcase
pnpm run typecheck   # Typechecks core, components, and showcase
pnpm run lint        # Runs ESLint and Prettier checks
pnpm --filter @formaui/showcase dev
```

On Windows, run `python scripts/context/validate_context.py` for context validation (Linux/macOS CI uses `pnpm run validate:context`).

## Architecture

| Directory                                                                     | Purpose                                                                                          |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| [`packages/core/`](packages/core/)                                            | Framework-independent tokens metadata, theme helpers, `cx()`, ID/ARIA and focus utilities        |
| [`packages/styles/`](packages/styles/)                                        | Dart Sass source (`--fu-*` tokens, monochrome Zinc light/dark themes) compiled to standalone CSS |
| [`packages/components/`](packages/components/)                                | Native React & Vue 3 components (`spec/`, `common/`, `react/`, `vue3/`, `styles/`, `tests/`)     |
| [`apps/showcase/`](apps/showcase/)                                            | Responsive Astro showcase & docs importing real `@formaui/*` workspace packages                  |
| [`requirements/`](requirements/README.md)                                     | Authoritative product specifications (`00-project-overview` – `10-governance`)                   |
| [`.agent/`](.agent/README.md)                                                 | Agent instructions, 12 operational skills, 6 workflows, and persistent project context           |
| [`packages/cli/`](packages/cli/README.md) · [`registry/`](registry/README.md) | Planned boundaries for the future `forma` source installer and versioned registry                |

## Styling & Theming

- Authored in Dart Sass (`@use` / `@forward`) and compiled via `sass` into standalone `.css` files — consumers need **neither Sass nor Tailwind CSS**.
- All classes use the `.fu-*` BEM prefix and zero bare global element resets.
- Switch themes by setting `data-fu-theme="light"` or `data-fu-theme="dark"` on `<html>` (or any subtree container).

## Attribution & License

- **FormaUI** is licensed under **Apache-2.0** (see [`LICENSE`](LICENSE)).
- Component visual proportions, spacing, focus rings, and state treatments are adapted from [shadcn/ui](https://ui.shadcn.com/) `new-york-v4` (**MIT License**, Copyright (c) shadcn), reimplemented in standalone SCSS/CSS with native React and Vue 3 semantics (zero Tailwind CSS, `class-variance-authority`, or Radix UI dependencies).
- Showcase UI icons are provided by [Lucide](https://lucide.dev/) (`lucide-react` and `@lucide/vue`).

## Contributing

Read [`CONTRIBUTING.md`](CONTRIBUTING.md), [`AGENTS.md`](AGENTS.md), and [`.agent/README.md`](.agent/README.md) before opening a pull request.
