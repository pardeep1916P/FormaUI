# Checkbox Component

**Status:** Implemented (unverified — lint, typecheck, Sass compile, and tests have not been run).  
**Specification:** [`requirements/03-components/specifications/checkbox.md`](../../../requirements/03-components/specifications/checkbox.md)

## Public API

| Prop                                | Values / Type       | Default                    |
| ----------------------------------- | ------------------- | -------------------------- |
| `id`                                | `string`            | generated via `useId()`    |
| `checked` / `modelValue`            | `boolean`           | `undefined` (uncontrolled) |
| `defaultChecked`                    | `boolean`           | `false`                    |
| `indeterminate`                     | `boolean`           | `false`                    |
| `disabled`                          | `boolean`           | `false`                    |
| `required`                          | `boolean`           | `false`                    |
| `error`                             | `string \| boolean` | `false`                    |
| `label`                             | `string`            | `undefined`                |
| `description`                       | `string`            | `undefined`                |
| `wrapperClassName` / `wrapperClass` | `string`            | `undefined`                |

## Framework differences

- **React (`react/`):** `forwardRef<HTMLInputElement, CheckboxProps>` merging forwarded ref with internal indeterminate ref; `checked` + `onCheckedChange` / `onChange` or `defaultChecked`.
- **Vue 3 (`vue3/`):** `v-model` via `modelValue` / `update:modelValue` plus `@change`; `inheritAttrs: false` forwards attributes onto `<input>`; `useId()` requires Vue 3.5+ when `id` is omitted.

## Accessibility & styling

- Preserves a real native `<input type="checkbox">` (visually overlaid with `opacity: 0`, never `display: none`) for keyboard Space toggle, focus order, form participation, and screen readers.
- Sets both DOM `el.indeterminate` property and `aria-checked="mixed"` when `indeterminate` is `true`.
- Maps `:focus-visible` from the native input onto `.fu-checkbox__indicator`.
- Links `description` and `error` via `aria-describedby`, sets `aria-invalid="true"`, and renders string errors with `role="alert"`.

## Dependencies & CSS mirror notice

- Internal shared helpers: `packages/core` (`FORMA_PREFIX`, `cx`, `createIdPart`, `joinDescribedBy`).
- External runtime dependencies: **none**.
- `styles/checkbox.css` is a temporary hand-authored mirror of `styles/checkbox.scss` pending `sass` installation.

## Source provenance

Visual proportions and checked/focus states are adapted from [shadcn/ui `new-york-v4`](https://github.com/shadcn-ui/ui) (MIT License, Copyright (c) shadcn). Reimplemented on native `<input type="checkbox">` semantics with tri-state `indeterminate` support and standalone SCSS/CSS — zero Radix UI or Tailwind CSS dependencies. Project licensed under Apache-2.0.

## Known limitations

- Group contract (`CheckboxGroup`) is not yet implemented.
- Automated tests have not been executed yet; see [`tests/README.md`](tests/README.md).
