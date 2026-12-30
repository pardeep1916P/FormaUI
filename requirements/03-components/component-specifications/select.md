# Select specification

**Status: proposed**

## Purpose and scope

Specify a choice control for a finite set of options.

## Functional requirements

Document option identity/labels, value, placeholder policy, required/disabled states, selection changes, and empty or invalid states. Decide whether native select is the initial interaction model.

## Non-functional requirements and constraints

Preserve keyboard navigation, form semantics, and accessible naming. Avoid a custom listbox unless its full interaction contract can be tested.

## Dependencies and acceptance criteria

See [contracts](../COMPONENT_CONTRACTS.md), [accessibility](../ACCESSIBILITY.md), and [browser support](../../08-compatibility/BROWSER_SUPPORT.md). Acceptance: options and selected state are clearly represented in both frameworks. Open: native or custom selection UI?
