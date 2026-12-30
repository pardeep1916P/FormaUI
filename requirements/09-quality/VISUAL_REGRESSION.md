# Visual regression

**Status: proposed**

## Purpose and scope

Define when visual comparison is useful and how it should be interpreted.

## Functional requirements

Capture stable examples across documented themes, states, and supported browsers once production-backed previews exist.

## Non-functional requirements and constraints

Control fonts, viewport, animations, and data. A screenshot diff must not replace semantic, behavior, or accessibility tests.

## Dependencies and acceptance criteria

See [testing strategy](TESTING_STRATEGY.md) and [showcase previews](../07-showcase/COMPONENT_PREVIEWS.md). Acceptance: visual changes are reviewable and flaky baselines are investigated. Open: which browsers and threshold policy are appropriate?
