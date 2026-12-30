# Theming

**Status: proposed** (light and dark theme custom properties authored; visual/contrast verification pending)

## Mechanism

- Default light theme binds to `:root, [data-fu-theme='light']` (`color-scheme: light`).
- Dark theme binds to `[data-fu-theme='dark']` (`color-scheme: dark`).
- Consumers switch themes by setting `data-fu-theme="light"` or `data-fu-theme="dark"` on `<html>` (or any scoped container subtree).
- The Astro showcase uses the exact same `data-fu-theme` attribute and distributed tokens.

## Non-functional constraints

- Respect `prefers-color-scheme` only as an initial default when the user has no explicit stored preference, avoiding hydration mismatches.
- Verify WCAG AA contrast ratios (4.5:1 text, 3:1 UI/focus indicators) in both themes once visual tests run.

## Related documents

- [Design tokens](DESIGN_TOKENS.md)
- [SSR and hydration](../08-compatibility/SSR_AND_HYDRATION.md)
