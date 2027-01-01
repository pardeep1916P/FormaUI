---
name: styling-and-theming
description: Design tokens, SCSS with BEM, motion, themes, and compiled CSS. Use when changing any visual style or token.
---

# Styling and theming skill

## Purpose

Guide token, SCSS, CSS distribution, and theme changes.

## When to use

Use for design tokens, global/base styles, component styles, themes, or customization.

## Required context

Read `requirements/04-styling/`, component styles contracts, and current package boundaries.

## Architecture rules

Author component SCSS in `registry/<name>/styles/<name>.scss`, shared mixins and keyframes in `packages/styles/src/scss`, and token values in `packages/tokens/tokens.css`. Conventions are in `.agent/instructions/coding-standards.md`. Distribute compiled CSS so consumers need no Sass. Prefer semantic tokens and explicit public hooks.

## Development workflow

Trace token use; scope selectors; keep theme changes compatible; build CSS; inspect output and consumer import behavior.

## Validation checklist

Check compilation, cascade/isolation, dark/light contrast, responsive behavior, and token/API documentation.

## Expected deliverables

Source and generated output only where the build requires it, with reproducible commands and updated context.

## Common mistakes

Do not introduce accidental global resets, hard-coded duplicate token values, or require Sass at runtime.
