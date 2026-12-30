# Dialog specification

**Status: proposed**

## Purpose and scope

Specify a modal dialog pattern and its dismissal behavior.

## Functional requirements

Document accessible title/description, open/close control, Escape and backdrop policy, initial and restored focus, and content composition. Define how modal state is controlled by each framework.

## Non-functional requirements and constraints

Use native dialog behavior or a fully tested equivalent. Modal presentation must not leave keyboard focus behind an active dialog.

## Dependencies and acceptance criteria

See [contracts](../COMPONENT_CONTRACTS.md), [accessibility](../ACCESSIBILITY.md), and [SSR/hydration](../../08-compatibility/SSR_AND_HYDRATION.md). Acceptance: focus and dismissal behavior have manual and automated evidence. Open: which dialog variants and nested-dialog behavior are supported?
