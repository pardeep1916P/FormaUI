# Framework Support & Compatibility Matrix

**Status: proposed**

> **Strict honesty rule:** Never mark any framework, meta-framework, or version range as **Supported** or **Verified** until automated build, SSR/hydration (where applicable), accessibility, and interactive compatibility tests actually execute and pass in CI.

## 1. Primary frameworks (native component adapters)

| Framework    | Target range           | Current status                             | Adapter location                 | Packaging shell (planned) | Notes / Verification state                                                                                                     |
| ------------ | ---------------------- | ------------------------------------------ | -------------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **React**    | 18.x / 19.x            | **In progress (build/type/lint verified)** | `packages/components/*/react/`   | `packages/react/` (M2)    | Pinned to `19.3.1` in showcase; uses `forwardRef` + `useId()`. Runtime Vitest/Playwright tests pending M2.                     |
| **Vue 3**    | 3.5+                   | **In progress (build/SSR/lint verified)**  | `packages/components/*/vue3/`    | `packages/vue/` (M2)      | Pinned to `3.5.48` in showcase; `<script setup lang="ts">`, `useId()` requires Vue 3.5+. `vue-tsc` & runtime tests pending M2. |
| **Svelte 5** | 5.x (runes)            | **Planned (M3)**                           | `packages/components/*/svelte/`  | `packages/svelte/` (M3)   | Runes (`$props`, `$state`, `$bindable`), snippets, `@sveltejs/package`. Not started.                                           |
| **Angular**  | 18+ / 19+ (standalone) | **Planned (M3)**                           | `packages/components/*/angular/` | `packages/angular/` (M3)  | Standalone components, signals, `ControlValueAccessor`, `ng-packagr` APF. Not started.                                         |
| **SolidJS**  | 1.8+                   | **Planned (M3)**                           | `packages/components/*/solid/`   | `packages/solid/` (M3)    | Fine-grained reactivity, `splitProps`, `Show`/`For`, no prop destructuring. Not started.                                       |

## 2. Meta-frameworks (compatibility targets over primary adapters)

Meta-frameworks are **NOT** separate component implementations. They consume the matching primary framework adapter and undergo dedicated SSR, routing, bundling, and hydration verification in Milestone 4 (`examples/*` + `tests/compatibility/`).

| Meta-framework           | Underlying adapter                     | Current status                            | Key compatibility requirements                                                                                                                         |
| ------------------------ | -------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Astro**                | React / Vue 3 (later Svelte/Solid/Lit) | **In progress (showcase build verified)** | `apps/showcase` (`astro@7.5.5`) builds static islands cleanly with React `19.3.1` and Vue `3.5.48`. Automated hydration Playwright test pending M2/M4. |
| **Next.js** (App Router) | React                                  | **Planned (M4)**                          | Must emit/preserve `'use client'` directives on stateful/interactive modules; pure presentational modules stay RSC-safe.                               |
| **Nuxt**                 | Vue 3                                  | **Planned (M4)**                          | SSR/hydration parity, `useId()` consistency, auto-import compatibility, CSS import handling.                                                           |
| **SvelteKit**            | Svelte 5                               | **Planned (M4)**                          | SSR/hydration, form actions compatibility, CSS loading.                                                                                                |
| **SolidStart**           | SolidJS                                | **Planned (M4)**                          | Streaming SSR/hydration, client-only browser-global guards.                                                                                            |
| **React Router** (v7)    | React                                  | **Planned (M4)**                          | Framework-mode SSR/hydration, progressive enhancement form compatibility.                                                                              |
| **TanStack Start**       | React                                  | **Planned (M4)**                          | SSR/hydration, bundler subpath `exports` resolution.                                                                                                   |

## 3. Additional ecosystems (phased, strategy-appropriate)

| Ecosystem                | Strategy                                                                   | Current status   | Notes / Integration approach                                                                                                      |
| ------------------------ | -------------------------------------------------------------------------- | ---------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **Preact**               | Evaluate `preact/compat` vs. thin adapter                                  | **Planned (M8)** | Verify `preact/compat` compatibility before maintaining a dedicated adapter package.                                              |
| **Lit / Web Components** | Native Custom Elements (`packages/components/*/lit/`)                      | **Planned (M8)** | Decide Light DOM vs. Shadow DOM CSS token piercing + Custom Elements Manifest. Doubles as interop bridge for server-first stacks. |
| **Alpine.js**            | **Separate strategy:** `@formaui/styles` CSS + `Alpine.data()` helpers     | **Planned (M8)** | Progressive enhancement directives over semantic HTML; not a component compiler adapter.                                          |
| **HTMX**                 | **Separate strategy:** `@formaui/styles` CSS + HTML recipes + swap re-init | **Planned (M8)** | Server-rendered semantic HTML + native `<dialog>` + event delegation surviving `htmx:afterSwap`.                                  |
| **Blazor**               | **Separate strategy:** Razor Class Library + CSS + JS interop / Lit        | **Planned (M8)** | Separate .NET packaging outside the pnpm core build; consumes compiled CSS & optional Lit elements.                               |

## 4. Other ecosystems evaluated

| Ecosystem                       | Decision              | Rationale                                                                                                                                      |
| ------------------------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Qwik**                        | **Deferred / Watch**  | Resumability (`$()` optimizer boundaries) requires distinct compilation patterns. Re-evaluate post-M8 only with demonstrated community demand. |
| **Vue 2**                       | **Out of core scope** | Legacy Options API lacks `<script setup>` and `useId()`. If ever maintained externally, keep strictly isolated from `vue3/`.                   |
| **Ember / Marko / static HTML** | **CSS-only today**    | Standalone `@formaui/styles` compiled CSS works conceptually without framework JS (unverified outside current showcase).                       |

## Related documents

- [Build tool support](BUILD_TOOL_SUPPORT.md)
- [SSR and hydration](SSR_AND_HYDRATION.md)
- [Browser support](BROWSER_SUPPORT.md)
- [ADR 0007](../../.agent/context/decisions/0007-framework-adapter-and-headless-primitives-strategy.md)
- [Roadmap (M0–M8)](../00-project-overview/ROADMAP.md)
