# Testing & Quality Assurance Strategy

**Status: proposed** (static, context, schema, and Astro build checks active today; runtime test runners, browser tests, and packaging smoke checks queued for Milestones 2–6)

## Verification layers matrix

| Layer                                  | Purpose                                                                       | Tooling / Location                                                                              | Current status                                                  |
| -------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| **1. Lint & formatting**               | Code style, TS rules, framework & a11y lint rules                             | ESLint + Prettier (`pnpm lint`); add `.vue`/`.astro`/React-hooks/`jsx-a11y` plugins in M2       | Active (TS/JS/Prettier); framework plugins pending M2           |
| **2. Type checking**                   | Strict contracts across core, adapters, showcase                              | `tsc` + `astro check` (`pnpm typecheck`); add `vue-tsc` (M2), `svelte-check`/`ngc` (M3)         | Active (`core`, `components`, `showcase`); `vue-tsc` pending M2 |
| **3. Production builds**               | Verify Sass CSS & app/package bundle compilation                              | `sass@2.3.0` + `astro build` (`pnpm build`); add npm adapter builds in M2/M3                    | Active (styles + showcase); npm shells pending M2               |
| **4. Context & registry validation**   | Enforce `.agent/context/` hygiene & manifest schema/security                  | `validate_context.py`, `validate_registry.py`                                                   | **Active in CI**                                                |
| **5. Unit & contract parity**          | Core utils, prop defaults, events, ARIA wiring, cross-framework parity        | `vitest` + Testing Library (`packages/components/*/tests/`, `tests/contracts/`)                 | Planned (M2)                                                    |
| **6. Accessibility (a11y)**            | Automated WCAG 2.2 AA violations + manual screen-reader matrix                | `@axe-core/playwright` + manual NVDA/VoiceOver checklists                                       | Planned (M2 / M7)                                               |
| **7. Keyboard & focus**                | Tab order, Enter/Space/Escape, focus trap, focus return, `:focus-visible`     | `@playwright/test` (`<dialog>.showModal()` cannot rely on `jsdom`)                              | Planned (M2)                                                    |
| **8. SSR & hydration**                 | Deterministic IDs (`useId()`), zero hydration warnings/errors, `'use client'` | Playwright against `apps/showcase` & `examples/*` (Next/Nuxt/SvelteKit/SolidStart/RR7/TanStack) | Planned (M2 / M4)                                               |
| **9. Visual regression**               | Light/dark themes & breakpoints (`320px`, `768px`, `1280px`, `1440px`)        | Playwright screenshot diffs (`tests/visual/`)                                                   | Planned (M7)                                                    |
| **10. Bundle size budgets**            | Track gzipped JS/CSS per subpath export; prevent regressions                  | Size check / rollup visualizer in CI                                                            | Planned (M6 / M7)                                               |
| **11. CLI installation tests**         | Framework detection, dry-run, traversal rejection, hash mismatch, conflicts   | Temp-project fixtures (`tests/cli/`)                                                            | Planned (M5)                                                    |
| **12. npm install smoke tests**        | `npm pack` tarball install outside monorepo, ESM, `.d.ts`, CSS exports        | `publint` + `@arethetypeswrong/cli` + isolated fixture (`tests/integration/`)                   | Planned (M6)                                                    |
| **13. Framework compatibility matrix** | Validate meta-framework consumer apps on real production builds               | `examples/*` CI jobs (`tests/compatibility/`)                                                   | Planned (M4)                                                    |

## CI/CD PR gate policy (GitHub Actions)

- **Every Pull Request** must pass: `pnpm lint`, `pnpm typecheck`, `pnpm validate:context`, `pnpm validate:registry`, `pnpm build`, plus Milestone 2+ test/a11y/compat jobs once enabled.
- **Repository note:** `pardeep1916P/FormaUI` uses SHA-256 Git object format — keep the SHA-256-safe native `git clone --no-checkout` step across workflows.
- **Release management:** Decouple showcase deployment (`deploy-showcase.yml`) from npm publishing (`release.yml` via **Changesets** in M5/M6).
- **Zero-fake-tests rule:** Never write always-passing placeholder tests or import uninstalled test runners in active `.ts`/`.tsx` files.

## Related documents

- [`.agent/verification/README.md`](../../.agent/verification/README.md)
- [Visual regression](VISUAL_REGRESSION.md)
- [Performance](PERFORMANCE.md)
- [Acceptance criteria](ACCEPTANCE_CRITERIA.md)
- [Release process](../10-governance/RELEASE_PROCESS.md)
