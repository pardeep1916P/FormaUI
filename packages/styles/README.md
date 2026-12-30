# `@formaui/styles` — SCSS Source and Standalone CSS

**Status:** Compiled and verified via `sass@2.3.0`.

## Layout

- `src/scss/abstracts/` — Dart Sass variables, functions, and mixins (`@use` / `@forward`).
- `src/scss/base/` — Non-color semantic CSS custom properties (`_tokens.scss`) and `.fu-sr-only` helper (`_helpers.scss`).
- `src/scss/themes/` — Monochrome Zinc `:root, [data-fu-theme='light']` and `[data-fu-theme='dark']` themes.
- `src/scss/index.scss` — Main SCSS entry point.
- `css/` — Compiled standalone CSS (`formaui.css`, `tokens.css`, `themes.css`, `helpers.css`). Consumers need neither Sass nor Tailwind CSS.

## Build command

```sh
pnpm --filter @formaui/styles build
```

Compiles foundation SCSS and all four component stylesheets (`button`, `input`, `checkbox`, `dialog`) into standalone `.css` files.

See [SCSS architecture](../../requirements/04-styling/SCSS_ARCHITECTURE.md) and [CSS distribution](../../requirements/04-styling/CSS_DISTRIBUTION.md).
