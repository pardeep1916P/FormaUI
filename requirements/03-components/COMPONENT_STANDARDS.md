# Component Standards & Catalog

**Status: proposed**

## Baseline requirements for every production-ready component

1. **Specification:** Authored under `requirements/03-components/specifications/<name>.md` before expanding API surface.
2. **Implementation & types:** Native framework adapter(s) with strict TypeScript definitions under canonical `packages/components/<name>/`.
3. **Documented API:** Explicit props/inputs, events/outputs, defaults, controlled/uncontrolled semantics, and framework differences.
4. **Native semantics & accessibility:** Prefer native HTML controls over synthetic ARIA widgets; meet WCAG 2.2 AA contrast, labels, ARIA wiring, and screen-reader outcomes.
5. **Keyboard & focus:** Complete keyboard interaction contract, visible `:focus-visible` ring, focus trapping/restoration for overlays.
6. **Responsive & theming:** Verified across mobile/tablet/desktop breakpoints (`320px`–`1440px+`) and light/dark themes (`data-fu-theme`).
7. **Unit & visual tests:** Executable behavioral + parity tests (`vitest`) and real-browser/a11y/visual checks (`@playwright/test` + `@axe-core/playwright`).
8. **Documentation & previews:** Production-backed previews under `apps/showcase/src/previews/` (never duplicated markup) distinguishing **CLI** vs. **npm** usage.
9. **Registry metadata:** Authored manifest in `registry/manifests/<name>.json` passing `validate_registry.py` (Milestone 5).
10. **Provenance & license:** Record original vs. adapted upstream source (e.g., shadcn/ui MIT) in component `README.md`.
11. **Compatibility verification:** Only list frameworks/meta-frameworks whose compatibility tests actually passed.

## Component categories and roadmap inventory

| Category         | Tier 1 (Native HTML first)                                                      | Tier 2 (ADR `0008` spike before build)                                            | Current implemented                         |
| ---------------- | ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------- |
| **Forms**        | `button` *, `input` *, `checkbox` *, `textarea`, `radio`, `label`, `form-field` | `select` _(deferred spec exists)_, `switch`, `slider`                             | `button`, `input`, `checkbox` (React/Vue 3) |
| **Overlays**     | `dialog` * (`<dialog>`)                                                         | `alert-dialog`, `drawer`, `popover`, `tooltip`, `dropdown-menu`, `context-menu`   | `dialog` (React/Vue 3)                      |
| **Navigation**   | `breadcrumb`, `pagination`                                                      | `tabs`, `navigation-menu`, `sidebar`, `menubar`                                   | None yet                                    |
| **Data Display** | `card`, `table`, `badge`, `avatar`, `skeleton`, `separator`, `progress`         | `accordion`                                                                       | None yet                                    |
| **Advanced**     | —                                                                               | `calendar`, `date-picker`, `combobox`, `command`, `data-table`, `charts`, `toast` | None yet                                    |

_\* Build/type/lint verified for React & Vue 3; automated runtime tests pending Milestone 2._

Do **not** implement all categories at once. Advance sequentially through the [roadmap](../00-project-overview/ROADMAP.md).

## Reusable component specification template

Every `requirements/03-components/specifications/<name>.md` must cover these 11 sections:

1. **Purpose & non-goals** (and primitive tier: Tier 1 native vs. Tier 2 headless)
2. **Props / inputs** (names, types, unions, defaults, controlled/uncontrolled mode)
3. **Events / outputs** (React callbacks, Vue emits, Svelte/Angular/Solid equivalents)
4. **Variants & sizes**
5. **States** (default, hover, focus-visible, active, disabled, loading, read-only, invalid/error, open/closed, checked/indeterminate)
6. **Composition** (children, slots, snippets, compound subcomponents)
7. **Accessibility & ARIA** (roles, labelling, descriptions, live regions, contrast)
8. **Keyboard interactions** (Tab, Enter, Space, Escape, Arrow keys, Home/End)
9. **Responsive behavior & SSR/hydration rules** (`useId()`, `'use client'`, touch targets)
10. **Styling contract** (`.fu-*` BEM classes, `--fu-*` semantic tokens)
11. **Documentation, test matrix & provenance** (required previews, edge cases, license attribution)

## Related documents

- [Component contracts](COMPONENT_CONTRACTS.md)
- [Accessibility](ACCESSIBILITY.md)
- [Component architecture](../02-architecture/COMPONENT_ARCHITECTURE.md)
- [Roadmap (M0–M8)](../00-project-overview/ROADMAP.md)
