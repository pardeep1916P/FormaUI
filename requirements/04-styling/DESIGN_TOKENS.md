# Design tokens

**Status: proposed**

## Purpose and scope

Define the shared design vocabulary for component and application styling.

## Functional requirements

Represent token names, values, semantic intent, theme mappings, and public customization points in a framework-independent source.

## Non-functional requirements and constraints

Keep tokens stable, accessible, and consumable from CSS; avoid exposing implementation-only values as public API.

## Dependencies and acceptance criteria

Coordinate with [themes](THEMING.md), [SCSS architecture](SCSS_ARCHITECTURE.md), and `packages/core`. Acceptance: token usage and generated CSS can be validated consistently. Open: which categories and naming scheme should be approved first?
