# Testing Strategy

**Status: proposed** (test matrices documented; runner packages not yet installed)

## Layers

1. **Static verification:** ESLint, Prettier, TypeScript (`tsc`, `astro check`, `vue-tsc` pending), and `scripts/context/validate_context.py`.
2. **Unit & contract tests (`packages/components/*/tests/`, `tests/contracts/`):** Exercise `packages/core` helpers, prop defaults, controlled/uncontrolled transitions, events, `aria-*` wiring, and React/Vue parity. Planned stack: `vitest` + `@testing-library/react` + `@testing-library/vue` + `jsdom`.
3. **Browser & accessibility tests (`tests/visual/`, Playwright):** Essential for native `<dialog>` (`showModal()`, Escape `cancel`, backdrop drag-safe click, focus trap, focus return), `:focus-visible`, contrast, and theme parity. Planned stack: `@playwright/test`.
4. **CLI & registry tests (`tests/cli/`):** Future fixture-based filesystem tests covering detection, conflicts, path traversal rejection, and integrity hashes.

## Rules

- Zero always-passing placeholder tests.
- Never import uninstalled test runners in active `.ts`/`.tsx` files.

## Related documents

- [Visual regression](VISUAL_REGRESSION.md)
- [Performance](PERFORMANCE.md)
- [Acceptance criteria](ACCEPTANCE_CRITERIA.md)
