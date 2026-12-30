# CSS distribution

**Status: proposed**

## Purpose and scope

Define consumer-facing compiled CSS behavior.

## Functional requirements

Distribute compiled CSS and document entry points, reset/base behavior, theme activation, component styles, and version compatibility.

## Non-functional requirements and constraints

Consumers should not install Sass or receive unexpected global resets. Keep CSS and component source versions aligned.

## Dependencies and acceptance criteria

Coordinate with [SCSS](SCSS_ARCHITECTURE.md), [theming](THEMING.md), and [safe updates](../05-cli/SAFE_UPDATES.md). Acceptance: a consumer can import supported CSS without Sass tooling. Open: should styles be bundled or individually importable?
