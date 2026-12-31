# Development Roadmap (Milestones 0–8)

**Status: proposed**

This roadmap sequences FormaUI from the current v0.1 alpha baseline into a universal, dual-distributed (npm + CLI/registry) open-source UI design system. No arbitrary calendar deadlines are assigned; progression is gated strictly by acceptance criteria and verified evidence.

## Dependency graph and parallel tracks

```text
M0 (Architecture & foundation)
 └─▶ M1 (Design tokens, themes & shared styles)
      └─▶ M2 (React & Vue 3 QA + npm packaging + import decoupling)
           ├──▶ M3 (Svelte 5, Angular, SolidJS adapters)        [parallel after M2 contracts]
           ├──▶ M4 (Meta-framework SSR/RSC/hydration matrix)    [parallel for React/Vue; expands with M3]
           └──▶ M5 (CLI & registry implementation)              [depends on M2 decoupled imports & schema]
                 └─▶ M6 (npm publishing & Changesets automation) [depends on M2 + M5 parity]
                      └─▶ M7 (Docs, playground & comprehensive QA) [parallel polish after M4/M5/M6]
                           └─▶ M8 (Public release & ecosystem expansion: Preact, Lit, Alpine, HTMX, Blazor)
```

- **Critical path:** `M0 -> M1 -> M2 -> M5 -> M6 -> M7 -> M8`.
- **Parallelizable after M2:** `M3` (Svelte 5 / Angular / SolidJS adapters) and `M4` (Next.js / Nuxt / React Router / TanStack Start compatibility harnesses) can run concurrently with `M5` (CLI & registry) once `packages/components/*/common/` stops using relative `../../../core/src` imports and component contracts stabilize.

---

## Milestone 0 — Architecture and Project Foundation

- **Current state:** Substantially complete on disk (validation & review pending).
- **Objectives:** Lock architecture boundaries, dual-distribution single-source model, tech-stack evaluation, `.agent/` governance, and baseline CI/registry schema validation without adding speculative dependencies or fake packages.
- **Tasks:**
  1. Audit repository and reconcile existing FormaUI layout with Universal UI dual-distribution architecture (ADR `0004`–`0007`).
  2. Document tech-stack trade-offs, framework compatibility tiers, component categories/standards, QA strategy, and Milestones 0–8.
  3. Add `.agent/verification/` runbooks, zero-duplication `.agent/requirements/` & `.agent/decisions/` indexes, and missing framework/packaging/verification skills.
  4. Author Draft 2020-12 JSON Schemas in `registry/schemas/` and stdlib validator `scripts/validation/validate_registry.py` wired into CI.
- **Dependencies:** None.
- **Deliverables:** ADRs `0001`–`0007`, `DISTRIBUTION_ARCHITECTURE.md`, `ROADMAP.md`, updated `requirements/`, `.agent/verification/`, 17 local skills, `registry/schemas/*.json`, `validate_registry.py`, passing CI config.
- **Acceptance criteria:** Zero duplicate component sources; zero unverified compatibility claims; root configs minimal; ADRs recorded with options and consequences; schema validator rejects traversal, invalid hashes, and unknown frameworks.
- **Testing requirements:** `pnpm lint`, `pnpm typecheck`, `pnpm validate:context`, `pnpm validate:registry`, `pnpm build`.
- **Completion conditions:** All static and schema checks pass locally and in CI, and maintainer reviews/approves ADRs `0001`–`0007`.

---

## Milestone 1 — Design Tokens, Themes, and Shared Styles

- **Current state:** Initial Zinc light/dark tokens, Dart Sass pipeline (`sass@2.3.0`), and `.fu-*` scoping exist; audit and completeness work remain.
- **Objectives:** Finalize the framework-independent design foundation before scaling past the initial 4 components.
- **Tasks:**
  1. Audit token parity between `packages/core/src/tokens/` and `packages/styles/src/scss/base/_tokens.scss` (automate a parity check script).
  2. Define semantic breakpoint tokens, z-index layers, spacing/type scales, and scoped CSS reset/opt-in base layer (`@formaui/styles/reset` opt-in, never forced global leakage).
  3. Define WCAG 2.2 AA contrast audit script across light and dark themes for all semantic foreground/background pairs.
  4. Formalize icon integration contract (SVG slot/children consumer ownership; no forced icon library dependency inside components).
  5. Document responsive container/utility classes and custom-theme override recipes.
