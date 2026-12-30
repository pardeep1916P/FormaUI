# Input Specification

**Status: implemented** (source authored in React & Vue 3; **not yet validated** by build/tests)

> Replaces legacy `component-specifications/input.md`.

## Purpose

Accessible text-entry form control with integrated label, description, validation message, and native HTML input semantics.

## API contract (`packages/components/input/spec/contract.ts`)

| Prop                                | Values / Type                                             | Default                 | Notes                                                                                           |
| ----------------------------------- | --------------------------------------------------------- | ----------------------- | ----------------------------------------------------------------------------------------------- |
| `type`                              | `'text' \| 'email' \| 'password' \| 'number' \| 'search'` | `'text'`                | Native input type                                                                               |
| `id`                                | `string`                                                  | generated via `useId()` | Links `<label>`, `<input>`, description, and error                                              |
| `label`                             | `string`                                                  | `undefined`             | Visible label (or SR-only when `hideLabel` is `true`)                                           |
| `hideLabel`                         | `boolean`                                                 | `false`                 | Keeps label accessible to screen readers                                                        |
| `description`                       | `string`                                                  | `undefined`             | Linked via `aria-describedby`                                                                   |
| `error`                             | `string \| boolean`                                       | `false`                 | Sets `aria-invalid="true"`; string renders `role="alert"` message linked via `aria-describedby` |
| `required`                          | `boolean`                                                 | `false`                 | Native `required` + decorative `*` indicator                                                    |
| `disabled`                          | `boolean`                                                 | `false`                 | Native `disabled`                                                                               |
| `readOnly` / `readonly`             | `boolean`                                                 | `false`                 | Native `readOnly` (React) / `readonly` (Vue 3)                                                  |
| `placeholder`                       | `string`                                                  | `undefined`             | Native placeholder (not a replacement for `label`)                                              |
| `wrapperClassName` / `wrapperClass` | `string`                                                  | `undefined`             | Optional class on outer `.fu-input-field` wrapper                                               |

## Accessibility

- Always associate labels via matching `for`/`htmlFor` and `id`.
- `aria-describedby` combines description and error element IDs deterministically (`joinDescribedBy`).
- Validation messages use `role="alert"` and pair color with text/border weight so meaning never depends on color alone.
- `readonly` keeps input focusable and selectable; `disabled` removes interaction and form submission.

## Framework differences

- **React:** Controlled (`value` + `onChange`) and uncontrolled (`defaultValue`); `forwardRef<HTMLInputElement, InputProps>`; `readOnly`; `className` applies directly to `<input>`, `wrapperClassName` to outer `<div>`.
- **Vue 3:** `v-model` via `modelValue` / `update:modelValue`; `inheritAttrs: false` forwards `$attrs` (such as `placeholder`, `autocomplete`, `maxlength`, `class`, `@blur`) directly onto `<input>`, `wrapperClass` applies to outer `<div>`; `useId()` requires Vue 3.5+ when `id` is omitted.

## Source provenance

Original FormaUI implementation inspired by shadcn/ui input ergonomics and WAI-ARIA form labeling guidance. No upstream source files copied.
