# Repository structure

**Status: proposed**

## Purpose and scope

Map the logical monorepo boundaries.

## Functional requirements

- `apps/` contains the showcase and future playground; `packages/` separates core, styles, native components, and CLI.
- `registry/` separates schemas, manifests, and generated artifacts; `examples/` separates React and Vue 3 consumers.
- `requirements/`, `.agent/skills/`, `.agent/context/`, `tests/`, and `scripts/` keep specification, agent method, current state, verification, and automation distinct.

## Constraints and dependencies

Use pnpm workspaces. Do not create meaningless empty files or require a directory tree to precede a justified package.

## Acceptance criteria and open questions

Every implemented artifact has one clear source-of-truth location. See [architecture](SYSTEM_ARCHITECTURE.md). Open: what package publication/versioning boundaries are needed?
