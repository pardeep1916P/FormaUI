---
name: component-development
description: Specify, structure, implement, style, document, and validate FormaUI components across React and Vue 3 while keeping contracts framework-independent.
---

# Component Development Skill

## Purpose

Provide a consistent end-to-end standard for building shadcn-inspired, accessible, source-first FormaUI components with native React and Vue 3 implementations.

## When to activate

- Designing or modifying a component contract or specification
- Implementing a new approved component under `packages/components/`
- Aligning behavior or APIs across React and Vue 3
- Updating component status, documentation, or provenance records

## Required documentation to read

1. [`requirements/00-project-overview/SCOPE.md`](../../../requirements/00-project-overview/SCOPE.md)
2. [`requirements/03-components/COMPONENT_STANDARDS.md`](../../../requirements/03-components/COMPONENT_STANDARDS.md)
3. [`requirements/03-components/COMPONENT_CONTRACTS.md`](../../../requirements/03-components/COMPONENT_CONTRACTS.md)
4. [`requirements/03-components/ACCESSIBILITY.md`](../../../requirements/03-components/ACCESSIBILITY.md)
5. The specific spec under `requirements/03-components/specifications/<name>.md`
6. [`.agent/context/COMPONENT_STATUS.md`](../../context/COMPONENT_STATUS.md)

## Architectural rules

- Only implement components explicitly in scope (`button`, `input`, `checkbox`, `dialog` initially).
- Separate each component into `spec/`, `common/`, `react/`, `vue3/`, `styles/`, and `tests/`.
- Share only types, constants, defaults, and pure class/ARIA helpers in `spec/` and `common/`.
- Preserve native HTML semantics and avoid Tailwind or opaque runtime dependencies.
- Document every intentional React vs. Vue 3 API difference honestly.
- Record upstream provenance and license attribution whenever code is adapted; never claim unimported source was copied.

## Development workflow

1. Review or update `requirements/03-components/specifications/<name>.md`.
2. Define framework-independent variants, sizes, defaults, and types in `spec/contract.ts`.
3. Add pure class-name and ARIA helper logic in `common/classes.ts` using `packages/core`.
4. Author component styles in `styles/<name>.scss` (and keep compiled/mirror `.css` aligned).
5. Implement native React (`react/<Name>.tsx`, `react/index.ts`) and Vue 3 (`vue3/<Name>.vue`, `vue3/index.ts`).
6. Write component `README.md` (APIs, framework differences, a11y, styling hooks, provenance, limitations).
7. Define real behavior tests under `tests/` (never always-passing placeholders).
8. Connect showcase previews under `apps/showcase/src/previews/<name>/`.
9. Update `.agent/context/COMPONENT_STATUS.md` with accurate status labels.

## Validation checklist

- [ ] Shared `spec/` and `common/` modules contain zero React/Vue imports.
- [ ] All variants, sizes, and states match the specification.
- [ ] Keyboard, focus, disabled, loading, read-only, and error semantics verified.
- [ ] React and Vue 3 differences documented.
- [ ] Source provenance and license attribution documented.
- [ ] No production code duplicated inside `apps/showcase/`.

## Expected deliverables

- Typed `spec/`, `common/`, `react/`, `vue3/`, `styles/`, `tests/`, and `README.md`
- Updated `COMPONENT_STATUS.md` and change record
- Production-backed showcase previews

## Common mistakes

- Expanding the component catalog before the initial four components have coherent architecture and tests
- Treating matching CSS classes as equivalent interactive behavior
- Keeping shadcn Tailwind utility strings (`class-variance-authority` / `tailwind-merge` assumptions) as mandatory dependencies
- Claiming a component is production-ready or tested before tests actually execute

## Related skills

- [`react-development`](../react-development/SKILL.md)
- [`vue-development`](../vue-development/SKILL.md)
- [`styling-and-theming`](../styling-and-theming/SKILL.md)
- [`accessibility`](../accessibility/SKILL.md)
- [`testing-and-validation`](../testing-and-validation/SKILL.md)
- [`showcase-development`](../showcase-development/SKILL.md)
