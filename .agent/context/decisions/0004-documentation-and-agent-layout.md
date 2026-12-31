# ADR 0004: Documentation, Decisions, and `.agent/` Verification Layout

- **Status:** Proposed
- **Date:** 2026-12-31
- **Related requirements:** [`requirements/02-architecture/REPOSITORY_ARCHITECTURE.md`](../../../requirements/02-architecture/REPOSITORY_ARCHITECTURE.md), [`requirements/10-governance/CONTRIBUTION_RULES.md`](../../../requirements/10-governance/CONTRIBUTION_RULES.md)

## Context

The repository already maintains product requirements at root `requirements/` (`00-project-overview`–`10-governance`, 51 files) and agent assets under `.agent/` (`instructions/`, `skills/`, `context/`, `workflows/`, with ADRs in `.agent/context/decisions/`). The Universal UI architecture foundation also calls for predictable `.agent/requirements/`, `.agent/decisions/`, and `.agent/verification/` navigation paths without duplicating documentation.

## Problem

Should FormaUI move all 51 product requirement files and ADRs into new `.agent/` locations (breaking existing README, workflow, ADR, and contributor links), duplicate them in both places, or unify discovery cleanly with zero duplication?

## Options

1. Move `requirements/` and `.agent/context/decisions/` physically into `.agent/requirements/` and `.agent/decisions/`.
2. Duplicate documents in both root `requirements/` and `.agent/requirements/`.
3. Keep root `requirements/` as the canonical human-readable product specification and `.agent/context/decisions/` as the canonical ADR log, add lightweight redirect indexes at `.agent/requirements/README.md` and `.agent/decisions/README.md`, and add `.agent/verification/` for non-duplicative operational verification and recovery procedures.

## Decision

Adopt **Option 3**. Product specifications remain visible at the repository root in `requirements/`, ADRs remain in `.agent/context/decisions/` (preserving ADR `0001`–`0003` history and links), and `.agent/requirements/README.md` + `.agent/decisions/README.md` serve strictly as zero-duplication discovery pointers. `.agent/verification/` houses concrete verification checklists, SSR/a11y matrices, and rollback/recovery runbooks.

## Consequences

- **Positive:** Zero broken historical links, zero duplicated content, human contributors still see `requirements/` immediately at the repo root, and agents checking `.agent/{context,requirements,skills,workflows,decisions,verification}/` find every authoritative document in one hop.
- **Negative:** One extra navigation hop when traversing `.agent/requirements/README.md` or `.agent/decisions/README.md`.
- **Enforcement:** `scripts/context/validate_context.py` continues validating `.agent/context/` and change records without schema churn.
