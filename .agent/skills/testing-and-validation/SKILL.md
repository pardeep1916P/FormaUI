---
name: testing-and-validation
description: Write tests and run or report FormaUI checks. Use when adding tests, changing CI, or verifying a change.
---

# Testing and validation skill

## Purpose

Produce evidence that a change works without overstating coverage.

## When to use

Use for tests, CI changes, acceptance criteria, or validation of any implementation.

## Required context

Read the affected requirement, existing scripts, and `requirements/09-quality/`.

## Architecture rules

Commands, order, and coverage gaps are in `.agent/workflows/validation.md`. Tests use `node --test`. Use existing tools and test categories; add no always-passing tests or unnecessary testing dependencies.

## Development workflow

Identify observable behavior and regression risk; run the narrowest relevant check; expand validation after fixes; report exact commands and outcomes.

## Validation checklist

Check focused tests, typecheck/lint/build where applicable, accessibility/compatibility evidence, and working-tree artifacts.

## Expected deliverables

Tests that fail for the intended regression and a truthful validation summary.

## Common mistakes

Do not infer success from a command starting, omit failed checks, or claim a build proves runtime behavior.
