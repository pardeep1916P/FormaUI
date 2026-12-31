# Component Architecture

**Status: proposed** (applied to Button, Input, Checkbox, Dialog for React & Vue 3; build/type/lint verified, automated runtime tests pending)

## Canonical directory layout per component

```text
packages/components/<name>/
  package.json           # Workspace manifest (private: true during dev)
  README.md              # Public API, framework diffs, a11y, deps, provenance & license
  spec/
    contract.ts          # Framework-independent variants, sizes, defaults, base types
  common/
    classes.ts           # Pure class-name & ARIA/ID/state builders (zero framework imports)
  react/
    <Name>.tsx           # Native React 18/19 implementation ('use client' if stateful/interactive)
    index.ts
  vue3/
    <Name>.vue           # Native Vue 3.5+ SFC (<script setup lang="ts">)
    context.ts           # Optional, only for compound components (e.g., Dialog)
    index.ts
  # Planned M3 / M8 native adapter slots (add only when implementing):
  # svelte/  angular/  solid/  preact/  lit/
  styles/
    <name>.scss          # Authoritative Dart Sass styles (.fu-<name> BEM, --fu-* tokens)
    <name>.css           # Compiled standalone CSS output from `packages/styles` Sass build
  tests/
    README.md            # Concrete test matrix (executable Vitest/Playwright suites in M2)
```

## Separation rules

- **Shared (`spec/`, `common/`):** Pure TypeScript types, defaults, constants, and class/ARIA builders only. Zero `react`, `vue`, `svelte`, `@angular/*`, `solid-js`, or `lit` imports.
- **Core imports (Milestone 2 cleanup item):** Migrate relative `../../../core/src` imports in `common/classes.ts` to `@formaui/core` so both thin npm adapter builds and CLI source-copy rewriting share one clean module specifier.
- **Native adapters (`react/`, `vue3/`, later `svelte/`, `angular/`, `solid/`):** Idiomatic rendering, refs, controlled/uncontrolled handling, and context (`React.createContext`, Vue `provide`/`inject`, Svelte context/snippets, Angular DI/signals/CVA, Solid context/`splitProps`).
- **Dual distribution derivation ([ADR 0005](../../.agent/context/decisions/0005-dual-distribution-canonical-source.md)):** Thin npm packages (`packages/react`, `packages/vue`, etc.) and `registry/generated/` both build directly from `packages/components/<name>/`. Never maintain duplicate component files.
- **Styles (`styles/`):** Compiled exclusively by Dart Sass (`sass@2.3.0`) via `@formaui/styles` (`pnpm run build:styles`). Scoped under `.fu-<component>` consuming `--fu-*` semantic tokens; zero bare HTML element resets.
- **Tier 1 vs. Tier 2 primitives ([ADR 0007](../../.agent/context/decisions/0007-framework-adapter-and-headless-primitives-strategy.md)):**
  - **Tier 1 (native HTML):** `button`, `input`, `textarea`, `checkbox`, `radio`, `label`, `separator`, `progress`, `dialog` (`<dialog>`), `card`, `badge`, `skeleton`, `table` — zero external runtime deps.
  - **Tier 2 (headless spike required — ADR `0008`):** `select`, `combobox`, `command`, `popover`, `tooltip`, `dropdown-menu`, `context-menu`, `slider`, `tabs`, `accordion`, `calendar`, `date-picker`, `toast`.
- **Tests (`tests/`):** Test observable behavior, ARIA, keyboard, focus, SSR, and cross-framework parity. Zero placeholder always-passing tests.
- **Previews:** Stored outside production source under `apps/showcase/src/previews/<name>/{react,vue3}/`.

## Provenance policy

Every component `README.md` must explicitly record source provenance and licensing (original vs. adapted from shadcn/ui `new-york-v4` MIT, shadcn-vue, or another open-source project), preserving upstream attribution alongside FormaUI's Apache-2.0 license.

## Related documents

- [Component standards](../03-components/COMPONENT_STANDARDS.md)
- [Component contracts](../03-components/COMPONENT_CONTRACTS.md)
- [Distribution architecture](DISTRIBUTION_ARCHITECTURE.md)
- [Shared foundation](SHARED_FOUNDATION.md)
