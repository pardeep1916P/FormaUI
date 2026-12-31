# Button Component

**Status:** Implemented (unverified — lint, typecheck, Sass compile, and tests have not been run).  
**Specification:** [`requirements/03-components/specifications/button.md`](../../../requirements/03-components/specifications/button.md)

## Public API

| Prop           | Values / Type                                                                 | Default     |
| -------------- | ----------------------------------------------------------------------------- | ----------- |
| `variant`      | `'primary' \| 'secondary' \| 'outline' \| 'ghost' \| 'destructive' \| 'link'` | `'primary'` |
| `size`         | `'sm' \| 'md' \| 'lg' \| 'icon'`                                              | `'md'`      |
| `type`         | `'button' \| 'submit' \| 'reset'`                                             | `'button'`  |
| `disabled`     | `boolean`                                                                     | `false`     |
| `loading`      | `boolean`                                                                     | `false`     |
| `loadingLabel` | `string`                                                                      | `'Loading'` |

## Framework differences

- **React (`react/`):** `forwardRef<HTMLButtonElement, ButtonProps>`, `className`, `children`, standard button DOM events.
- **Vue 3 (`vue3/`):** Native attribute inheritance on root `<button>`, `<slot />`, standard Vue event listeners (`@click`).

## Accessibility & styling

- Renders native `<button>` defaulting to `type="button"`.
- `loading` sets `aria-busy="true"`, applies native `disabled` to prevent duplicate activation, renders a decorative spinner (`aria-hidden="true"`), and includes `.fu-sr-only` text (`loadingLabel`).
- Always provide `aria-label` (or SR-only text) when using `size="icon"`.
- Classes: `.fu-button`, `.fu-button--{variant}`, `.fu-button--{size}`, `.fu-button--loading`, `.fu-button__spinner`, `.fu-button__label`.

## Dependencies & CSS mirror notice

- Internal shared helper: `packages/core` (`cx`).
- External runtime dependencies: **none**.
- `styles/button.css` is a temporary hand-authored mirror of `styles/button.scss` pending `sass` installation.

## Source provenance

Visual proportions, spacing, and variant states are adapted from [shadcn/ui `new-york-v4`](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/button.tsx) (MIT License, Copyright (c) shadcn). Reimplemented in FormaUI standalone SCSS/CSS with native React and Vue 3 — zero Tailwind CSS, `class-variance-authority`, or Radix UI dependencies. Project licensed under Apache-2.0.

## Known limitations

- Loading state uses native `disabled` (removes focusability while loading). An optional `aria-disabled` mode is an open spec question.
- Automated tests have not been executed yet; see [`tests/README.md`](tests/README.md).
