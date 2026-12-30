# SSR and hydration

**Status: proposed**

## Purpose and scope

Clarify server rendering and hydration behavior for components and the showcase.

## Functional requirements

Identify browser-only APIs, deterministic initial markup, client-only boundaries, and supported rendering modes for each implementation.

## Non-functional requirements and constraints

Avoid server/client markup divergence, hydration warnings, and unsafe reliance on browser globals during server rendering.

## Dependencies and acceptance criteria

See [framework support](FRAMEWORK_SUPPORT.md) and [dialog specification](../03-components/component-specifications/dialog.md). Acceptance: supported SSR paths build and hydrate without known errors. Open: which component classes must support SSR initially?
