# Component previews

**Status: proposed**

## Purpose and scope

Define how future component examples are organized and connected to product code.

## Functional requirements

Support React and Vue 3 previews, variants, sizes, states, responsive examples, source display, and installation guidance. Store preview code under `apps/showcase/src/previews/`.

## Non-functional requirements and constraints

Production source remains under `packages/components/`; previews import it and must not fork or duplicate its implementation. Reuse preview metadata for documentation where practical.

## Dependencies and acceptance criteria

See [interactive examples](INTERACTIVE_EXAMPLES.md) and [component architecture](../02-architecture/COMPONENT_ARCHITECTURE.md). Acceptance: displayed code and behavior correspond to distributable source. Open: what metadata format should be standardized?
