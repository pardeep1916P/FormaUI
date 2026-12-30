# Persistent Project Context (`.agent/context/`)

This directory is the **single authoritative record** of what is currently true about FormaUI. It enables developers and different coding agents to resume work reliably without depending on prior chat histories.

It is **not** a substitute for reading actual source files, product specifications in [`requirements/`](../../requirements/README.md), operational skills in [`.agent/skills/`](../skills/README.md), or Git history.

## Required start-up reading

1. [`CURRENT_STATE.md`](CURRENT_STATE.md) — actual implementation state today.
2. [`ACTIVE_TASKS.md`](ACTIVE_TASKS.md) — ownership, priorities, status, blockers.
3. [`NEXT_STEPS.md`](NEXT_STEPS.md) — actionable ordered tasks for the next agent or developer.
4. Read [`PROJECT_STATUS.md`](PROJECT_STATUS.md), [`ARCHITECTURE_SNAPSHOT.md`](ARCHITECTURE_SNAPSHOT.md), [`COMPONENT_STATUS.md`](COMPONENT_STATUS.md), and [`KNOWN_ISSUES.md`](KNOWN_ISSUES.md) as relevant to your task.

Always verify claims in context against actual source files before editing.

## Directory roles

| Path                       | Responsibility                                                          |
| -------------------------- | ----------------------------------------------------------------------- |
| `CURRENT_STATE.md`         | Factual snapshot of what exists and works today                         |
| `PROJECT_STATUS.md`        | Milestone-level progress and evidence                                   |
| `ACTIVE_TASKS.md`          | Active tasks, owners, priorities, blockers                              |
| `NEXT_STEPS.md`            | Concrete next steps                                                     |
| `ARCHITECTURE_SNAPSHOT.md` | Implemented architecture and package boundaries                         |
| `COMPONENT_STATUS.md`      | Per-component implementation, styling, preview, and test status         |
| `KNOWN_ISSUES.md`          | Verified issues, technical debt, unresolved decisions, unvalidated gaps |
| `decisions/`               | Architecture Decision Records (`NNNN-title.md`) + `INDEX.md`            |
| `changes/`                 | Chronological change records (`YYYY-MM-DD-short-description.md`)        |
| `handoffs/`                | Concise cross-session continuation notes                                |
| `agents/`                  | Durable agent-session/ownership metadata (never secrets or transcripts) |

## Updating context

For every meaningful project change:

1. Update the affected state files above.
2. Add a dated record `changes/YYYY-MM-DD-short-description.md` with these five validator-required headings:
   - `## Changed files`
   - `## Requirements affected`
   - `## Work completed`
   - `## Validation performed`
   - `## Remaining work`
3. Do **not** insert a commit's own full SHA into the same commit.
4. Run `pnpm validate:context` (when execution is permitted). `scripts/context/validate_context.py` checks all seven core files and every change record under `.agent/context/changes/`.

Never claim an implementation, build, or test is complete or verified without actual evidence.
