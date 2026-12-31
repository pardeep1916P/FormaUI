# Design Tokens & Styling Foundations

**Status: proposed** (initial Zinc light/dark token set compiled via `sass@2.3.0`; breakpoint/reset/contrast automation queued for Milestone 1)

## Token naming convention

- Prefix: `--fu-<category>-<name>`
- Component CSS class prefix: `.fu-<block>`, `.fu-<block>__<element>`, `.fu-<block>--<modifier>`
- Theme selector: `:root, [data-fu-theme='light']` and `[data-fu-theme='dark']`

## Token categories

| Category             | Implemented tokens (`packages/core` & `packages/styles`)                                                                                                                                                                   | Milestone 1 additions / standards                                                                                                                        |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Color (semantic)** | `bg`, `surface`, `surface-muted`, `fg`, `fg-muted`, `border`, `border-strong`, `primary{,-hover,-fg}`, `secondary{,-hover,-fg}`, `destructive{,-hover,-fg}`, `accent{,-fg}`, `focus-ring`, `backdrop`, `error`, `error-bg` | Automated WCAG 2.2 AA contrast verification script across light & dark pairs (`>= 4.5:1` text, `>= 3:1` UI).                                             |
| **Typography**       | `--fu-font-sans`, `--fu-font-mono`, `--fu-text-{xs,sm,md,lg,xl}`, `--fu-leading-{tight,normal}`, `--fu-font-{normal,medium,semibold,bold}`                                                                                 | Document fluid/responsive sizing (e.g., `16px` mobile / `14px` desktop inputs to avoid iOS zoom).                                                        |
| **Spacing**          | `--fu-space-1` (`0.25rem`) through `--fu-space-8` (`2rem`)                                                                                                                                                                 | Keep 4px grid consistency; add `--fu-space-10`/`12` only when real components require them.                                                              |
| **Border radius**    | `--fu-radius-{sm,md,lg,full}`                                                                                                                                                                                              | Single `--fu-radius-*` scale tunable for global sharpness overrides.                                                                                     |
| **Shadows**          | `--fu-shadow-{sm,md,lg}`                                                                                                                                                                                                   | Subtle elevation for light/dark contrast.                                                                                                                |
| **Motion**           | `--fu-duration-{fast,normal}`, `--fu-ease-standard`                                                                                                                                                                        | Respect `prefers-reduced-motion: reduce` across all animations/transitions.                                                                              |
| **Z-index scale**    | `--fu-z-overlay` (`40`), `--fu-z-dialog` (`50`)                                                                                                                                                                            | Standardize full scale in M1: `base (0)`, `dropdown (20)`, `sticky (30)`, `overlay (40)`, `dialog (50)`, `popover (60)`, `tooltip (70)`, `toast (80)`.   |
| **Breakpoints**      | _(Planned M1 SCSS map)_                                                                                                                                                                                                    | Canonical Sass breakpoints (not CSS vars, since media queries cannot read `var()`): `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`, `2xl: 1536px`. |

## CSS reset, utilities, icons, and responsive rules

- **CSS reset policy:** Default `@formaui/styles/css` contains **zero** bare HTML element resets (`*`, `body`, `button`, `input`, `h1`) to protect host applications from leakage. Provide an **opt-in** `@formaui/styles/css/reset` layer in Milestone 1 for greenfield apps.
- **Utility classes:** Ship only minimal design-system-scoped utilities under `.fu-*` (currently `.fu-sr-only`). Do **not** rebuild Tailwind CSS.
- **Icon strategy:** Core components remain **icon-library agnostic** (render slots/children; minimal inline decorative SVG only for essential built-in affordances like dialog close/checkbox check/spinner with `aria-hidden="true"`). Showcase uses Lucide (`lucide-react`, `@lucide/vue`) cleanly separated from component runtime dependencies.
- **Responsive design standards:** Mobile-first breakpoints (`320px` minimum viewport verified without horizontal overflow), comfortable touch targets (`>= 40–44px` on coarse pointers where appropriate), stacked modal footers on narrow screens, `16px` input font on mobile to prevent auto-zoom.

## Constraints

- Never hardcode raw palette hex codes inside component `.scss` files — always consume semantic `--fu-*` custom properties.
- Light and dark themes must define the exact same set of semantic color token keys.
- `packages/core/src/tokens/` metadata must stay strictly synchronized with `packages/styles/src/scss/base/_tokens.scss` (automate parity check in M1).

## Related documents

- [Theming](THEMING.md)
- [SCSS architecture](SCSS_ARCHITECTURE.md)
- [CSS distribution](CSS_DISTRIBUTION.md)
- [Customization](CUSTOMIZATION.md)
