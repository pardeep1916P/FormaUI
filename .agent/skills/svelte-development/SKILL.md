---
name: svelte-development
description: Build idiomatic, accessible, strictly typed, SSR-safe native Svelte 5 implementations of FormaUI components using runes and @sveltejs/package.
---

# Svelte 5 Development Skill

## Purpose

Implement native Svelte 5 FormaUI adapters in `packages/components/<name>/svelte/` with full behavioral/a11y parity against React and Vue 3 while keeping Svelte-idiomatic APIs.

## When to activate

- Implementing or modifying Svelte 5 component adapters (Milestone 3+)
- Configuring `packages/svelte/` (`@sveltejs/package`)
- Adding SvelteKit compatibility examples or Astro Svelte islands

## Required documentation to read

1. [`requirements/02-architecture/COMPONENT_ARCHITECTURE.md`](../../../requirements/02-architecture/COMPONENT_ARCHITECTURE.md)
2. [`requirements/03-components/COMPONENT_STANDARDS.md`](../../../requirements/03-components/COMPONENT_STANDARDS.md)
3. [`requirements/08-compatibility/FRAMEWORK_SUPPORT.md`](../../../requirements/08-compatibility/FRAMEWORK_SUPPORT.md)
4. [`requirements/08-compatibility/SSR_AND_HYDRATION.md`](../../../requirements/08-compatibility/SSR_AND_HYDRATION.md)
5. Target component spec under `requirements/03-components/specifications/<name>.md`

## Architectural rules

- Target **Svelte 5 runes** (`$props()`, `$state()`, `$derived()`, `$bindable()`, `$effect()`) and snippets (`{@render children?.()}`) — avoid legacy Svelte 4 `export let` / `<slot />` unless explicitly requested.
- Consume canonical `spec/contract.ts` and `common/classes.ts` (zero copied contracts or SCSS).
- Keep `packages/core/` and `common/` free of Svelte imports.
- Package via `@sveltejs/package` in thin shell `packages/svelte/`.

## Development workflow

1. Read the canonical component spec and React/Vue 3 reference implementations.
2. Map props, `$bindable` two-way state (`bind:open`, `bind:checked`, `bind:value`), events, and snippets cleanly.
3. Preserve native HTML semantics, ARIA attributes, SSR-safe IDs (`$props.id()` when supported in target Svelte 5 minor; verify before relying on it), and `.fu-*` classes.
4. Add `@testing-library/svelte` tests, `svelte-check` type verification, and SvelteKit SSR/hydration checks.
5. Document unavoidable Svelte-specific API differences in component `README.md`.

## Validation checklist

- [ ] Uses Svelte 5 runes + typed `HTMLAttributes` rest props.
- [ ] SSR-safe (`window`/`document` only inside `$effect` or handlers).
- [ ] `svelte-check`, Vitest, and Playwright + axe-core pass.
- [ ] Zero duplicated CSS or contract types.

## Expected deliverables

- Native `packages/components/<name>/svelte/` source + exports
- Updated tests, `COMPONENT_STATUS.md`, and `FRAMEWORK_SUPPORT.md` (only after checks pass)

## Common mistakes

- Using `onMount` for DOM state needed during SSR instead of deterministic markup
- Duplicating `.scss` or variant maps inside `svelte/`
- Marking SvelteKit compatible before running real SSR/hydration tests

## Related skills

- [`component-development`](../component-development/SKILL.md)
- [`accessibility`](../accessibility/SKILL.md)
- [`npm-packaging`](../npm-packaging/SKILL.md)
