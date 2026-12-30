# Checkbox Specification

**Status: implemented** (source authored in React & Vue 3; **not yet validated** by build/tests)

> Replaces legacy `component-specifications/checkbox.md`.

## Purpose

Accessible binary and tri-state (`indeterminate`) checkbox preserving native `<input type="checkbox">` semantics, keyboard operation, and form participation.

## API contract (`packages/components/checkbox/spec/contract.ts`)

| Prop                                | Values / Type       | Default                 | Notes                                                             |
| ----------------------------------- | ------------------- | ----------------------- | ----------------------------------------------------------------- |
| `id`                                | `string`            | generated via `useId()` | Links `<label>` and `<input>`                                     |
| `checked` / `modelValue`            | `boolean`           | `undefined`             | Controlled checked state                                          |
| `defaultChecked`                    | `boolean`           | `false`                 | Uncontrolled initial state                                        |
| `indeterminate`                     | `boolean`           | `false`                 | Sets DOM `el.indeterminate = true` and `aria-checked="mixed"`     |
| `disabled`                          | `boolean`           | `false`                 | Native `disabled`                                                 |
| `required`                          | `boolean`           | `false`                 | Native `required`                                                 |
| `error`                             | `string \| boolean` | `false`                 | Sets `aria-invalid="true"`; string renders `role="alert"` message |
| `label`                             | `string`            | `undefined`             | Visible label text                                                |
| `description`                       | `string`            | `undefined`             | Linked via `aria-describedby`                                     |
| `wrapperClassName` / `wrapperClass` | `string`            | `undefined`             | Optional class on outer `.fu-checkbox` wrapper                    |

## Accessibility

- Uses real native `<input type="checkbox">` (visually overlaid, **never** `display: none`) so Space key, focus order, form submission, and screen readers work natively.
- Focus ring displays on `.fu-checkbox__indicator` when the native input matches `:focus-visible`.
- Indeterminate sets both DOM `input.indeterminate` property (which cannot be set as an HTML attribute) and `aria-checked="mixed"`.
- Decorative checkmark/dash SVGs carry `aria-hidden="true"`.

## Framework differences

- **React:** Controlled (`checked` + `onCheckedChange` / `onChange`) or uncontrolled (`defaultChecked`); `forwardRef<HTMLInputElement, CheckboxProps>` merging internal indeterminate ref with forwarded ref.
- **Vue 3:** `v-model` via `modelValue` / `update:modelValue` plus `@change` event; `inheritAttrs: false` forwards `$attrs` to `<input>`; `useId()` requires Vue 3.5+ when `id` is omitted.

## Open questions

- Add dedicated `CheckboxGroup` contract in a future milestone after single `Checkbox` is validated.

## Source provenance

Original FormaUI implementation inspired by shadcn/ui checkbox visual states and WAI-ARIA tri-state checkbox semantics. No upstream source files copied.
