# CSS Distribution

**Status: proposed** (temporary hand-authored CSS mirrors created; real Sass compilation pending)

## Consumer requirements

Consumers must **never** be required to install Sass or Tailwind CSS to use FormaUI styles.

## Entry points

- Foundation bundle: `packages/styles/css/formaui.css` (plus modular `tokens.css`, `themes.css`, `helpers.css`).
- Component stylesheets: `packages/components/<name>/styles/<name>.css`.

## Temporary mirror notice

Because `sass` is not installed and command execution was prohibited on 2026-12-30, all `.css` files under `packages/styles/css/` and `packages/components/*/styles/` are **hand-authored reference mirrors** of the `.scss` sources. They are explicitly marked with a header comment and must be replaced by verified `sass` compiler output once `sass` is installed.

## Open questions

- Should compiled CSS remain committed outside `dist/` or be generated exclusively during publish/build (with `.gitignore` adjusted)?
- Should CSS `@layer formaui` be adopted once target consumer browser baseline is approved?

## Related documents

- [SCSS architecture](SCSS_ARCHITECTURE.md)
- [Customization](CUSTOMIZATION.md)
