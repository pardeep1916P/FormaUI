---
name: vue-development
description: Build idiomatic, accessible, strictly typed, SSR-safe native Vue 3 SFC implementations of FormaUI components while keeping Vue 2 strictly separate.
---

# Vue Development Skill

## Purpose

Establish consistent Vue 3 engineering standards for FormaUI production components (`packages/components/*/vue3/`) and Vue 3 showcase previews (`apps/showcase/src/previews/*/vue3/`).

## When to activate

- Creating or updating `.vue` / `.ts` files under `packages/components/*/vue3/`
- Writing Vue 3 interactive previews inside `apps/showcase/src/previews/`
- Defining Vue props, emits, `v-model` contracts, slots, or `provide`/`inject` context

## Required documentation to read

1. [`.agent/instructions/coding-standards.md`](../../instructions/coding-standards.md)
2. [`requirements/03-components/COMPONENT_CONTRACTS.md`](../../../requirements/03-components/COMPONENT_CONTRACTS.md)
3. [`requirements/08-compatibility/FRAMEWORK_SUPPORT.md`](../../../requirements/08-compatibility/FRAMEWORK_SUPPORT.md)
4. [`requirements/08-compatibility/SSR_AND_HYDRATION.md`](../../../requirements/08-compatibility/SSR_AND_HYDRATION.md)
5. [`component-development` skill](../component-development/SKILL.md)
6. [`accessibility` skill](../accessibility/SKILL.md)

## Architectural rules

- Author native **Vue 3** Single-File Components using `<script setup lang="ts">`.
- Keep future **Vue 2** compatibility completely separate; never add Vue 2 Options API shims or `vue-demi` workarounds into `vue3/`.
- Use `withDefaults(defineProps<...>(), { ... })` and typed `defineEmits<...>()`.
- Use explicit `modelValue` / `update:modelValue` (or `open` / `update:open` on Dialog) for clear, broad Vue 3 `v-model` support.
- Use `useId()` (Vue 3.5+) for generated element IDs and document the Vue 3.5 version requirement; allow caller-provided `id` overrides.
- Never import `vue` into `packages/core/`, `spec/`, or `common/`.

## Development workflow

1. Read `spec/contract.ts` and `common/classes.ts`.
2. Reuse framework-independent class and ARIA builders.
3. For composite field components (`Input`, `Checkbox`), set `defineOptions({ inheritAttrs: false })` and forward `$attrs` directly onto the native `<input>` element while keeping wrapper classes separate.
4. For compound components (`Dialog`), share typed reactive state through a Vue `InjectionKey` (`provide` / `inject`) in a dedicated `vue3/context.ts` helper.
5. Guard DOM-only calls (`showModal`, `document.activeElement`) inside `watch` / `onMounted` / event handlers for SSR safety.
6. Re-export components and public types via `vue3/index.ts`.

## Validation checklist

- [ ] `<script setup lang="ts">` with `import type` for type-only imports.
- [ ] Typed `props`, `emits`, and `slots` aligned with `spec/contract.ts`.
- [ ] `inheritAttrs: false` applied when the root element is a wrapper rather than the interactive control.
- [ ] Indeterminate state applied via DOM property (`el.indeterminate`) and `aria-checked="mixed"`.
- [ ] SSR safe (no unguarded browser globals during setup execution).
- [ ] No Vue 2 patterns mixed into Vue 3 components.

## Expected deliverables

- Idiomatic `packages/components/<name>/vue3/<Name>.vue` (and `context.ts` if compound) plus `index.ts`
- Documented Vue 3 props, emits, slots, and React differences in component `README.md`

## Common mistakes

- Passing `$attrs` to a field wrapper `<div>` instead of the native `<input>`
- Calling `defineProps` with non-inline external types unsupported by older Vue SFC compilers without checking compatibility
- Using `v-if` unmounting that drops DOM `<dialog>` refs mid-close before `dialog.close()` runs
- Forgetting `type="button"` on `<button>` triggers and close controls

## Related skills

- [`component-development`](../component-development/SKILL.md)
- [`react-development`](../react-development/SKILL.md)
- [`accessibility`](../accessibility/SKILL.md)
- [`testing-and-validation`](../testing-and-validation/SKILL.md)
