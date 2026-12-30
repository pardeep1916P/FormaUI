# Testing strategy

**Status: proposed**

## Purpose and scope

Specify evidence needed before features are considered implemented.

## Functional requirements

Use focused tests for component behavior/contracts, CLI, integration, visual output, and framework/build compatibility. Add accessibility and SSR coverage where relevant.

## Non-functional requirements and constraints

Tests must exercise meaningful behavior; never add always-passing placeholder tests. Match tooling to a real test need.

## Dependencies and acceptance criteria

See [visual regression](VISUAL_REGRESSION.md), [performance](PERFORMANCE.md), and [acceptance criteria](ACCEPTANCE_CRITERIA.md). Acceptance: each requirement maps to evidence and known gaps are stated. Open: which test runners should be selected per layer?
