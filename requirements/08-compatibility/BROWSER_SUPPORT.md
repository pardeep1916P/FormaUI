# Browser Support

**Status: proposed**

## Expectations

- Target modern evergreen browsers supporting CSS custom properties, `:focus-visible`, and native HTML `<dialog>` (`showModal()` / `close()` / `::backdrop`).
- Honor `prefers-reduced-motion: reduce`.
- Do not claim verified support for any browser version until Playwright/manual testing executes.

## Open questions

- Formal minimum browser version matrix (Chrome, Edge, Firefox, Safari) for v0.1.0.

## Related documents

- [Testing strategy](../09-quality/TESTING_STRATEGY.md)
- [Dialog specification](../03-components/specifications/dialog.md)
