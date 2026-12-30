# Button Test Plan

**Status:** Not implemented (no test runner installed yet; planned: `vitest`, `@testing-library/react`, `@testing-library/vue`, `@playwright/test`).

## Planned test cases (run identically against React and Vue 3)

1. Renders native `<button>` defaulting to `type="button"` (does not submit a parent `<form>`).
2. Applies `.fu-button--{variant}` and `.fu-button--{size}` for all 6 variants and 4 sizes.
3. Fires click handler / event on mouse click, `Enter`, and `Space`.
4. `disabled` sets native `disabled`, suppresses click/keyboard activation, and preserves visible label.
5. `loading` sets `aria-busy="true"`, disables duplicate activation, shows `.fu-button__spinner` with `aria-hidden="true"`, and renders SR-only `loadingLabel`.
6. Forwards caller `ref` (React) and arbitrary attributes like `aria-label`, `data-*`, and `class`/`className` (both).
7. `type="submit"` submits an enclosing `<form>` when enabled and not loading.
8. Playwright visual/a11y: verifies `:focus-visible` indicator and reduced-motion spinner behavior in light and dark themes.
