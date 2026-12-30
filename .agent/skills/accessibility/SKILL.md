---
name: accessibility
description: Enforce semantic HTML, keyboard navigation, focus management, ARIA state accuracy, contrast, and assistive-technology usability across all components and showcase pages.
---

# Accessibility Skill

## Purpose

Ensure FormaUI components and documentation are accessible by design — prioritizing native browser semantics and honest testing over superficial ARIA overlays.

## When to activate

- Defining component specifications or contracts
- Implementing interactive controls (buttons, inputs, checkboxes, dialogs)
- Updating focus rings, theme colors, loading/error states, or showcase navigation
- Planning or reporting accessibility verification

## Required documentation to read

1. [`requirements/03-components/ACCESSIBILITY.md`](../../../requirements/03-components/ACCESSIBILITY.md)
2. Relevant spec under `requirements/03-components/specifications/`
3. [`requirements/09-quality/TESTING_STRATEGY.md`](../../../requirements/09-quality/TESTING_STRATEGY.md)

## Architectural rules

- Prefer native HTML elements (`<button>`, `<input>`, `<label>`, `<dialog>`) before writing custom ARIA widgets.
- Follow WAI-ARIA Authoring Practices 1.2 where native elements need augmentation.
- Keep visible and programmatic states strictly synchronized (`disabled`, `aria-busy`, `aria-invalid`, `aria-checked="mixed"`, `aria-describedby`, `aria-labelledby`, `aria-expanded`, `aria-controls`).
- Never rely on color alone for validation, focus, or selection states.
- Respect `prefers-reduced-motion: reduce`.

## Development workflow

1. Identify all user roles and assistive-technology tasks (screen reader announcements, keyboard-only operation, zoom/reflow).
2. Choose native semantics and required accessible name/description wiring.
3. Implement keyboard behavior (`Enter`/`Space` on buttons, `Space` on checkbox, `Tab`/`Shift+Tab` trap and `Escape` dismissal + focus return on dialog).
4. Document exact accessibility behavior and known gaps (for example, untested screen-reader + browser combinations).
5. Combine automated checks with manual keyboard and screen-reader testing when execution is permitted.

## Validation checklist

- [ ] Every interactive control has a programmatic accessible name.
- [ ] Form errors are linked via `aria-describedby`, marked with `aria-invalid="true"`, and announced (`role="alert"`).
- [ ] Focus-visible indicator is unambiguous in both light and dark themes.
- [ ] Modal dialog traps focus, handles Escape cleanly, supports close button, and restores focus to trigger on close.
- [ ] Decorative icons/spinners use `aria-hidden="true"`.
- [ ] Untested AT/browser matrices are explicitly stated — never assumed passing.

## Expected deliverables

- Accessible markup/behavior across React, Vue 3, and Astro showcase
- Explicit accessibility notes and checklist per component
- Honest record of automated vs. manual verification status

## Common mistakes

- Using `<div onClick>` instead of `<button type="button">`
- Treating a passing axe scan as complete proof of accessibility
- Hiding native checkboxes with `display: none` (breaks keyboard focus and screen readers)
- Failing to restore focus when a modal closes

## Related skills

- [`component-development`](../component-development/SKILL.md)
- [`react-development`](../react-development/SKILL.md)
- [`vue-development`](../vue-development/SKILL.md)
- [`styling-and-theming`](../styling-and-theming/SKILL.md)
- [`testing-and-validation`](../testing-and-validation/SKILL.md)
