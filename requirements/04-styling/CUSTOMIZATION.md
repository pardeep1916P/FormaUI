# Customization

**Status: proposed**

## Purpose and scope

Describe supported user customization of source and appearance.

## Functional requirements

Document token overrides, CSS hooks, and installed-source modification. Explain how updates interact with customized files.

## Non-functional requirements and constraints

Keep customization local and reviewable; do not overwrite user changes without clear consent and a recoverable diff.

## Dependencies and acceptance criteria

See [theming](THEMING.md), [safe updates](../05-cli/SAFE_UPDATES.md), and [developer experience](../01-product/DEVELOPER_EXPERIENCE.md). Acceptance: consumers can identify stable customization surfaces. Open: which update conflict strategies should the CLI support?
