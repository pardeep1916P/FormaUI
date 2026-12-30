# Coding standards

**Status: proposed**

## Purpose and scope

Establish baseline source quality across the monorepo.

## Functional requirements

Use TypeScript for authored application/package code; enable strict typing; keep framework-specific code idiomatic, shared code framework-neutral, and public APIs documented.

## Non-functional requirements and constraints

Prefer small dependencies and clear errors. Keep accessibility, security, and compatibility requirements testable. Avoid speculative abstractions.

## Dependencies and acceptance criteria

See root `eslint.config.js`, `prettier.config.js`, and [component standards](../03-components/COMPONENT_STANDARDS.md). Acceptance: supported checks are runnable from the root and pass on intended source. Open: what naming and API conventions need formal approval?
