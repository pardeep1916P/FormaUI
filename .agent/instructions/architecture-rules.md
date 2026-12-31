# Architecture Rules

## Layer separation

Enforce the following package and directory boundaries at all times:

1. **`packages/core/` — Framework-independent foundation only.**
   - May contain design tokens, theme metadata, class-name helpers, deterministic ID/ARIA helpers, pure DOM accessibility helpers guarded for SSR, and shared constants.
   - Must **never** import `react`, `react-dom`, `vue`, `astro`, or any framework-specific lifecycle, hook, or rendering module.
2. **`packages/styles/` — SCSS authoring and CSS distribution.**
   - Author design tokens, abstracts, mixins, base helpers, and themes in SCSS under `src/scss/`.
   - Distribute compiled CSS so consumers never need Sass or Tailwind.
   - Never inject destructive global resets targeting bare HTML elements (`*`, `button`, `input`, `body`, `h1`, etc.).
3. **`packages/components/<name>/` — Production component source.**
   - Keep `spec/` (framework-independent contracts), `common/` (pure class/ARIA builders), `react/` (native React), `vue3/` (native Vue 3), `styles/` (component SCSS + consumer CSS), and `tests/` (behavior/contract test specs or tests) strictly separated.
   - Do not force framework-specific rendering, hooks, refs, or reactivity into `spec/` or `common/`.
   - Do not put showcase demos, mock data, or documentation pages inside `packages/components/`.
4. **`apps/showcase/` — Astro documentation and preview app.**
   - Preview code under `apps/showcase/src/previews/<component>/{react,vue3}/` must import the real production components from `packages/components/`.
   - Never duplicate or fork production component internals inside the showcase.
   - Preserve `base: '/FormaUI/'` (exact case) for GitHub Pages compatibility.
5. **`packages/{react,vue,...}/`, `packages/cli/`, and `registry/` — Dual distribution layers (ADR `0005`).**
   - Derive **both** thin per-framework npm adapter shells and `registry/generated/` artifacts directly from canonical `packages/components/<name>/` source — zero duplicated component implementations.
   - Keep development source separate from `registry/schemas/`, `registry/manifests/`, and `registry/generated/`.
   - Do not hand-edit generated registry artifacts or implement speculative empty packages ahead of their milestone.

## Dependency direction

```text
packages/core      <--  packages/components/*/common
packages/core      <--  packages/components/*/{react,vue3}
packages/styles    <--  packages/components/*/styles (tokens/mixins)
packages/components <-- packages/{react,vue,svelte,angular,solid,lit} (planned thin npm shells)
packages/components <-- apps/showcase/src/previews/*
packages/components <-- examples/* (planned meta-framework compatibility apps)
packages/components --> registry/generated (planned reproducible build)
```

Reverse dependencies are prohibited (for example, `packages/core` must never import from `packages/components` or `apps/showcase`).

## Naming conventions

- CSS class prefix: `fu-` (BEM-inspired: `.fu-block`, `.fu-block__element`, `.fu-block--modifier`).
- CSS custom property prefix: `--fu-`.
- Theme selector attribute: `data-fu-theme="light" | "dark"`.
- Package namespace in workspace: `@formaui/*` (note: future public CLI npm concept is `@forma-ui/cli`; keep internal workspace naming consistent until publication decision is approved).

## Architectural decisions

Material choices (new runtime dependencies, component primitives, breaking API shifts, package publication strategy) must be recorded in `.agent/context/decisions/NNNN-short-title.md` and indexed in `.agent/context/decisions/INDEX.md`.
