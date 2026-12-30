# System Architecture

**Status: proposed** (initial foundation implemented on disk, unvalidated)

## Purpose and scope

Describe FormaUI's multi-framework, source-first system layers and dependency boundaries.

## Architectural layers

1. **Shared core (`packages/core/`):** Pure TypeScript tokens metadata, theme helpers, constants, class-name helper (`cx`), deterministic ID/ARIA helpers, and SSR-safe focus utilities. Zero framework dependencies.
2. **Styling system (`packages/styles/`):** Modular Dart Sass (`src/scss/`) authoring semantic `--fu-*` CSS custom properties, `.fu-*` scoping, and light/dark themes, distributed as standalone CSS requiring neither Sass nor Tailwind.
3. **Component source (`packages/components/<name>/`):** Each component separates `spec/` (contracts), `common/` (pure class/ARIA builders), `react/` (native React 18/19), `vue3/` (native Vue 3.5+ SFC), `styles/` (SCSS + consumer CSS), and `tests/`.
4. **Showcase (`apps/showcase/`):** Static Astro site with React and Vue 3 integrations, hosting documentation, token reference, framework/theme selectors, and production-backed previews.
5. **Future distribution (`packages/cli/`, `registry/`):** Deferred `forma` (`@forma-ui/cli`) source installer and versioned registry schemas/manifests/generated artifacts.

## Non-functional constraints

- Prefer pnpm workspaces directly; avoid Nx/Turborepo until a measurable bottleneck justifies them.
- Keep framework rendering, hooks, refs, and reactivity out of `packages/core/`, `spec/`, and `common/`.
- Preserve zero global CSS leakage.
- Keep agent configuration (`.agent/`) separate from product code.

## Related documents

- [Repository architecture](REPOSITORY_ARCHITECTURE.md)
- [Component architecture](COMPONENT_ARCHITECTURE.md)
- [Shared foundation](SHARED_FOUNDATION.md)
- [ADRs](../../.agent/context/decisions/INDEX.md)
