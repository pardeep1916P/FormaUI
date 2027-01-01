---
name: accessibility
description: Semantics, ARIA, keyboard, focus, and contrast for FormaUI components and docs. Use when adding or reviewing interactive behavior, themes, or showcase controls.
---

# Accessibility skill

## Purpose

Make requirements and implementation usable with diverse input and assistive technologies.

## When to use

Use for component semantics, focus, keyboard interaction, status communication, themes, or showcase controls.

## Required context

Read `requirements/03-components/ACCESSIBILITY.md`, the specific component contract, and relevant framework skill.

## Architecture rules

Prefer native HTML semantics; add ARIA only when needed to express a supported pattern. Keep visible and programmatic state aligned.

## Development workflow

Identify user tasks and states; choose semantics; define keyboard/focus behavior; implement; then combine automated checks with manual review.

## Validation checklist

Check accessible name/role/state, keyboard-only use, focus order/return, contrast, zoom/reflow, and screen-reader status.

## Expected deliverables

Explicit behavior and focused tests/checklist evidence; record untested assistive technology combinations.

## Common mistakes

Do not use color as the only signal, ARIA to patch unsuitable markup, or automated scans as proof of accessibility.
