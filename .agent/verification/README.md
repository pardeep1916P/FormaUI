# Verification & Recovery Runbooks (`.agent/verification/`)

This directory contains actionable verification checklists, SSR/a11y matrices, and recovery/rollback procedures. Unlike `requirements/` (what must be true) or `.agent/context/` (what is true right now), these runbooks define **exact repeatable verification and recovery procedures**.

## Runbooks

| Runbook                                                | When to use                                                                                     |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| [`foundation-checklist.md`](foundation-checklist.md)   | Verifying Milestone 0 / PR foundation gates (lint, typecheck, context, registry schemas, build) |
| [`ssr-and-a11y-matrix.md`](ssr-and-a11y-matrix.md)     | Verifying SSR, hydration, `'use client'`, keyboard, focus, and WCAG 2.2 AA accessibility        |
| [`recovery-and-rollback.md`](recovery-and-rollback.md) | Recovering from failed CI, broken Pages deploys, bad CLI copies, or failed npm releases         |

## Strict reporting rule

Record exact executed command outputs and exit codes. Never mark an unrun check as passed, and never treat a static build as proof of runtime behavior or accessibility.
