---
name: react-development
description: Build idiomatic, accessible, strictly typed, SSR-safe native React 18/19 implementations of FormaUI components and showcase previews.
---

# React Development Skill

## Purpose

Establish consistent React engineering standards for FormaUI production components (`packages/components/*/react/`) and React showcase previews (`apps/showcase/src/previews/*/react/`).

## When to activate

- Creating or updating `.tsx` / `.ts` files under `packages/components/*/react/`
- Writing React interactive previews inside `apps/showcase/src/previews/`
- Defining React-specific props, refs, controlled/uncontrolled hooks, or context APIs

## Required documentation to read

1. [`.agent/instructions/coding-standards.md`](../../instructions/coding-standards.md)
2. [`requirements/03-components/COMPONENT_CONTRACTS.md`](../../../requirements/03-components/COMPONENT_CONTRACTS.md)
3. [`requirements/08-compatibility/FRAMEWORK_SUPPORT.md`](../../../requirements/08-compatibility/FRAMEWORK_SUPPORT.md)
4. [`requirements/08-compatibility/SSR_AND_HYDRATION.md`](../../../requirements/08-compatibility/SSR_AND_HYDRATION.md)
5. [`component-development` skill](../component-development/SKILL.md)
6. [`accessibility` skill](../accessibility/SKILL.md)

## Architectural rules

- Keep all React imports, hooks, Context, and JSX strictly inside `react/` folders or showcase React previews.
- Use `forwardRef` with explicit `displayName` so components work cleanly across React 18 and React 19.
- Use `import type` for every type-only import (`verbatimModuleSyntax: true`).
- Extend native HTML attribute interfaces (`ComponentPropsWithoutRef<'button'>`, etc.), omitting conflicting keys explicitly when needed.
- Never leak `react` into `packages/core/`, `spec/`, or `common/`.

## Development workflow

1. Read the component's `spec/contract.ts` and `common/classes.ts`.
2. Reuse shared builders (`cx`, `joinDescribedBy`, component class builders) from `packages/core` and `common/`.
3. Implement controlled + uncontrolled state idiomatically (derive state where possible; avoid redundant `useEffect` sync).
4. Use `useId()` for generated label/description/error/dialog IDs so SSR markup matches client hydration.
5. Guard DOM-only APIs (`showModal`, `document.activeElement`, `body.style.overflow`) inside `useEffect` or event handlers.
6. Export public component(s) and prop types cleanly via `react/index.ts`.

## Validation checklist

- [ ] `forwardRef` and `displayName` set on primary form/action/content elements.
- [ ] `<button>` defaults to `type="button"`.
- [ ] No unused imports, `any`, or missing `import type`.
- [ ] Controlled and uncontrolled modes handle callbacks predictably.
- [ ] SSR safe (no unguarded `window`/`document` access during render).
- [ ] Accessible attributes (`aria-invalid`, `aria-describedby`, `aria-busy`, `aria-checked`, `aria-labelledby`) stay in sync with visual state.

## Expected deliverables

- Idiomatic `packages/components/<name>/react/<Name>.tsx` and `index.ts`
- Exported TypeScript prop types matching `spec/contract.ts`
- Documented React-specific behavior in component `README.md`

## Common mistakes

- Synchronizing derived props with `useEffect` + `useState` instead of computing directly
- Forgetting `e.preventDefault()` on native `<dialog>` `cancel` events in controlled dialogs
- Omitting `ref` forwarding or overriding caller `className`/`onClick`/`onChange`
- Duplicating component logic inside `apps/showcase/src/previews/`

## Related skills

- [`component-development`](../component-development/SKILL.md)
- [`vue-development`](../vue-development/SKILL.md)
- [`accessibility`](../accessibility/SKILL.md)
- [`testing-and-validation`](../testing-and-validation/SKILL.md)