- **Dependencies:** M0.
- **Deliverables:** Verified token parity check, opt-in reset stylesheet, light/dark contrast report, finalized `DESIGN_TOKENS.md` and `THEMING.md`.
- **Acceptance criteria:** 100% token name alignment between `packages/core` and `packages/styles`; zero bare element resets in default `formaui.css`; contrast ratios >= 4.5:1 for normal text and >= 3:1 for UI/large text across both themes.
- **Testing requirements:** Sass compile check, token parity script, automated contrast check (or Playwright computed-style check).
- **Completion conditions:** All deliverables green with zero contrast failures in light/dark themes.

---

## Milestone 2 — React and Vue 3 Foundations, QA Harness, and Packaging Prep

- **Current state:** 4 components (`button`, `input`, `checkbox`, `dialog`) implemented in React & Vue 3 (build/type/lint verified only; no runtime tests, no `vue-tsc`, no npm bundle build yet).
- **Objectives:** Make React and Vue 3 production-verifiable before adding new frameworks or scaling component count.
- **Tasks:**
  1. Verify `typescript@6.0.3` compatibility with `vitest`, `vue-tsc`, ESLint framework plugins (`eslint-plugin-vue`, `eslint-plugin-react-hooks`, `eslint-plugin-jsx-a11y`), and bundlers (`tsdown`/Vite); pin compatible versions.
  2. Replace relative `../../../core/src` imports in `packages/components/*/common/classes.ts` with `@formaui/core`.
  3. Install `vitest`, `@testing-library/react`, `@testing-library/vue`, `jsdom`, `@playwright/test`, `@axe-core/playwright`, and `vue-tsc`.
  4. Implement real unit/contract/parity tests for `core`, `button`, `input`, `checkbox`, and `dialog` plus Playwright real-browser tests for native `<dialog>` (focus trap, focus return, Escape cancel, drag-safe backdrop, scroll lock), keyboard navigation, and axe-core audits.
  5. Create thin npm adapter shell packages `packages/react/` (`@formaui/react`) and `packages/vue/` (`@formaui/vue`) re-exporting from canonical `packages/components/*/{react,vue3}/` (zero duplicated source!), preserving `'use client'` directives on interactive React modules, ESM, `.d.ts`, `sideEffects: false`, and subpath exports (`./button`, `./input`, `./checkbox`, `./dialog`).
  6. Evaluate Turborepo (`turbo.json`) now that `core`, `styles`, `react`, `vue`, and `showcase` form >=4 compiled packages.
  7. Run **Tier 2 headless primitives spike** (`Select` + `Popover`): Zag.js vs. framework-native (`@radix-ui` / Reka UI / Bits UI / Angular CDK / Kobalte); record ADR `0008`.
  8. Expand Forms/Overlays/Data Display systematically only after the 4 initial components pass full QA (starting with `textarea`, `label`, `radio`, `switch`, `card`, `badge`, `separator`, `skeleton`, then `select` after ADR `0008`).
- **Dependencies:** M1.
- **Deliverables:** Passing Vitest + Playwright + axe-core + `vue-tsc` suites; `@formaui/react` and `@formaui/vue` buildable workspace shells; ADR `0008` (Tier 2 primitives).
- **Acceptance criteria:** Zero console/hydration errors; 0 critical/serious axe violations on all 4 components in light & dark themes; Dialog keyboard/backdrop/focus return green in Chromium/Firefox/WebKit; `packages/react` and `packages/vue` build ESM + `.d.ts` directly from canonical source; tree-shaking smoke check passes.
- **Testing requirements:** Unit, contract parity, `vue-tsc`, ESLint a11y, Playwright functional + axe + visual baseline screenshots, package `exports` check (e.g., `publint` / `attw`).
- **Completion conditions:** All 4 initial components reach **Verified** status in `COMPONENT_STATUS.md` for React & Vue 3.

---

## Milestone 3 — Svelte 5, Angular, and SolidJS Adapters

- **Objectives:** Prove universal multi-framework viability over the exact same canonical specs, helpers, and CSS.
- **Tasks:**
  1. Build native `svelte/`, `angular/`, and `solid/` subdirectories inside canonical `packages/components/{button,input,checkbox,dialog}/` (no generic wrapper).
  2. Add thin packaging shells `packages/svelte/` (`@sveltejs/package`), `packages/angular/` (`ng-packagr`, standalone + signals + `ControlValueAccessor`), and `packages/solid/` (`tsdown`/Vite Solid preset).
  3. Add framework-specific contract parity tests in `tests/contracts/` and Astro showcase islands for Svelte/Solid (and embedded/standalone preview strategy for Angular).
  4. Apply Tier 2 ADR `0008` decision consistently across new adapters.
