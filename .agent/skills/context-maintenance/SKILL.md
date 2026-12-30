---
name: context-maintenance
description: Maintain factual persistent project state, architectural decisions, chronological change records, ownership metadata, and cross-agent handoffs under .agent/context/.
---

# Context Maintenance Skill

## Purpose

Ensure any developer or coding agent can take over FormaUI reliably without relying on prior chat transcripts.

## When to activate

- At the start of every task (to read and verify current state)
- Whenever repository state, architecture, component status, tasks, blockers, or decisions change
- Before completing a meaningful task or commit
- When handing work off to another agent or developer

## Required documentation to read

1. [`.agent/context/README.md`](../../context/README.md)
2. [`.agent/context/CURRENT_STATE.md`](../../context/CURRENT_STATE.md)
3. [`.agent/context/ACTIVE_TASKS.md`](../../context/ACTIVE_TASKS.md)
4. [`.agent/context/NEXT_STEPS.md`](../../context/NEXT_STEPS.md)
5. [`.agent/context/KNOWN_ISSUES.md`](../../context/KNOWN_ISSUES.md)
6. [`scripts/context/validate_context.py`](../../../scripts/context/validate_context.py)

## Architectural rules

- `.agent/context/` records **what is true now**; `requirements/` records **what should be built**; Git records **authoritative history**.
- Every change record in `.agent/context/changes/YYYY-MM-DD-short-description.md` must include all five validator-required headings: `## Changed files`, `## Requirements affected`, `## Work completed`, `## Validation performed`, and `## Remaining work`.
- Never insert a commit's own full SHA into the same commit.
- Never store secrets, credentials, personal data, or raw chat transcripts in context files.
- Never record an unexecuted check or unimplemented feature as verified or done.

## Development workflow

1. Verify existing context claims against actual source files before relying on them.
2. Update only the state files affected by your work (`CURRENT_STATE.md`, `PROJECT_STATUS.md`, `ACTIVE_TASKS.md`, `NEXT_STEPS.md`, `ARCHITECTURE_SNAPSHOT.md`, `COMPONENT_STATUS.md`, `KNOWN_ISSUES.md`).
3. Add or update the dated change record in `.agent/context/changes/`.
4. Record architectural decisions in `.agent/context/decisions/` and index them in `INDEX.md`.
5. Write a concise continuation handoff in `.agent/context/handoffs/` whenever follow-up steps span sessions.
6. Run `pnpm validate:context` when execution is permitted (or record as pending).

## Validation checklist

- [ ] All 7 core context files are non-empty and factually accurate.
- [ ] Change record includes all 5 required `##` headings with non-empty bodies.
- [ ] No commit self-SHA included.
- [ ] Status labels match reality (proposed / approved / implemented / verified / deprecated).
- [ ] Links point to `.agent/context/` and updated `requirements/` paths (no stale legacy paths).

## Expected deliverables

- Updated `.agent/context/` state files reflecting exact repository reality
- Dated change record (and handoff/ADR when applicable)

## Common mistakes

- Updating code without updating `COMPONENT_STATUS.md` or adding a change record
- Copying entire conversations into handoffs
- Marking planned items or hand-authored CSS mirrors as verified

## Related skills

- [`repository-governance`](../repository-governance/SKILL.md)
- [`project-architecture`](../project-architecture/SKILL.md)
- [`testing-and-validation`](../testing-and-validation/SKILL.md)
