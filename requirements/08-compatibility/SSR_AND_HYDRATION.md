# SSR and Hydration

**Status: proposed**

## Requirements

- Generate deterministic initial markup between server and client using framework-native `useId()` rather than mutable module-level counters.
- Guard all browser-only globals (`window`, `document`, `localStorage`, `HTMLElement.prototype.showModal`) inside client effects, watchers, or event handlers.
- Avoid hydration mismatches on theme initialization (showcase runs a tiny synchronous `<head>` script before paint to apply saved `data-fu-theme`, leaving component DOM identical).

## Related documents

- [Dialog specification](../03-components/specifications/dialog.md)
- [Framework support](FRAMEWORK_SUPPORT.md)
- [Theming](../04-styling/THEMING.md)
