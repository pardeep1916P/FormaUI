# SCSS Architecture

**Status: proposed** (initial SCSS structure authored in `packages/styles/src/scss/`; `sass` not yet installed)

## Organization

```text
packages/styles/src/scss/
  abstracts/
    _variables.scss      # Compile-time breakpoints, prefixes, sizing helpers
    _functions.scss      # Helper functions (for example token() CSS var helper)
    _mixins.scss         # focus-ring, sr-only, reduced-motion, control-reset
    _index.scss          # @forward abstracts
  base/
    _tokens.scss         # Non-color CSS custom properties (:root)
    _helpers.scss        # Scoped utility helper (.fu-sr-only)
    _index.scss
  themes/
    _light.scss          # :root, [data-fu-theme='light']
    _dark.scss           # [data-fu-theme='dark']
    _index.scss
  index.scss             # Main entry forwarding tokens, themes, and helpers
```

Per-component styles live beside each component under `packages/components/<name>/styles/<name>.scss` so source-first CLI installation stays self-contained.

## Rules

- Use Dart Sass `@use` / `@forward` exclusively (never deprecated `@import`).
- Prefix all classes with `fu-` and follow BEM (`.fu-block`, `.fu-block__element`, `.fu-block--modifier`).
- Never emit bare global resets (`*`, `body`, `button`, `input`, `h1`).
- Keep nesting at most 3 levels deep and avoid `!important`.

## Related documents

- [Design tokens](DESIGN_TOKENS.md)
- [CSS distribution](CSS_DISTRIBUTION.md)
- [ADR 0003](../../.agent/context/decisions/0003-scss-authoring-css-distribution.md)
