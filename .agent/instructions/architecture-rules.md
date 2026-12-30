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
   - Preserve `base: '/forma-ui/'` for GitHub Pages compatibility.
5. **`packages/cli/` and `registry/` — Future distribution layers.**
   - Keep development source separate from `registry/schemas/`, `registry/manifests/`, and `registry/generated/`.
   - Do not hand-edit generated registry artifacts or implement a speculative full CLI before requirements and security tests are approved.

## Dependency direction

```text
packages/core      <--  packages/components/*/common
packages/core      <--  packages/components/*/{react,vue3}
packages/styles    <--  packages/components/*/styles (tokens/mixins)
packages/components <-- apps/showcase/src/previews/*
packages/components <-- examples/{react,vue3} (future)
packages/components --> registry/generated (future reproducible build)
```

Reverse dependencies are prohibited (for example, `packages/core` must never import from `packages/components` or `apps/showcase`).

## Naming conventions

- CSS class prefix: `fu-` (BEM-inspired: `.fu-block`, `.fu-block__element`, `.fu-block--modifier`).
- CSS custom property prefix: `--fu-`.
- Theme selector attribute: `data-fu-theme="light" | "dark"`.
- Package namespace in workspace: `@formaui/*` (note: future public CLI npm concept is `@forma-ui/cli`; keep internal workspace naming consistent until publication decision is approved).

## Architectural decisions

Material choices (new runtime dependencies, component primitives, breaking API shifts, package publication strategy) must be recorded in `.agent/context/decisions/NNNN-short-title.md` and indexed in `.agent/context/decisions/INDEX.md`.
