# Component development skill

## Purpose

Guide implementation of a single, specified component.

## When to use

Use for component contracts, behavior, implementation, tests, or production-backed previews.

## Required context

Read component standards/contracts, the component specification, accessibility guidance, and framework-specific skills.

## Architecture rules

Keep shared contracts and truly shared logic framework-independent. Place rendering and lifecycle behavior in native framework areas.

## Development workflow

Resolve open specification questions first; define API and states; implement the narrow behavior; add focused tests in each supported framework; then connect previews to production source.

## Validation checklist

Verify semantics, keyboard behavior, states/events, React/Vue parity where promised, tests, styles, and compatibility.

## Expected deliverables

Specified, typed behavior with focused evidence, relevant docs, and accurate component status.

## Common mistakes

Do not implement an unapproved contract, duplicate production source in the showcase, or treat matching markup as matching behavior.
