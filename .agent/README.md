# FormaUI Agent Ecosystem (`.agent/`)

This directory is the **single authoritative location** for all repository-local AI agent instructions, operational skills, workflows, and persistent project context.

> **Important:** Do not assume every coding agent automatically discovers `.agent/`. Root [`AGENTS.md`](../AGENTS.md) and [`.github/copilot-instructions.md`](../.github/copilot-instructions.md) serve as lightweight cross-agent entry points that direct agents here.

## Directory layout

| Directory                                           | Responsibility                    | Source of truth for                                                                                                 |
| --------------------------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| [`instructions/`](instructions/project-overview.md) | Repository-wide agent rules       | Architecture boundaries, coding standards, documentation rules, security rules, and contribution expectations       |
| [`skills/`](skills/README.md)                       | Focused operational guides        | _How_ agents perform specific categories of work (explicitly loaded per task)                                       |
| [`context/`](context/README.md)                     | Persistent project memory         | _What_ is currently true in the repository: state, milestones, tasks, ADRs, change records, handoffs, and ownership |
| [`workflows/`](workflows/README.md)                 | Repeatable step-by-step playbooks | End-to-end sequences for common tasks (new component, modification, architecture change, docs, context, release)    |

Product requirements live separately at the repository root in [`requirements/`](../requirements/README.md). Requirements define _what_ FormaUI must do; `.agent/` defines _how_ agents collaborate, execute, and preserve state.

## Mandatory start-up sequence

Before editing any file, every agent must:

1. Read this file (`.agent/README.md`).
2. Read [`.agent/context/README.md`](context/README.md).
3. Read [`CURRENT_STATE.md`](context/CURRENT_STATE.md), [`ACTIVE_TASKS.md`](context/ACTIVE_TASKS.md), and [`NEXT_STEPS.md`](context/NEXT_STEPS.md).
4. Inspect the relevant requirements in [`requirements/`](../requirements/README.md).
5. Select and read the relevant skills listed in [`.agent/skills/README.md`](skills/README.md).
6. Inspect actual source files to verify context claims before relying on them.
7. Check task ownership and blockers in [`ACTIVE_TASKS.md`](context/ACTIVE_TASKS.md) and [`agents/README.md`](context/agents/README.md).

## Closing sequence

After meaningful work (and before committing when Git operations are permitted):

1. Update applicable files under `.agent/context/` (`CURRENT_STATE.md`, `PROJECT_STATUS.md`, `ACTIVE_TASKS.md`, `NEXT_STEPS.md`, `ARCHITECTURE_SNAPSHOT.md`, `COMPONENT_STATUS.md`, `KNOWN_ISSUES.md`).
2. Add or update a chronological record under `.agent/context/changes/YYYY-MM-DD-short-description.md`.
3. Never insert a commit's own full SHA into the same commit.
4. Create or update a handoff note under `.agent/context/handoffs/` when another agent or developer needs continuation details.
5. Never claim a build, test, or workflow passed unless it was actually executed and its output inspected.

## Legacy migration notice

Before `.agent/` was established, the repository had root-level `skills/`, `context/`, and `.agents/`. Their content has been migrated into `.agent/`. Because the migration task ran in a no-command environment without file-deletion tools, legacy directories remain on disk solely as redirect stubs pending manual cleanup. Never treat legacy directories as authoritative.
