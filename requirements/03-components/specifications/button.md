# Button Specification

**Status: implemented** (source authored in React & Vue 3; **not yet validated** by build/tests)

> Replaces legacy `component-specifications/button.md`.

## Purpose

Accessible semantic action button supporting FormaUI variants, sizes, and interactive states without Tailwind CSS or external runtime dependencies.

## API contract (`packages/components/button/spec/contract.ts`)

| Prop           | Values / Type                                                                 | Default     | Notes                                                                   |
| -------------- | ----------------------------------------------------------------------------- | ----------- | ----------------------------------------------------------------------- |
| `variant`      | `'primary' \| 'secondary' \| 'outline' \| 'ghost' \| 'destructive' \| 'link'` | `'primary'` | Maps to `.fu-button--<variant>`                                         |
| `size`         | `'sm' \| 'md' \| 'lg' \| 'icon'`                                              | `'md'`      | Maps to `.fu-button--<size>`                                            |
| `type`         | `'button' \| 'submit' \| 'reset'`                                             | `'button'`  | Prevents accidental form submits                                        |
| `disabled`     | `boolean`                                                                     | `false`     | Native `disabled` attribute                                             |
| `loading`      | `boolean`                                                                     | `false`     | Sets `aria-busy="true"`, disables interaction, shows decorative spinner |
| `loadingLabel` | `string`                                                                      | `'Loading'` | Screen-reader label text rendered inside `.fu-sr-only` while loading    |

## States

Default, hover, focus-visible, active, disabled, loading.

## Accessibility

- Renders native `<button>` (supports `Enter` and `Space`).
- When `size="icon"`, callers must supply an accessible name via `aria-label` or screen-reader-only text.
- Spinner SVG/element uses `aria-hidden="true"` and stops spinning under `prefers-reduced-motion: reduce`.
- Loading currently sets native `disabled` to prevent duplicate activation/submission. Open question: offer optional `aria-disabled` mode for workflows that want loading buttons to remain focusable?

## Framework differences

- **React:** `forwardRef<HTMLButtonElement, ButtonProps>`, `className`, `children`, standard DOM event handlers (`onClick`, etc.).
- **Vue 3:** Native attribute inheritance on root `<button>`, default `<slot />`, standard `@click` listener.

## Source provenance

Original FormaUI implementation inspired by shadcn/ui button variant/size ergonomics and WAI-ARIA button guidelines. No upstream source files copied.
