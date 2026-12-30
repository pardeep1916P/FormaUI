# Workflow: Architecture Change

## Relevant skills

Load: `project-architecture`, `repository-governance`, `context-maintenance`, plus any domain skill affected (`styling-and-theming`, `cli-development`, `registry-management`, `showcase-development`).

## Steps

1. **Read current architecture:** Inspect `.agent/instructions/architecture-rules.md`, `.agent/context/ARCHITECTURE_SNAPSHOT.md`, `.agent/context/decisions/INDEX.md`, and `requirements/02-architecture/`.
2. **Identify boundaries and risks:** Determine affected packages, dependency directions, build tools, CI workflows, consumer compatibility, and security implications.
3. **Draft an ADR:** Create `.agent/context/decisions/NNNN-short-title.md` with context, problem, options, decision, consequences, and status (`proposed` until accepted). Update `decisions/INDEX.md`.
4. **Update requirements:** Update relevant documents under `requirements/02-architecture/` and cross-references.
5. **Execute migration carefully:** Preserve useful existing work, avoid silent deletions, and update manifests/configs consistently.
6. **Validate and record limitations:** Run checks when allowed; otherwise record every pending manual step.
7. **Update context:** Update `ARCHITECTURE_SNAPSHOT.md`, `CURRENT_STATE.md`, `PROJECT_STATUS.md`, `ACTIVE_TASKS.md`, `NEXT_STEPS.md`, `KNOWN_ISSUES.md`, add a change record, and write a handoff note if follow-up work spans sessions.