- **Dependencies:** M2 (stable contracts, `@formaui/core` imports, ADR `0008`).
- **Deliverables:** `@formaui/svelte`, `@formaui/angular`, `@formaui/solid` workspace packages passing parity tests for the initial component set.
- **Acceptance criteria:** Behavioral and WCAG parity with React/Vue 3; idiomatic APIs (Svelte 5 runes, Angular signals + CVA, Solid `splitProps`); zero copied specs or stylesheets.
- **Testing requirements:** Framework unit tests (`@testing-library/svelte`, Angular TestBed, `@solidjs/testing-library`), typecheck (`svelte-check`, `ngc`, `tsc`), Playwright + axe-core.
- **Completion conditions:** Initial 4 components verified in each framework before marking that framework **Supported** in `FRAMEWORK_SUPPORT.md`.

---

## Milestone 4 — Meta-Framework Compatibility (SSR, RSC, Hydration)

- **Objectives:** Verify real consumer apps across meta-frameworks without creating duplicate component implementations.
- **Tasks:**
  1. Create minimal consumer apps under `examples/` for: **Next.js** (App Router RSC + `'use client'`), **Nuxt** (SSR/hydration), **SvelteKit**, **Astro** (already live in showcase, add clean consumer example), **SolidStart**, **React Router v7**, and **TanStack Start**.
  2. Run production builds, SSR renders, and Playwright hydration mismatch assertions (0 console warnings/errors) for every meta-framework app in CI (`tests/compatibility/`).
  3. Fix any bundler CSS import, `'use client'`, `useId()`, or browser-global leaks discovered.
- **Dependencies:** M2 for React/Vue meta-frameworks; M3 for SvelteKit/SolidStart.
- **Deliverables:** Runnable `examples/*` apps + CI compatibility workflow + verified rows in `FRAMEWORK_SUPPORT.md`.
- **Acceptance criteria:** Clean production SSR build and zero hydration warnings/errors across interactive Button, Input, Checkbox, and Dialog flows in each tested meta-framework.
- **Testing requirements:** Build, SSR HTTP 200 smoke, Playwright click/open/close/focus checks with strict `console.error` / hydration-warning assertions.
- **Completion conditions:** Each meta-framework marked **Verified** only for its tested version range and component set.

---

## Milestone 5 — CLI and Registry Implementation

- **Objectives:** Deliver safe, deterministic, source-first installation (`forma init`, `forma add`, `forma diff`, `forma update`) consuming reproducible artifacts from the canonical component source.
- **Tasks:**
  1. Finalize authored manifests under `registry/manifests/<name>.json` conforming to `registry/schemas/component.schema.json`.
  2. Build reproducible generator `scripts/registry/build_registry.py` (or TS script) producing `registry/generated/` with deterministic SHA-256 hashes and import-specifier rewrites (e.g. `@formaui/core` → local utils or dep install).
  3. Implement `packages/cli/` (`commander`, `@clack/prompts`, strict modular structure: `commands`, `detection`, `compatibility`, `registry`, `resolver`, `installer`, `updater`, `verification`).
  4. Implement safety guarantees: read-only detection, dry-run plan (`--dry-run`), non-interactive CI (`--yes`, `--json`), path-containment & symlink-escape rejection, SHA-256 verification before write, conflict diff/skip/backup/overwrite prompts, never execute remote scripts.
  5. Build fixture-based CLI integration suite in `tests/cli/` covering React, Vue 3, ambiguous, unsupported, path-traversal attempt, hash mismatch, offline error, and modified-file conflict/rollback.
- **Dependencies:** M2 (decoupled `@formaui/core` imports, verified components), M0 schemas.
- **Deliverables:** Reproducible `registry/generated/`, working `@forma-ui/cli` (or aligned scope), passing `tests/cli/` suite.
- **Acceptance criteria:** Clean install into temporary React & Vue 3 projects (and Next/Nuxt) produces building, styled, zero-Tailwind apps; all negative security tests abort cleanly with zero partial corruption.
- **Testing requirements:** Registry schema + negative fixture tests, CLI unit & temp-project E2E install/build/update tests.
- **Completion conditions:** Security checklist in `.agent/verification/` green; npm vs. CLI parity verified (same canonical source).

---

## Milestone 6 — npm Packaging and Release Automation

- **Objectives:** Automate reproducible, versioned npm releases independent of showcase deployment.
- **Tasks:**
  1. Resolve open maintainer decision: final npm scope (`@formaui/*` vs. `@forma-ui/*`) and versioning mode (linked vs. independent).
  2. Configure Changesets (`.changeset/`) + package release workflow (`.github/workflows/release.yml`) with npm provenance (`--provenance`), OIDC trusted publishing (or protected tokens), and dry-run tarball checks.
  3. Run `publint` + `@arethetypeswrong/cli` + real `npm pack` consumer install smoke tests in isolated temp projects (`tests/integration/`).
  4. Remove `private: true` only for packages passing all release gates; confirm Apache-2.0 `LICENSE` + MIT attribution notices included in every published tarball.
