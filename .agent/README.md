# FormaUI agent configuration (`.agent/`)

The single location for repository-local agent instructions, skills, workflows, and project context. Root [`AGENTS.md`](../AGENTS.md) and [`.github/copilot-instructions.md`](../.github/copilot-instructions.md) are entry points that lead here.

| Directory                                           | Answers                        | Contents                                                                         |
| --------------------------------------------------- | ------------------------------ | -------------------------------------------------------------------------------- |
| [`instructions/`](instructions/project-overview.md) | What are the rules?            | Project overview and repository map; coding, styling, a11y, and motion standards |
| [`skills/`](skills/README.md)                       | How is this kind of work done? | One directory per skill, each with a `SKILL.md`                                  |
| [`workflows/`](workflows/README.md)                 | What are the steps?            | Changing or adding a component, validation, context updates                      |
| [`context/`](context/README.md)                     | What is true right now?        | State, architecture, component status, known issues, decisions, change records   |

Product requirements stay in [`requirements/`](../requirements/README.md) at the repository root.

## Rules for this directory

- State each fact once and link to it. Current state belongs in `context/`, durable rules in `instructions/`, step sequences in `workflows/`.
- Verify against source before writing. Mark anything not run as unverified.
- Do not add other top-level directories here without a recorded decision.
