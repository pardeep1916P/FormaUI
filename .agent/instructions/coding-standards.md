# Coding standards

## Components

- Author in TypeScript. Never edit generated React or Vue JavaScript; run `pnpm generate:js`.
- Import class joining from `@formaui/core` (`cn`). Keep that exact specifier: the CLI and package builder rewrite it by string match.
- Put `data-slot="<part>"` on every rendered part, plus `data-variant` and `data-size` where they apply.
- Accept a consumer class last (`className` in React, `class` elsewhere) and spread remaining props onto the root element.
- Keep prop names and values for `variant` and `size` identical across frameworks.
- React uses `radix-ui` primitives, exposes compound parts (`Dialog`, `DialogTrigger`, `DialogContent`), and starts interactive files with `'use client'`.
- Vue has no runtime dependency beyond `vue`. Composite components are single SFCs driven by props and slots (`Tabs` takes `tabs`, `Select` takes `options`, `Accordion` and `DropdownMenu` take `items`), with `modelValue` or `open` for state. This API differs from React by design today; do not document them as interchangeable.
- Svelte uses runes, SolidJS uses `splitProps` and callback refs, Angular uses standalone components with signal inputs.
- Keep the shadcn/ui attribution header in adapted files and the `attribution` block in `metadata.json`.

## SCSS and BEM

- Component styles go in `registry/<name>/styles/<name>.scss`, starting with `@use 'abstracts' as ab;`.
- One block per component: `.#{ab.$prefix}-<name>`, then `__element` and `--modifier`. Sizes are modifiers named `--size-<size>`.
- Style interaction state from attributes (`[data-state='open']`, `:disabled`, `[aria-invalid='true']`), not extra state classes.
- Use the shared mixins `focus-ring`, `focus-ring-invalid`, `svg-reset`, `sr-only`, and `respond-above`.
- No Tailwind utilities, `@apply`, or bare element selectors. Global resets belong only in the opt-in `reset.scss`.

## Tokens and theming

- Colors, radii, shadows, type, durations, easings, and z-index come from `--ui-*` properties in `packages/tokens/tokens.css`. Component SCSS contains no hex colors; keep it that way.
- Light values sit on `:root, [data-theme='light']`, dark values on `[data-theme='dark']`. A new color token needs both.
- `tokens.json` is maintained separately and nothing checks it against `tokens.css`; update both together.
- The showcase sets `data-theme` on `<html>` and stores the choice in `localStorage` under `formaui-theme`.

## Motion

- Use `--ui-transition-fast` (160ms), `--ui-transition-normal` (260ms), and the `--ui-ease-*` curves. Exits run shorter than entrances.
- Animate `opacity` and `transform`. Accordion height is the existing exception.
- Shared `@keyframes` live in `packages/styles/src/scss/index.scss`, which also holds the `prefers-reduced-motion` rule for every `ui-` class. The style build copies what each component needs into its own CSS file, so never define keyframes in a component.

## Accessibility

- Prefer native elements, then the documented ARIA pattern. Radix supplies semantics and keyboard handling in React; the other frameworks implement them by hand, so check each one separately.
- Every interactive part needs a visible `:focus-visible` ring, full keyboard operation, and an accessible name. Overlays return focus on close.
- Target WCAG 2.2 AA in both themes. No automated accessibility or contrast check exists, so say so when reporting.

## Documentation site

- Component pages are generated from `apps/showcase/src/pages/components/[slug].astro` and `src/data/registry.ts`, which reads each `metadata.json`.
- Previews import through the `@registry` alias. Build links from the Astro base path; it is `/` on Vercel and `/FormaUI1/` elsewhere.
- Show plain import and tag snippets. Do not list a framework as supported before its status says so.

## Repository

- ESM only, Prettier formatting (100 columns, single quotes), new dependencies saved at exact versions, Node `>=22.23.4`, pnpm `12.31.0`.
- Never commit secrets, `.env` files, `dist/`, or temporary output.
- Conventional commit subjects (`feat(components): …`). Do not push, force-push, or rewrite history without explicit permission.
