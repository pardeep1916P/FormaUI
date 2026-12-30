---
name: showcase-development
description: Build and maintain the static Astro showcase site, framework selector, theme switcher, production-backed React/Vue 3 previews, and GitHub Pages configuration.
---

# Showcase Development Skill

## Purpose

Keep the FormaUI public showcase fast, accessible, honest about project status, compatible with GitHub Pages project hosting, and strictly backed by real production components.

## When to activate

- Creating or updating Astro pages, layouts, styles, or navigation under `apps/showcase/`
- Adding or refining component previews under `apps/showcase/src/previews/`
- Updating GitHub Pages base-path configuration or deployment workflow

## Required documentation to read

1. [`requirements/07-showcase/WEBSITE_REQUIREMENTS.md`](../../../requirements/07-showcase/WEBSITE_REQUIREMENTS.md)
2. [`requirements/07-showcase/COMPONENT_PREVIEWS.md`](../../../requirements/07-showcase/COMPONENT_PREVIEWS.md)
3. [`requirements/07-showcase/INTERACTIVE_EXAMPLES.md`](../../../requirements/07-showcase/INTERACTIVE_EXAMPLES.md)
4. [`requirements/07-showcase/GITHUB_PAGES.md`](../../../requirements/07-showcase/GITHUB_PAGES.md)
5. [`apps/showcase/README.md`](../../../apps/showcase/README.md)

## Architectural rules

- Preserve `site: 'https://pardeep1916p.github.io'` and `base: '/forma-ui/'` in `apps/showcase/astro.config.mjs`.
- Prefix internal links and assets with `import.meta.env.BASE_URL` so deep links work on GitHub Pages.
- Keep static pages zero-JS by default; hydrate only interactive component previews and small theme/tab controls.
- Import real production components from `packages/components/` in `apps/showcase/src/previews/<name>/{react,vue3}/`; never duplicate component source.
- Keep showcase-only layout styling isolated from FormaUI's distributable `.fu-*` styles.
- Never claim planned CLI commands or unvalidated components are live/released.

## Development workflow

1. Inspect the production component API and `apps/showcase/src/data/` metadata.
2. Create or update React and Vue 3 preview files importing from `packages/components/`.
3. Ensure theme switching toggles `data-fu-theme="light" | "dark"` using the same tokens distributed to consumers.
4. Keep controls keyboard-accessible (skip link, tablist/tabpanel or buttons with `aria-pressed`, clear labels).
5. Build and typecheck (`pnpm --filter @formaui/showcase typecheck` and `build`) when execution is permitted; otherwise record as pending.

## Validation checklist

- [ ] All internal links respect `import.meta.env.BASE_URL` (`/forma-ui/`).
- [ ] Previews import real `packages/components/` source directly.
- [ ] Light/dark theme switcher works without hydration mismatch warnings.
- [ ] Copyable CLI snippets clearly indicate planned status until CLI ships.
- [ ] Keyboard navigation and responsive layout verified on mobile and desktop viewports.

## Expected deliverables

- Accessible Astro pages/layouts and production-backed React/Vue 3 previews
- Updated preview docs and accurate status labels

## Common mistakes

- Hardcoding root-relative links like `/components/button` instead of `${base}components/button/`
- Copying component JSX/Vue markup into previews instead of importing production components
- Shipping misleading "install now" instructions for an unpublished CLI

## Related skills

- [`component-development`](../component-development/SKILL.md)
- [`styling-and-theming`](../styling-and-theming/SKILL.md)
- [`accessibility`](../accessibility/SKILL.md)
- [`testing-and-validation`](../testing-and-validation/SKILL.md)