- **Dependencies:** M2 (and M3 for additional frameworks), M5 (aligned version/registry manifest pipeline).
- **Deliverables:** Passing dry-run release workflow, tarball verification scripts, published release policy docs.
- **Acceptance criteria:** Tarballs install cleanly outside the monorepo with working ESM imports, `.d.ts` resolution, CSS imports, and zero unintended workspace/dev dependencies.
- **Testing requirements:** `npm pack` + external consumer `tsc`/build/bundle-size checks, Changesets version bump dry-run, registry version alignment check.
- **Completion conditions:** Maintainer completes first dry-run and approves publish permissions/governance.

---

## Milestone 7 — Documentation, Playground, and Comprehensive QA

- **Objectives:** Complete developer documentation clearly distinguishing **npm installation** vs. **CLI source-copying**, interactive playgrounds, and full QA hardening.
- **Tasks:**
  1. Expand `apps/showcase/` with side-by-side **CLI vs. npm** installation tabs, framework setup guides (all verified frameworks/meta-frameworks), migration guides, theme customizer, live compatibility matrix, and bundle-size reports.
  2. Stand up `apps/playground/` (minimal sandbox app for multi-theme/regression testing and Playwright targets).
  3. Add visual regression baselines across light/dark themes and responsive breakpoints (320px, 768px, 1280px, 1440px), plus bundle-size budget checks in CI.
  4. Execute full manual screen-reader audit (NVDA / VoiceOver) and keyboard-only sweep on all shipped components.
  5. Evaluate optional Storybook setup strictly for complex Tier 2 widgets if needed.
- **Dependencies:** M4, M5, M6 (incremental docs start earlier; final matrix requires M4–M6).
- **Deliverables:** Complete docs site, `apps/playground/`, visual & bundle-size CI gates, recorded manual AT audit report.
- **Acceptance criteria:** Every documented claim maps to verified CI evidence; zero broken links; Lighthouse/accessibility scores clean; clear npm vs. CLI guidance on every component page.
- **Testing requirements:** Link checker, Playwright visual diffs, axe-core, bundle-size budget check, manual AT sign-off.
- **Completion conditions:** Full release-readiness checklist in `.agent/verification/` signed off.

---

## Milestone 8 — Public Release and Ecosystem Expansion

- **Objectives:** Ship v1.0 publicly and expand additional ecosystems via honest, strategy-appropriate integration paths.
- **Tasks:**
  1. Publish initial stable packages and versioned registry release; tag release and publish changelog.
  2. Expand **Tier 2** component categories (Navigation, Data Display, Overlays, Advanced: Calendar, Date Picker, Combobox, Command, Data Table, Charts, Toast) according to demand and ADR `0008`.
  3. Implement phased additional ecosystems with **appropriate integration strategies**:
     - **Preact:** Evaluate `preact/compat` guide vs. thin native adapter.
     - **Lit / Web Components:** Custom elements + decided Light/Shadow DOM CSS token strategy + Custom Elements Manifest (doubles as bridge for server-rendered stacks).
     - **Alpine.js:** Standalone CSS + lightweight `Alpine.data()` progressive-enhancement helpers.
     - **HTMX:** Standalone CSS + server-rendered semantic HTML patterns + swap/lifecycle re-init guidance.
     - **Blazor:** Razor Class Library wrapping `@formaui/styles` CSS + thin JS interop (or Lit Custom Elements).
     - **Qwik (evaluation only):** Evaluate resumability `$()` boundaries only if community demand warrants maintenance.
- **Dependencies:** M7.
- **Deliverables:** Public v1.0 release, ecosystem expansion ADRs, separate compatibility verification per ecosystem.
- **Acceptance criteria:** Every added ecosystem ships with real consumer example, automated checks, and honest scope docs; zero cross-ecosystem regressions.
- **Testing requirements:** Full CI matrix across shipped adapters + ecosystem-specific smoke tests.
- **Completion conditions:** Published release verified from external registry/npm consumer install.

## Related documents

- [System architecture](../02-architecture/SYSTEM_ARCHITECTURE.md)
- [Distribution architecture](../02-architecture/DISTRIBUTION_ARCHITECTURE.md)
- [Framework support](../08-compatibility/FRAMEWORK_SUPPORT.md)
- [Testing strategy](../09-quality/TESTING_STRATEGY.md)
