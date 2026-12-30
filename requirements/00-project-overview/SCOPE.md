# Scope

**Status: proposed**

## Purpose and scope

Define what FormaUI includes now, what is planned next, and what is explicitly deferred, complementing [VISION.md](VISION.md) and [GOALS.md](GOALS.md).

## Current scope (initial foundation + first four components)

- Consolidated `.agent/` ecosystem (instructions, 12 operational skills, 6 workflows, persistent context).
- Categorized product requirements (`00-project-overview` through `10-governance`).
- Framework-independent core foundation (`packages/core/`).
- SCSS design system with standalone CSS distribution (`packages/styles/`).
- Four initial shadcn/ui-inspired components implemented natively in **React** and **Vue 3**:
  1. `Button`
  2. `Input`
  3. `Checkbox`
  4. `Dialog`
- Astro showcase (`apps/showcase/`) configured for GitHub Pages (`/forma-ui/`) with production-backed React and Vue 3 previews.

## Out of scope / deferred

- Expanding the component catalog beyond the initial four (for example `Select`, whose draft remains preserved as deferred) until the initial four are validated with real tests and builds.
- Full CLI implementation (`forma` / `@forma-ui/cli` under `packages/cli/`).
- Live registry generation and publication (`registry/generated/`).
- Consumer example projects (`examples/react/`, `examples/vue3/`).
- Future frameworks: **Vue 2**, Angular, Svelte, Web Components.
- npm publishing and public release guarantees.

## Acceptance criteria and open questions

New work must trace back to an in-scope boundary and keep status labels honest. Open: which milestones and test gates are required before declaring v0.1.0 ready and promoting additional components into scope? See [FRAMEWORK_SUPPORT.md](../08-compatibility/FRAMEWORK_SUPPORT.md).
