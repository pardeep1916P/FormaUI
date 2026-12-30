# Design Tokens

**Status: proposed** (initial token set authored in `packages/core/src/tokens/` and `packages/styles/src/scss/base/_tokens.scss`; unvalidated)

## Naming convention

- Prefix: `--fu-<category>-<name>`
- Categories:
  - **Color (semantic):** `--fu-color-bg`, `--fu-color-surface`, `--fu-color-surface-muted`, `--fu-color-fg`, `--fu-color-fg-muted`, `--fu-color-border`, `--fu-color-border-strong`, `--fu-color-primary`, `--fu-color-primary-hover`, `--fu-color-primary-fg`, `--fu-color-secondary`, `--fu-color-secondary-hover`, `--fu-color-secondary-fg`, `--fu-color-destructive`, `--fu-color-destructive-hover`, `--fu-color-destructive-fg`, `--fu-color-accent`, `--fu-color-accent-fg`, `--fu-color-focus-ring`, `--fu-color-backdrop`, `--fu-color-error`, `--fu-color-error-bg`.
  - **Typography:** `--fu-font-sans`, `--fu-font-mono`, `--fu-text-xs`..`--fu-text-xl`, `--fu-leading-tight`, `--fu-leading-normal`, `--fu-font-normal`, `--fu-font-medium`, `--fu-font-semibold`, `--fu-font-bold`.
  - **Spacing:** `--fu-space-1` (`0.25rem`) through `--fu-space-8` (`2rem`).
  - **Radii:** `--fu-radius-sm`, `--fu-radius-md`, `--fu-radius-lg`, `--fu-radius-full`.
  - **Shadows:** `--fu-shadow-sm`, `--fu-shadow-md`, `--fu-shadow-lg`.
  - **Motion & z-index:** `--fu-duration-fast`, `--fu-duration-normal`, `--fu-ease-standard`, `--fu-z-overlay`, `--fu-z-dialog`.

## Constraints

- Expose semantic tokens, not raw palette hex codes, inside component styles.
- Keep light and dark themes defining the exact same semantic color tokens.
- Keep `packages/core` token metadata strictly aligned with `packages/styles` SCSS/CSS values.

## Related documents

- [Theming](THEMING.md)
- [SCSS architecture](SCSS_ARCHITECTURE.md)
- [CSS distribution](CSS_DISTRIBUTION.md)
