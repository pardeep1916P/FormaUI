# Button specification

**Status: proposed**

## Purpose and scope

Specify an action button for the first component family.

## Functional requirements

Support semantic button behavior, accessible name, disabled state, type, and documented variants/sizes. A loading state must communicate status and prevent duplicate activation when defined by the approved contract.

## Non-functional requirements and constraints

Preserve native keyboard activation and form behavior; do not use a clickable generic element as the default.

## Dependencies and acceptance criteria

See [component contracts](../COMPONENT_CONTRACTS.md), [accessibility](../ACCESSIBILITY.md), and [styling](../../04-styling/THEMING.md). Acceptance: behavior and states are specified for React and Vue 3 before implementation. Open: which variants and loading semantics are required?
