# Input Test Plan

**Status:** Not implemented (no test runner installed yet; planned: `vitest`, `@testing-library/react`, `@testing-library/vue`, `@playwright/test`).

## Planned test cases (run identically against React and Vue 3)

1. Supports `text`, `email`, `password`, `number`, and `search` types.
2. Links `<label>` to `<input>` via matching `for`/`htmlFor` and `id` (both generated and caller-provided).
3. `hideLabel` applies `.fu-sr-only` while preserving programmatic accessible name.
4. Links `description` and string `error` into `aria-describedby` (preserving caller `aria-describedby` too).
5. Sets `aria-invalid="true"` when `error` is `true` or a non-empty string, and renders `role="alert"` for string errors.
6. Verifies `required`, `disabled`, `readonly`/`readOnly`, and `placeholder` native behaviors.
7. Verifies controlled (`value`/`onChange`, `v-model`) and uncontrolled (`defaultValue` in React) flows.
8. Playwright visual/a11y: verifies focus ring, contrast, and error visual distinction in both light and dark themes.
