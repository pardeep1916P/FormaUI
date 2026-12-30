# Shared Foundation

**Status: proposed** (initial `packages/core` implemented on disk, unvalidated)

## Allowed shared concerns (`packages/core/`)

- **Constants:** `FORMA_PREFIX` (`'fu'`), `THEME_DATA_ATTR` (`'data-fu-theme'`), `SUPPORTED_FRAMEWORKS` (`['react', 'vue3']`).
- **Design tokens metadata:** Semantic token name map (`COLOR_TOKENS`, `SPACE_TOKENS`, `RADIUS_TOKENS`, `SHADOW_TOKENS`, `TYPOGRAPHY_TOKENS`) and `cssVar()` helper.
- **Theme helpers:** `ThemeName` (`'light' | 'dark'`), `DEFAULT_THEME`, `isThemeName()`, `resolveTheme()` (SSR-safe).
- **Pure utilities:** `cx()` (zero-dependency class joiner), `createIdPart()`, `joinDescribedBy()`.
- **Accessibility DOM helpers:** `getFocusableElements()` and `trapFocusKeydown()` (guarded against missing `document`/SSR).

## Explicitly prohibited in `packages/core/`

- Framework imports (`react`, `react-dom`, `vue`, `astro`).
- Framework rendering, hooks, reactivity primitives, portals, or component lifecycle logic.
- Runtime styling engines or Tailwind CSS dependencies.
- Unbounded global state (such as mutable global ID counters that break SSR hydration).

## Related documents

- [Design tokens](../04-styling/DESIGN_TOKENS.md)
- [Component architecture](COMPONENT_ARCHITECTURE.md)
- [ADR 0003](../../.agent/context/decisions/0003-scss-authoring-css-distribution.md)
