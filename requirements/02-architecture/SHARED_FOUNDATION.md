# Shared foundation

**Status: proposed**

## Purpose and scope

Define what may be shared across framework-specific implementations.

## Functional requirements

`packages/core` may contain tokens, themes, specifications, framework-neutral utilities, and accessibility foundations. `packages/styles` may contain SCSS source and compiled CSS.

## Non-functional requirements and constraints

Core must not render framework-specific UI or import framework lifecycle APIs. Shared logic must be demonstrably reusable, not an abstraction that obscures native behavior.

## Dependencies and acceptance criteria

Coordinate with [component architecture](COMPONENT_ARCHITECTURE.md) and [design tokens](../04-styling/DESIGN_TOKENS.md). Open: which data formats and public foundation APIs are required?
