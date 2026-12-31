# ADR 0007: Framework Adapter Tiers, Meta-Frameworks, and Headless Primitives Strategy

- **Status:** Proposed
- **Date:** 2026-12-31
- **Related requirements:** [`requirements/08-compatibility/FRAMEWORK_SUPPORT.md`](../../../requirements/08-compatibility/FRAMEWORK_SUPPORT.md), [`requirements/08-compatibility/SSR_AND_HYDRATION.md`](../../../requirements/08-compatibility/SSR_AND_HYDRATION.md), [`requirements/03-components/ACCESSIBILITY.md`](../../../requirements/03-components/ACCESSIBILITY.md)

## Context

FormaUI targets universal framework compatibility spanning 5 primary frameworks (React, Vue 3, Svelte 5, Angular, SolidJS), 7 meta-frameworks (Next.js, Nuxt, SvelteKit, Astro, SolidStart, React Router, TanStack Start), and additional ecosystems (Preact, Lit / Web Components, Alpine.js, HTMX, Blazor). Components range from simple native HTML controls (`Button`, `Input`, `Checkbox`, `Dialog`) to complex overlays and data widgets (`Select`, `Combobox`, `Command`, `Date Picker`, `Data Table`).

## Problem

1. Should FormaUI write one generic rendering abstraction (or wrap Web Components everywhere) to cover all frameworks?
2. Should complex interactive components (Tier 2) share state machines (e.g., Zag.js) or wrap framework-native headless libraries (Radix, Reka UI, Bits UI, Angular CDK, Kobalte)?
3. How do meta-frameworks and non-JS/server-first ecosystems (HTMX, Alpine.js, Blazor) fit without multiplying maintenance?

## Options

1. Ship Web Components (`Lit`) as the universal runtime and wrap them in every framework.
2. Hand-roll custom ARIA/focus/positioning logic separately inside every framework.
3. Ship **native framework adapters** for primary frameworks, test meta-frameworks as compatibility layers over those adapters (zero duplicate components), provide **separate integration strategies** for HTMX/Alpine/Blazor, use **native HTML** for Tier 1 components, and run a **focused spike comparing Zag.js vs. framework-native headless primitives** before building Tier 2 widgets.

## Decision

Adopt **Option 3**:

- **Primary frameworks (native implementations):** React, Vue 3 (active), then Svelte 5, Angular, SolidJS (Milestone 3). Never force a generic runtime renderer across frameworks.
- **Meta-frameworks (compatibility targets, NOT separate implementations):** Next.js (must preserve `'use client'` boundaries in React builds/CLI output for stateful/interactive modules), Nuxt, SvelteKit, Astro (already active for showcase), SolidStart, React Router v7, TanStack Start.
- **Additional ecosystems:** Preact & Lit/Web Components evaluate thin adapter/custom-element strategies (Light DOM vs. Shadow DOM CSS token piercing must be decided before Lit implementation). Alpine.js, HTMX, and Blazor use **separate progressive-enhancement / HTML+CSS / JS-interop strategies**, consuming `@formaui/styles` standalone CSS rather than pretending to be JS component adapters.
- **Tier 1 primitives (native HTML first):** `Button`, `Input`, `Textarea`, `Checkbox`, `Radio`, `Label`, `Separator`, `Progress`, `Dialog` (`<dialog>`, per ADR `0002`), and simple display elements (`Card`, `Badge`, `Skeleton`, `Table`). Zero external runtime dependencies.
- **Tier 2 primitives (spike required before implementation):** `Select`, `Combobox`, `Command`, `Popover`, `Tooltip`, `Dropdown Menu`, `Context Menu`, `Slider`, `Tabs`, `Accordion`, `Date Picker`, `Calendar`, `Toast`. Run a documented spike comparing **Zag.js** (shared framework-agnostic state machines) against framework-native headless libraries (Radix UI / React Aria, Reka UI, Bits UI, Angular CDK, Kobalte) measuring bundle size, accessibility completeness, SSR safety, Angular/Lit coverage, and source-copy readability.

## Consequences

- **Positive:** Idiomatic developer experience per framework, native bundle efficiency, honest scope boundaries, and zero premature lock-in to a single headless library before proving Tier 2 trade-offs.
- **Negative:** Requires explicit parity contract tests (`tests/contracts/`) and disciplined specification maintenance as each new primary adapter joins.
- **Explicit non-claim:** No framework or meta-framework may be labeled "supported" or "compatible" until its adapter and compatibility checks execute and pass in CI.
