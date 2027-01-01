# Agent guidance

FormaUI is an early-stage, source-first, multi-framework UI design system adapted from shadcn/ui, styled with SCSS + BEM + `--ui-*` CSS custom properties (no Tailwind requirement). React and Vue 3 are live; Svelte 5, SolidJS, and Angular adapters are authored but not compiled or tested. Do not claim planned or unverified work is complete.

All agent configuration lives in [`.agent/`](.agent/README.md).

## Start here

1. Read [`.agent/README.md`](.agent/README.md), then [`CURRENT_STATE.md`](.agent/context/CURRENT_STATE.md), [`ACTIVE_TASKS.md`](.agent/context/ACTIVE_TASKS.md), [`NEXT_STEPS.md`](.agent/context/NEXT_STEPS.md), and [`KNOWN_ISSUES.md`](.agent/context/KNOWN_ISSUES.md).
2. Read [`project-overview.md`](.agent/instructions/project-overview.md) and [`coding-standards.md`](.agent/instructions/coding-standards.md).
3. Pick the skills that match the task from [`.agent/skills/README.md`](.agent/skills/README.md) and read each `SKILL.md`. Most agents do not load `.agent/skills/` automatically.
4. Read the relevant documents in [`requirements/`](requirements/README.md).
5. Inspect the working tree, recent commits, and actual source. Where context and source disagree, source wins; fix the context.

## Boundaries

- `registry/<name>/` is the only canonical component source. `packages/react` and `packages/vue` are build output shells derived from it; `packages/components/` holds placeholder READMEs only.
- Edit TypeScript sources. `registry/*/react/js`, `registry/*/vue/js`, `registry/*/styles/*.css`, `packages/styles/css`, `registry/generated/index.json`, and the `package.json` files of `packages/react` and `packages/vue` are generated.
- `packages/core` stays framework-independent. Design token values live only in `packages/tokens/tokens.css`.
- `apps/showcase/src/previews/` imports registry components; never copy component code there.
- `requirements/` is the specification, `.agent/context/` is verified current state, Git records changes, tests provide evidence.

## Before finishing

Follow [`validation.md`](.agent/workflows/validation.md) and [`context-update.md`](.agent/workflows/context-update.md): run the applicable checks, update the affected context files, and add a dated change record in the same commit. Report exactly what was run and what was not.
