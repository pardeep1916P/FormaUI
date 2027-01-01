---
name: context-maintenance
description: Keep .agent/context accurate. Use when work changes project state, known issues, decisions, or component status, or needs a change record.
---

# Context maintenance skill

## Purpose

Keep durable repository state factual and useful for continuation.

## When to use

Use whenever work changes project state, ownership, known issues, decisions, or handoff.

## Required context

Read `.agent/context/README.md` and verify current source, Git status, and recent history.

## Architecture rules

Requirements describe desired behavior; context describes verified state; records describe changes; Git remains the authoritative change history.

## Development workflow

Update only relevant state files; add a dated change record in the same project change; distinguish proposed, implemented, and unverified work.

## Validation checklist

Run `pnpm validate:context`; verify record sections, changed-file coverage, dates, and links.

## Expected deliverables

Concise current state, actionable next steps, and a factual change record.

## Common mistakes

Do not copy conversation logs, invent decisions, claim tests without output, or leave stale handoffs as current.
