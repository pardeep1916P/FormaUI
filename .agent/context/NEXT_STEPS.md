# Next Steps

1. **Immediate recommended implementation task (Milestone 2 kickoff):** Verify `typescript@6.0.3` compatibility and install `vitest`, `@testing-library/react`, `@testing-library/vue`, `jsdom`, `@playwright/test`, `@axe-core/playwright`, `vue-tsc`, and framework/a11y ESLint plugins; replace relative `../../../core/src` imports in `packages/components/*/common/classes.ts` with `@formaui/core`; then write and execute real unit + browser/a11y tests for `core`, `button`, `input`, `checkbox`, and `dialog`.
2. **Parallel Milestone 1 polish:** Add automated token parity check (`packages/core` vs. `packages/styles`), Sass breakpoint map, opt-in reset layer, and light/dark WCAG 2.2 AA contrast audit script.
3. **Maintainer decisions:** Review and approve ADRs `0001`–`0007`, confirm final public npm scope (`@formaui/*` vs. `@forma-ui/*`), and confirm Changesets versioning mode (linked vs. independent).
4. **Milestone 2 packaging & Tier 2 spike:** Create thin `packages/react/` and `packages/vue/` packaging shells derived from canonical source (zero copies), evaluate `turbo.json` once >=4 compiled packages exist, and run the `Select`/`Popover` headless primitives spike (ADR `0008`).
5. **Verify live showcase:** Confirm GitHub Actions `CI` and `Deploy showcase` succeed and spot-check `https://pardeep1916p.github.io/FormaUI/` after pushing.
