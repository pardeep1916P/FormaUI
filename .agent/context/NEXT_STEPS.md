# Next Steps

1. Confirm GitHub Actions `CI` and `Deploy showcase` workflows pass on `main` and inspect `https://pardeep1916p.github.io/forma-ui/`.
2. Install `vitest`, `@testing-library/react`, `@testing-library/vue`, `jsdom`, and `@playwright/test`; implement the test cases documented in `packages/components/*/tests/README.md` (especially real-browser Dialog focus/Escape/backdrop tests and light/dark contrast checks).
3. Add `vue-tsc` to root `typecheck` and add framework/a11y ESLint plugins.
4. Review and approve ADRs `0001`–`0003` and component specs (`button`, `input`, `checkbox`, `dialog`).
5. Once automated tests pass, begin `registry/schemas/`, `packages/cli/`, and deferred `select`.
