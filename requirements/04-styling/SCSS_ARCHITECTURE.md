# SCSS architecture

**Status: proposed**

## Purpose and scope

Describe how Sass source should be organized and compiled.

## Functional requirements

Separate abstracts, base styles, themes, and component styles. Keep source under `packages/styles/src/scss/` and provide an intentional public build entry point.

## Non-functional requirements and constraints

Consumers must not need Sass to use distributed CSS. Avoid undocumented global selectors and costly build-time coupling.

## Dependencies and acceptance criteria

See [CSS distribution](CSS_DISTRIBUTION.md) and [customization](CUSTOMIZATION.md). Acceptance: source can be built into documented CSS artifacts with no unintended framework dependency. Open: which Sass module/API conventions should be adopted?
