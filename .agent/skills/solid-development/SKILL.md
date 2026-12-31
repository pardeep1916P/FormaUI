---
name: solid-development
description: Build idiomatic, accessible, strictly typed, SSR-safe native SolidJS implementations of FormaUI components preserving fine-grained reactivity.
---

# SolidJS Development Skill

## Purpose

Implement native SolidJS FormaUI adapters in `packages/components/<name>/solid/` preserving Solid's fine-grained reactivity and matching FormaUI's canonical contracts.

## When to activate

- Implementing or modifying SolidJS component adapters (Milestone 3+)
- Configuring `packages/solid/` library packaging
- Adding SolidStart compatibility examples or Astro Solid islands

## Required documentation to read

1. [`requirements/02-architecture/COMPONENT_ARCHITECTURE.md`](../../../requirements/02-architecture/COMPONENT_ARCHITECTURE.md)
2. [`requirements/03-components/COMPONENT_STANDARDS.md`](../../../requirements/03-components/COMPONENT_STANDARDS.md)
3. [`requirements/08-compatibility/FRAMEWORK_SUPPORT.md`](../../../requirements/08-compatibility/FRAMEWORK_SUPPORT.md)
4. [`requirements/08-compatibility/SSR_AND_HYDRATION.md`](../../../requirements/08-compatibility/SSR_AND_HYDRATION.md)
5. Target component spec under `requirements/03-components/specifications/<name>.md`

## Architectural rules

- **Never destructure `props`** — use `splitProps()` and `mergeProps()` so reactive getters stay intact.
- Use Solid-native control flow (`Show`, `For`, `Switch`) and `createUniqueId()` for SSR-safe deterministic IDs.
- Use JSX `class` / `classList` and `for` (Solid conventions, not React `className`/`htmlFor`).
- Consume canonical `spec/contract.ts` and `common/classes.ts`; package cleanly in thin shell `packages/solid/` preserving JSX/ESM source compatibility as required by Solid bundlers (`solid-js` expects untransformed JSX or dual `solid` export condition).

## Development workflow

1. Read the canonical spec and React/Vue 3 reference implementations.
2. Separate FormaUI props from DOM attributes via `splitProps()` and apply defaults via `mergeProps()`.
3. Guard browser-only APIs inside `createEffect()` / `onMount()` / event handlers for SolidStart SSR.
4. Add `@solidjs/testing-library` unit tests, `tsc` check, SolidStart SSR/hydration check, and Playwright + axe-core verification.
5. Document Solid-specific API differences in component `README.md`.

## Validation checklist

- [ ] No props destructuring anywhere in component bodies.
- [ ] `createUniqueId()` used for all generated ARIA/label IDs.
- [ ] Export condition supports `"solid"` where consumers compile JSX with `vite-plugin-solid`.
- [ ] Unit, typecheck, SSR hydration, and axe checks pass.

## Expected deliverables

- Native `packages/components/<name>/solid/` implementation + exports
- Build/packaging setup in `packages/solid/` and parity test results

## Common mistakes

- Destructuring props (silently breaks reactivity on updates)
- Pre-compiling Solid JSX to React calls instead of preserving Solid's `solid` condition
- Calling `document` during top-level render under SolidStart

## Related skills

- [`component-development`](../component-development/SKILL.md)
- [`accessibility`](../accessibility/SKILL.md)
- [`npm-packaging`](../npm-packaging/SKILL.md)
