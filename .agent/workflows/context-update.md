# Workflow: Context Update

## Relevant skills

Load: `context-maintenance`.

## Steps

1. **Verify facts against source:** Inspect actual repository files (and Git status/diff when commands are permitted). Never trust stale context blindly.
2. **Update only affected state files** under `.agent/context/`:
   - `CURRENT_STATE.md` — factual present state.
   - `PROJECT_STATUS.md` — milestone table.
   - `ACTIVE_TASKS.md` — ownership, priority, status, blockers.
   - `NEXT_STEPS.md` — concrete ordered follow-up actions.
   - `ARCHITECTURE_SNAPSHOT.md` — architecture as implemented.
   - `COMPONENT_STATUS.md` — per-component framework/spec/style/test status.
   - `KNOWN_ISSUES.md` — real bugs, tech debt, unresolved decisions, unverified gaps.
3. **Create change record:** Add `.agent/context/changes/YYYY-MM-DD-short-description.md` containing the five required sections: `## Changed files`, `## Requirements affected`, `## Work completed`, `## Validation performed`, `## Remaining work`. Do **not** include the commit's own full SHA.
4. **Record decisions/ownership/handoff as needed:**
   - Accepted or explicitly proposed architectural decisions → `decisions/NNNN-title.md` + `decisions/INDEX.md`.
   - Durable agent ownership → `agents/README.md`.
   - Cross-session continuation notes → `handoffs/YYYY-MM-DD-topic.md`.
5. **Validate:** Run `pnpm validate:context` (when execution is allowed) and verify links and dates.
