# Component Accessibility

**Status: proposed**

## Requirements

- Use native platform elements (`<button>`, `<input>`, `<label>`, `<dialog>`) before recreating browser semantics in JS/ARIA.
- Provide programmatic accessible names for every interactive control (visible `<label>`, children text, or `aria-label` for icon-only buttons).
- Associate field descriptions and validation errors programmatically via `aria-describedby`; mark invalid inputs with `aria-invalid="true"` and announce dynamic error text with `role="alert"`.
- Maintain clear keyboard operation:
  - Button: `Enter` / `Space` activation (suppressed when `disabled` or `loading`).
  - Input: native text entry, focus order, read-only selectable vs. disabled non-interactive.
  - Checkbox: `Space` toggle, native form submission, DOM `indeterminate` + `aria-checked="mixed"`.
  - Dialog: modal focus trap, `Escape` dismissal, close button, backdrop click (drag-safe), focus restoration to trigger.
- Never use color alone to convey state, error, or focus.
- Respect `prefers-reduced-motion: reduce`.
- Validate with **both** automated checks and manual keyboard + screen-reader testing; passing automated scans alone never proves accessibility.

## Open questions

- Target assistive-technology + browser testing matrix for v0.1.0 release acceptance.

## Related documents

- [Testing strategy](../09-quality/TESTING_STRATEGY.md)
- [`.agent/skills/accessibility/SKILL.md`](../../.agent/skills/accessibility/SKILL.md)
