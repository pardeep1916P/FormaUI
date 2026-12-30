# Checkbox Test Plan

**Status:** Not implemented (no test runner installed yet; planned: `vitest`, `@testing-library/react`, `@testing-library/vue`, `@playwright/test`).

## Planned test cases (run identically against React and Vue 3)

1. Renders native `<input type="checkbox">` (not `display: none`) associated with `<label>`.
2. Toggles unchecked → checked via click on control, click on label, and `Space` key.
3. Supports uncontrolled (`defaultChecked`) and controlled (`checked`/`onCheckedChange`, `v-model`).
4. Sets DOM `input.indeterminate = true` and `aria-checked="mixed"` when `indeterminate` is `true`, and clears `aria-checked` when false.
5. `disabled` blocks interaction and sets disabled attribute.
6. Links `description` and string `error` into `aria-describedby`, sets `aria-invalid="true"`, and renders `role="alert"`.
7. Participates in native `<form>` submission (`name`/`value`).
8. Playwright visual/a11y: verifies `:focus-visible` ring on `.fu-checkbox__indicator` in light and dark themes.
