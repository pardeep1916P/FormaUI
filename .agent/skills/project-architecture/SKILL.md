---
name: project-architecture
description: FormaUI package boundaries, data flow, and generated files. Use for cross-package changes, new packages, or architecture decisions.
---

# Project architecture skill

## Purpose

Make changes that respect FormaUI's package boundaries.

## When to use

Use for cross-package work, new package placement, dependency direction, or architecture decisions.

## Required context

Read `AGENTS.md`, current context state, `requirements/02-architecture/`, and this skill.

## Architecture rules

Keep `core` framework-neutral, styles separate, component source native by framework under `registry/<name>/`, showcase previews dependent on production source, and registry output distinct from development source.

## Development workflow

Trace the requirement to owning package; inspect actual imports and package manifests; identify the narrowest boundary; record a decision only when a real choice is made.

## Validation checklist

Check import direction, package scripts, compatibility, relevant tests, and context/change record.

## Expected deliverables

Focused code/docs, evidence from runnable checks, and updated context where state changed.

## Common mistakes

Do not add speculative layers, duplicate showcase implementations, or claim a proposed architecture is approved.
