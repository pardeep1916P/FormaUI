# ADR 0001: Consolidate Agent Ecosystem Under `.agent/`

- **Status:** Proposed
- **Date:** 2026-12-30
- **Related requirements:** [`requirements/02-architecture/REPOSITORY_ARCHITECTURE.md`](../../../requirements/02-architecture/REPOSITORY_ARCHITECTURE.md), [`requirements/10-governance/CONTRIBUTION_RULES.md`](../../../requirements/10-governance/CONTRIBUTION_RULES.md)

## Context

The initial scaffold placed agent-related assets across three separate top-level locations: `.agents/`, `skills/`, and `context/`, plus root `AGENTS.md` and `.github/copilot-instructions.md`. This mixed repository product concerns with agent workflow metadata and fragmented where agents look for guidance.

## Problem

New contributors and different coding agents (Antigravity, Copilot, Cursor, others) need one unambiguous, predictable home for repository-specific instructions, skills, workflows, and persistent state without duplicating guidance across root files.

## Options

1. Keep separate root-level `skills/`, `context/`, and `.agents/` folders.
2. Consolidate instructions, skills, workflows, and persistent context under `.agent/`, keeping `AGENTS.md` and `.github/copilot-instructions.md` as thin cross-agent entry points.
3. Put everything into `.github/`.

## Decision

Adopt **Option 2**: consolidate all repository-local agent instructions, skills, workflows, and persistent context under `.agent/`. Keep `requirements/` at the repository root as the product specification and keep `AGENTS.md` and `.github/copilot-instructions.md` as minimal entry points that direct agents to `.agent/`. Update `scripts/context/validate_context.py` to validate `.agent/context/`.

## Consequences

- **Positive:** Clear separation between product files (`apps/`, `packages/`, `requirements/`, `registry/`) and agent infrastructure (`.agent/`). Easier onboarding across coding agents.
- **Negative:** One-time migration cost across links and CI script paths. Tools that auto-load only root `AGENTS.md` or `.github/copilot-instructions.md` must rely on explicit links to `.agent/skills/`.
- **Operational note:** Because deletion commands were disallowed during migration, legacy directories remain as redirect stubs until manually removed.
