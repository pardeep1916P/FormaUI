# Component contracts

**Status: proposed**

## Purpose and scope

Describe the contract every component must make explicit.

## Functional requirements

Document inputs/props, outputs/events, defaults, controlled/uncontrolled behavior, states, composition, styling, and framework support. Keep the shared specification separate from framework-native adapters.

## Non-functional requirements and constraints

Contracts must be accessible, typed, predictable, and compatible with source installation. Do not promise identical APIs when framework conventions differ.

## Dependencies and acceptance criteria

Depends on [standards](COMPONENT_STANDARDS.md), [accessibility](ACCESSIBILITY.md), and [framework support](../08-compatibility/FRAMEWORK_SUPPORT.md). Acceptance: consumers can determine behavior without reading implementation internals. Open: what controlled-state conventions should apply?
