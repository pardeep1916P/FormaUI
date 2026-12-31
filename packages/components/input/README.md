# Input Component

**Status:** Implemented (unverified — lint, typecheck, Sass compile, and tests have not been run).  
**Specification:** [`requirements/03-components/specifications/input.md`](../../../requirements/03-components/specifications/input.md)

## Public API

| Prop                                | Values / Type                                             | Default                 |
| ----------------------------------- | --------------------------------------------------------- | ----------------------- |
| `type`                              | `'text' \| 'email' \| 'password' \| 'number' \| 'search'` | `'text'`                |
| `id`                                | `string`                                                  | generated via `useId()` |
| `label`                             | `string`                                                  | `undefined`             |
| `hideLabel`                         | `boolean`                                                 | `false`                 |
| `description`                       | `string`                                                  | `undefined`             |
| `error`                             | `string \| boolean`                                       | `false`                 |
| `required`                          | `boolean`                                                 | `false`                 |
| `disabled`                          | `boolean`                                                 | `false`                 |
| `readOnly` / `readonly`             | `boolean`                                                 | `false`                 |
| `placeholder`                       | `string`                                                  | `undefined`             |
| `wrapperClassName` / `wrapperClass` | `string`                                                  | `undefined`             |

## Framework differences

- **React (`react/`):** `forwardRef<HTMLInputElement, InputProps>`; supports controlled (`value` + `onChange`) and uncontrolled (`defaultValue`); `className` applies to `<input>`, `wrapperClassName` to outer `.fu-input-field`.
- **Vue 3 (`vue3/`):** `v-model` via `modelValue` / `update:modelValue`; `inheritAttrs: false` forwards attributes (including `class`, `placeholder`, `autocomplete`, `@blur`) onto `<input>`, `wrapperClass` applies to outer `.fu-input-field`; `useId()` requires Vue 3.5+ when `id` is omitted.

## Accessibility & styling

- Links `<label>` via matching `for`/`htmlFor` and `id`.
- Combines caller `aria-describedby`, description ID, and error ID automatically.
- Sets `aria-invalid="true"` when `error` is truthy; renders string error text inside `<p role="alert">`.
- Classes: `.fu-input-field`, `__label`, `__required`, `__control`, `__description`, `__error`, `--error`, `--disabled`, `--readonly`.

## Dependencies & CSS mirror notice

- Internal shared helpers: `packages/core` (`FORMA_PREFIX`, `cx`, `createIdPart`, `joinDescribedBy`).
- External runtime dependencies: **none**.
- `styles/input.css` is a temporary hand-authored mirror of `styles/input.scss` pending `sass` installation.

## Source provenance

Visual proportions, focus/invalid rings, responsive font sizing (`16px` mobile / `14px` desktop), and file-button styles are adapted from [shadcn/ui `new-york-v4`](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/input.tsx) (MIT License, Copyright (c) shadcn). Extended with integrated accessible `<label>`, description, and `role="alert"` error association in standalone SCSS/CSS with zero Tailwind CSS dependency. Project licensed under Apache-2.0.

## Known limitations

- Automated tests have not been executed yet; see [`tests/README.md`](tests/README.md).
- Vue 3.0–3.4 consumers must pass an explicit `id` prop or avoid `useId()`.
