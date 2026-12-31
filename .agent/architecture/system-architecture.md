# System Architecture (shadcn/ui Multi-Framework Branch)

## Three Independent Layers

1. **Design Foundation (`packages/tokens/`, `packages/styles/`, `packages/core/`):**
   - Authoritative design tokens as CSS Custom Properties (`--ui-*`) in `packages/tokens/tokens.css` (light + `[data-theme="dark"]`).
   - Modular Dart Sass (`packages/styles/src/scss/`) providing mixins/variables/animations, compiled to standalone CSS (`formaui.css`, `components.css`, opt-in `reset.css`).
   - Tiny zero-dependency `cn()` utility in `packages/core/`.
2. **Component Registry (`registry/<name>/`):**
   - Single canonical source per component: `metadata.json`, `react/ts/<name>.tsx` (adapted from `shadcn-ui/ui` `new-york-v4`, MIT License, Copyright (c) 2023 shadcn), AST-generated `react/js/<name>.jsx`, `styles/<name>.scss`, and compiled `styles/<name>.css`.
   - Zero Tailwind CSS, zero `class-variance-authority`, zero `tailwind-merge`.
   - Accessible interactive primitives powered by unified `radix-ui`.
   - Planned next: native `vue/` (`ts`/`js`), `svelte/` (`ts`/`js`), `angular/` (`ts`), `solid/` (`ts`/`js`).
3. **Distribution & Showcase (`apps/showcase/`, future `packages/cli/`, future framework npm packages):**
   - `apps/showcase/` — `ui.shadcn.com`-inspired Astro documentation site importing real `registry/` components and compiled `@formaui/styles/css`.
   - Future CLI (`npx formaui init | add <name>`): framework + JS/TS + package-manager detection, conflict-safe source copying.
   - Future npm packages (`@formaui/react`, `@formaui/vue`, etc.): thin ESM + `.d.ts` shells derived from `registry/`.

## Tailwind CSS Policy

Tailwind CSS is **strictly optional** and never required by default installations. Optional Tailwind integration maps `--ui-*` tokens inside `@theme` without mixing utility classes into canonical component sources.
