# Component accessibility

**Status: proposed**

## Purpose and scope

Set accessibility requirements for component design and verification.

## Functional requirements

Use semantic elements and accessible names; support keyboard operation, focus behavior, state communication, and assistive-technology semantics appropriate to each pattern.

## Non-functional requirements and constraints

Do not rely on color, pointer input, or visual state alone. Prefer native platform behavior over recreating browser semantics.

## Dependencies and acceptance criteria

Use relevant WAI-ARIA Authoring Practices and validate with automated and manual checks; a passing automated scan alone is insufficient. Coordinate with [testing](../09-quality/TESTING_STRATEGY.md). Open: what supported assistive technology matrix is required?
