---
name: styling-and-theming
description: Author modular SCSS, semantic CSS custom properties, isolated component styles, light/dark themes, and consumer-ready compiled CSS without requiring Sass or Tailwind.
---

# Styling and Theming Skill

## Purpose

Maintain FormaUI's styling system so SCSS remains a clean authoring format while consumers receive dependency-free, leak-free, customizable CSS.

## When to activate

- Adding or changing design tokens in `packages/core/src/tokens/` or `packages/styles/`
- Authoring component styles under `packages/components/*/styles/`
- Updating light/dark themes or CSS distribution artifacts
- Auditing CSS isolation, cascade layers, contrast, or custom property naming

## Required documentation to read

1. [`requirements/04-styling/DESIGN_TOKENS.md`](../../../requirements/04-styling/DESIGN_TOKENS.md)
2. [`requirements/04-styling/SCSS_ARCHITECTURE.md`](../../../requirements/04-styling/SCSS_ARCHITECTURE.md)
3. [`requirements/04-styling/CSS_DISTRIBUTION.md`](../../../requirements/04-styling/CSS_DISTRIBUTION.md)
4. [`requirements/04-styling/THEMING.md`](../../../requirements/04-styling/THEMING.md)
5. [`requirements/04-styling/CUSTOMIZATION.md`](../../../requirements/04-styling/CUSTOMIZATION.md)
6. [`.agent/context/decisions/0003-scss-authoring-css-distribution.md`](../../context/decisions/0003-scss-authoring-css-distribution.md)

## Architectural rules

- Author in Dart Sass (`@use` / `@forward`) under `packages/styles/src/scss/` and `packages/components/<name>/styles/<name>.scss`.
- Never require consumers to install Sass or Tailwind CSS.
- Prefix all classes with `fu-` (BEM: `.fu-component`, `.fu-component__element`, `.fu-component--modifier`) and all custom properties with `--fu-`.
- Switch themes via `[data-fu-theme='light']` (default alongside `:root`) and `[data-fu-theme='dark']`.
- Never ship bare global element resets (`*`, `body`, `button`, `input`).
- Respect `prefers-reduced-motion: reduce` for transitions and spinner animations.
- Do not hand-edit generated output once a real Sass build runs; if a temporary hand-authored `.css` mirror exists before `sass` is installed, label it explicitly.

## Development workflow

1. Check existing semantic tokens before adding new `--fu-*` variables.
2. Add or adjust SCSS abstracts (`_variables.scss`, `_mixins.scss`, `_functions.scss`), tokens, themes, or component partials.
3. Update matching CSS distribution files (run Sass compile when permitted, or keep explicit mirror notice when builds cannot run).
4. Verify light and dark theme token parity and WCAG contrast intent.
5. Document new CSS custom properties and public modifier classes in component READMEs and showcase token docs.

## Validation checklist

- [ ] No hardcoded duplicate colors/radii/shadows in component SCSS where `--fu-*` tokens exist.
- [ ] All component selectors scoped under `.fu-*`.
- [ ] No `!important` hacks or nesting deeper than 3 levels.
- [ ] Light and dark themes both define every semantic token.
- [ ] Focus-visible styles remain clearly visible in both themes.
- [ ] Reduced-motion handling present for animated elements.

## Expected deliverables

- Modular SCSS partials and matching distributable CSS (with honest build-status label if uncompiled)
- Updated token reference and component styling docs

## Common mistakes

- Using deprecated `@import` instead of `@use` / `@forward`
- Adding global resets that break host consumer applications
- Using color alone to convey error, disabled, or active states
- Putting `.css` output only inside a gitignored `dist/` directory when consumers/CI haven't run the build

## Related skills

- [`component-development`](../component-development/SKILL.md)
- [`accessibility`](../accessibility/SKILL.md)
- [`showcase-development`](../showcase-development/SKILL.md)
- [`project-architecture`](../project-architecture/SKILL.md)
