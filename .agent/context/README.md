# Persistent project context

This directory records what is true about the repository now. It is not a substitute for source inspection, requirements, skills, or Git history.

## Required start-up reading

Read `CURRENT_STATE.md`, `ACTIVE_TASKS.md`, `NEXT_STEPS.md`, and `KNOWN_ISSUES.md`, then verify claims against files, working tree, and recent commits. Read `ARCHITECTURE_SNAPSHOT.md`, `COMPONENT_STATUS.md`, and `DEPLOYMENT.md` when relevant.

## Updating context

Follow [`context-update.md`](../workflows/context-update.md). For every meaningful project change, update relevant state and add one `changes/YYYY-MM-DD-short-description.md` record in the same commit. Each record must have sections named **Changed files**, **Requirements affected**, **Work completed**, **Validation performed**, and **Remaining work**. A context-only change still needs a record. Do not claim tests or functionality that have not been verified.

The validator checks these files and required record sections. The pull-request workflow also checks that non-context changes include a context update and a changed record. This intentionally simple rule avoids Git-history heuristics and context-update loops.

Use `handoffs/` for concise continuation notes, `decisions/` for actual decisions (not proposed ideas), `agents/` for durable ownership records, and `changes/` for chronological change records. Keep each entry factual and link to requirements where useful.
