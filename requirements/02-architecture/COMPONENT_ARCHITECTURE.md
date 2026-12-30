# Component architecture

**Status: proposed**

## Purpose and scope

Establish component boundaries for the planned component collection.

## Functional requirements

Each component may expose `spec/`, `common/`, `react/`, `vue3/`, and `tests/`. Shared logic must be framework-independent; rendering, hooks, and lifecycle behavior remain native to each target framework.

## Non-functional requirements and constraints

Keep contracts consistent where behavior is genuinely shared, without forcing identical APIs where frameworks differ. Do not place showcase-only examples in production packages.

## Dependencies and acceptance criteria

Depends on approved [component contracts](../03-components/COMPONENT_CONTRACTS.md) and [shared foundations](SHARED_FOUNDATION.md). Acceptance: implementation and test ownership are explicit per component. Open: what API differences are acceptable?
