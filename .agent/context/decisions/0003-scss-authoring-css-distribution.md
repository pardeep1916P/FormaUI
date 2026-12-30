# ADR 0003: Author in SCSS with `.fu-*` Scoping and Distribute Standalone CSS

- **Status:** Proposed
- **Date:** 2026-12-30
- **Related requirements:** [`requirements/04-styling/SCSS_ARCHITECTURE.md`](../../../requirements/04-styling/SCSS_ARCHITECTURE.md), [`requirements/04-styling/CSS_DISTRIBUTION.md`](../../../requirements/04-styling/CSS_DISTRIBUTION.md), [`requirements/04-styling/THEMING.md`](../../../requirements/04-styling/THEMING.md)

## Context

shadcn/ui assumes Tailwind CSS utility classes inside consumer projects. FormaUI explicitly rejects mandatory Tailwind CSS or Sass requirements for consumers while authoring maintainable stylesheets in SCSS.

## Problem

How should FormaUI author reusable styling foundations, avoid polluting consumer CSS, support light/dark runtime theming, and distribute ready-to-use CSS?

## Options

1. Tailwind utility classes with `class-variance-authority` and `tailwind-merge`.
2. CSS-in-JS runtime styling.
3. Modular Dart Sass (`@use` / `@forward`) authoring using `--fu-*` CSS custom properties and `.fu-*` BEM classes, compiled to standalone CSS for consumers and themed via `data-fu-theme="light" | "dark"`.

## Decision

Adopt **Option 3**. Define semantic design tokens as `--fu-*` CSS custom properties on `:root, [data-fu-theme='light']` and `[data-fu-theme='dark']`. Scope every component rule under `.fu-*` with zero bare HTML element resets. Provide a zero-dependency `cx()` utility in `packages/core`.

## Consequences

- **Positive:** Framework-agnostic styling, zero runtime styling cost, no Tailwind or Sass requirement for consumers, safe adoption inside legacy and modern host apps.
- **Negative:** Requires installing `sass` in `packages/styles` to automate CSS compilation. Until `sass` is installed and executed, temporary hand-authored CSS mirrors must be kept clearly labeled and replaced as soon as compilation runs.
