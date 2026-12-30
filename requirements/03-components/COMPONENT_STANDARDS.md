# Component Standards

**Status: proposed**

## Baseline requirements for every component

1. Clear specification under `requirements/03-components/specifications/<name>.md` before expanding API surface.
2. Public API, variants, sizes, defaults, controlled/uncontrolled semantics, events/callbacks, and styling hooks documented explicitly.
3. Native HTML semantics preferred over synthetic ARIA widgets.
4. Equivalent accessible user outcomes across React and Vue 3 without pretending framework APIs are identical.
5. Explicit handling for disabled, loading, read-only, focus-visible, invalid/error, and empty/default states as applicable.
6. Source provenance and license attribution recorded in the component `README.md`.
7. Production-backed previews in `apps/showcase/src/previews/` only — never duplicated markup.

## Initial component set

- [Button](specifications/button.md)
- [Input](specifications/input.md)
- [Checkbox](specifications/checkbox.md)
- [Dialog](specifications/dialog.md)

## Related documents

- [Component contracts](COMPONENT_CONTRACTS.md)
- [Accessibility](ACCESSIBILITY.md)
- [Component architecture](../02-architecture/COMPONENT_ARCHITECTURE.md)
