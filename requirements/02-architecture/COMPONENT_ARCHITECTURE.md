# Component Architecture

**Status: proposed** (applied to Button, Input, Checkbox, Dialog; unvalidated)

## Directory layout per component

```text
packages/components/<name>/
  package.json
  README.md
  spec/
    contract.ts          # Framework-independent variants, sizes, defaults, types
  common/
    classes.ts           # Pure class-name & ARIA/state helpers (no React/Vue)
  react/
    <Name>.tsx           # Native React 18/19 implementation
    index.ts
  vue3/
    <Name>.vue           # Native Vue 3.5+ SFC implementation
    context.ts           # Optional, only for compound components (e.g., Dialog)
    index.ts
  styles/
    <name>.scss          # Authoritative Dart Sass styles
    <name>.css           # Standalone CSS (temporary hand-authored mirror pending sass build)
  tests/
    README.md            # Concrete test matrix (real suites pending runner install)
```

## Separation rules

- **Shared (`spec/`, `common/`):** Only pure TypeScript types, defaults, constants, and class/ARIA builders. Zero `react` or `vue` imports.
- **Native (`react/`, `vue3/`):** Framework-native rendering, state, refs, controlled/uncontrolled handling, and context (`React.createContext` vs. Vue `provide`/`inject`).
- **Styles (`styles/`):** Scoped under `.fu-<component>` consuming `--fu-*` semantic tokens.
- **Tests (`tests/`):** Test observable user behavior, ARIA, keyboard, SSR, and parity. No always-passing placeholder tests.
- **Previews:** Stored outside production source under `apps/showcase/src/previews/<name>/{react,vue3}/`.

## Provenance policy

Every component `README.md` must explicitly record source provenance and licensing (original vs. adapted from shadcn/ui, shadcn-vue, or another open-source project).

## Related documents

- [Component standards](../03-components/COMPONENT_STANDARDS.md)
- [Component contracts](../03-components/COMPONENT_CONTRACTS.md)
- [Shared foundation](SHARED_FOUNDATION.md)
