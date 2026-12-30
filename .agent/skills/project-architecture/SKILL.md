---
name: project-architecture
description: Preserve FormaUI monorepo boundaries, framework-independent foundations, dependency direction, and architectural decision hygiene.
---

# Project Architecture Skill

## Purpose

Ensure every cross-cutting, structural, or package-level change preserves FormaUI's multi-framework, source-first architecture without introducing unnecessary abstractions or coupling.

## When to activate

- Creating, moving, or renaming packages or top-level directories
- Changing dependency direction between `packages/*`, `apps/*`, `registry/`, or `examples/`
- Updating `pnpm-workspace.yaml`, `tsconfig.base.json`, or root tooling configs
- Evaluating new runtime dependencies or architectural trade-offs

## Required documentation to read

1. [`.agent/instructions/architecture-rules.md`](../../instructions/architecture-rules.md)
2. [`.agent/context/ARCHITECTURE_SNAPSHOT.md`](../../context/ARCHITECTURE_SNAPSHOT.md)
3. [`.agent/context/decisions/INDEX.md`](../../context/decisions/INDEX.md)
4. [`requirements/02-architecture/SYSTEM_ARCHITECTURE.md`](../../../requirements/02-architecture/SYSTEM_ARCHITECTURE.md)
5. [`requirements/02-architecture/REPOSITORY_ARCHITECTURE.md`](../../../requirements/02-architecture/REPOSITORY_ARCHITECTURE.md)
6. [`requirements/02-architecture/SHARED_FOUNDATION.md`](../../../requirements/02-architecture/SHARED_FOUNDATION.md)

## Architectural rules

- Keep `packages/core/` strictly framework-independent (zero React, Vue, or Astro imports).
- Keep `packages/styles/` responsible for SCSS authoring and consumer-ready CSS distribution.
- Keep `packages/components/<name>/` separated into `spec/`, `common/`, `react/`, `vue3/`, `styles/`, and `tests/`.
- Keep `apps/showcase/src/previews/` consuming production components rather than duplicating them.
- Keep `registry/schemas/`, `registry/manifests/`, and `registry/generated/` strictly separated.
- Prefer pnpm workspaces directly; do not introduce Nx or Turborepo without a concrete need and ADR.

## Development workflow

1. Trace the change to the owning requirement and package boundary.
2. Inspect actual imports, `package.json` manifests, and `tsconfig` paths.
3. Choose the minimal boundary that satisfies the requirement without speculative layers.
4. Record material choices in `.agent/context/decisions/NNNN-short-title.md` and update `INDEX.md`.
5. Update `.agent/context/ARCHITECTURE_SNAPSHOT.md` and requirement docs when structure changes.

## Validation checklist

- [ ] No reverse dependencies (for example `core` importing `components` or `showcase`).
- [ ] No framework imports in `packages/core/`, `spec/`, or `common/`.
- [ ] No duplicate production component code inside `apps/showcase/`.
- [ ] Package manifests match `pnpm-workspace.yaml` patterns.
- [ ] Material decisions recorded as ADRs (marked `proposed` until accepted).

## Expected deliverables

- Scoped structural changes with clean import direction
- Updated `ARCHITECTURE_SNAPSHOT.md` and ADR(s) if applicable
- Change record in `.agent/context/changes/`

## Common mistakes

- Introducing premature abstractions (monorepo orchestrators, generic runtime adapters) before real demand exists
- Marking proposed architectural choices as approved without maintainer sign-off
- Mixing agent metadata (`.agent/`) into product packages (`packages/`)

## Related skills

- [`component-development`](../component-development/SKILL.md)
- [`repository-governance`](../repository-governance/SKILL.md)
- [`context-maintenance`](../context-maintenance/SKILL.md)
- [`styling-and-theming`](../styling-and-theming/SKILL.md)
