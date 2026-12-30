# Showcase Website

**Status: implemented** (static pages & foundation authored; not yet built or verified)

## Requirements

- Home page explaining FormaUI vision, honest early-stage status, and navigation to Components, Design Tokens, and Architecture.
- Component gallery listing implemented components (`Button`, `Input`, `Checkbox`, `Dialog`) and clearly distinguishing deferred proposals (`Select`).
- Dynamic component detail pages (`/components/<slug>/`) with:
  - Accessible React / Vue 3 framework selector
  - Live production-backed interactive previews
  - Props / API table and React vs. Vue 3 differences
  - Accessibility & styling tokens reference
  - Clearly labeled _planned_ CLI installation snippet
  - Source provenance note
- Design tokens page rendering actual `--fu-*` CSS custom properties.
- Architecture page summarizing boundaries and `.agent/` workflow.
- Global light/dark theme switcher using `data-fu-theme`.

## Constraints

- Static Astro site (`apps/showcase/`) configured with `site: 'https://pardeep1916p.github.io'` and `base: '/forma-ui/'`.
- Zero duplicated production component code inside `apps/showcase/`.
- Prefix internal links with `import.meta.env.BASE_URL`.

## Related documents

- [Component previews](COMPONENT_PREVIEWS.md)
- [Interactive examples](INTERACTIVE_EXAMPLES.md)
- [GitHub Pages](GITHUB_PAGES.md)
