# Agent guidance

FormaUI is an early-stage, source-first design system targeting native React and Vue 3 implementations. Do not build future frameworks or claim planned features are implemented.

## Start here

1. Read this file, applicable `.github/instructions/` guidance, `context/README.md`, `CURRENT_STATE.md`, `ACTIVE_TASKS.md`, and `NEXT_STEPS.md`.
2. Read the relevant requirement and focused skill from `requirements/` and `skills/`.
3. Inspect the working tree, recent commits, and actual source; verify context claims before relying on them.

## Boundaries

- `requirements/` is the product specification; `skills/` explains how agents work; `context/` records verified current state; Git records changes; tests provide evidence.
- Keep shared foundations framework-independent. Put production component source under `packages/components/`; showcase examples belong under `apps/showcase/src/previews/` and must use production components rather than duplicate them.
- Do not implement the complete CLI or registry as part of scaffolding.

## Workflow

Update task progress and relevant context. Before a meaningful project change is committed, update applicable context and add a change record in the same commit. Validate with existing commands (`pnpm lint`, `pnpm typecheck`, `pnpm validate:context`, `pnpm build`) and report exact results. Finish by updating current state, tasks, next steps, known issues, and handoff information as applicable.

Load the relevant skill explicitly; files in `skills/` are not automatically loaded by every agent. See `.github/copilot-instructions.md` for Copilot-specific entry guidance.
