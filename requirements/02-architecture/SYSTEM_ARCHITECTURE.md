# System architecture

**Status: proposed**

## Purpose and scope

Describe the intended system boundaries; this document does not approve an implementation decision.

## Functional requirements

Provide shared framework-independent foundations, native React/Vue 3 component packages, SCSS/CSS distribution, a future source installer and registry, and an Astro showcase.

## Non-functional requirements and constraints

Keep package responsibilities explicit, support independent validation, and avoid Nx/Turborepo without a demonstrated need. Do not force framework lifecycle/rendering into common modules.

## Dependencies

See [repository structure](REPOSITORY_STRUCTURE.md), [component architecture](COMPONENT_ARCHITECTURE.md), and [shared foundation](SHARED_FOUNDATION.md).

## Acceptance criteria and open questions

Each dependency direction and distribution boundary is documented and testable. Open: which package release/versioning model should be selected?
