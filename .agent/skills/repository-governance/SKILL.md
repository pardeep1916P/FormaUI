---
name: repository-governance
description: Uphold repository organization, contribution policies, documentation integrity, requirement lifecycle statuses, licensing/provenance, and safe change management.
---

# Repository Governance Skill

## Purpose

Keep FormaUI coherent, contributor-friendly, legally clean, and free of duplicated documentation, stale redirects, or unreviewed scope creep.

## When to activate

- Reorganizing folders or renaming authoritative documentation files
- Updating `AGENTS.md`, `.github/copilot-instructions.md`, `CONTRIBUTING.md`, `README.md`, or `CHANGELOG.md`
- Reviewing licensing, third-party attribution, or source provenance
- Preparing pull requests, release processes, or CI governance workflows

## Required documentation to read

1. [`.agent/instructions/documentation-rules.md`](../../instructions/documentation-rules.md)
2. [`.agent/instructions/contribution-rules.md`](../../instructions/contribution-rules.md)
3. [`.agent/instructions/security-rules.md`](../../instructions/security-rules.md)
4. [`requirements/10-governance/CONTRIBUTION_RULES.md`](../../../requirements/10-governance/CONTRIBUTION_RULES.md)
5. [`requirements/10-governance/VERSIONING_POLICY.md`](../../../requirements/10-governance/VERSIONING_POLICY.md)
6. [`requirements/10-governance/RELEASE_PROCESS.md`](../../../requirements/10-governance/RELEASE_PROCESS.md)
7. [`requirements/10-governance/CODING_STANDARDS.md`](../../../requirements/10-governance/CODING_STANDARDS.md)

## Architectural rules

- Maintain a single source of truth: requirements in `requirements/`, agent ecosystem in `.agent/`, product code in `packages/`, showcase in `apps/showcase/`.
- Keep `AGENTS.md` and `.github/copilot-instructions.md` as concise pointers to `.agent/` rather than duplicate manuals.
- Keep legacy redirect stubs explicitly marked pending deletion if file deletion is unavailable in the environment.
- Preserve Apache-2.0 licensing (`LICENSE`) and record upstream provenance/attribution for any adapted open-source material.
- Keep GitHub Actions workflows least-privilege and showcase deployment decoupled from npm publishing.

## Development workflow

1. Check whether proposed changes already have an authoritative home before creating a new document.
2. Update cross-references whenever paths change.
3. Verify status labels (`proposed`, `approved`, `implemented`, `verified`, `deprecated`) across touched docs.
4. Confirm change records, `CHANGELOG.md` (when notable), and PR templates reflect the updated structure.
5. Note any manual cleanup or Git operations that could not be executed in the current environment.

## Validation checklist

- [ ] No duplicate authoritative docs across root `context/`/`skills/` and `.agent/`.
- [ ] All internal Markdown links resolve to canonical paths.
- [ ] Entry points (`AGENTS.md`, `copilot-instructions.md`) reference `.agent/` explicitly.
- [ ] Provenance and Apache-2.0 compliance documented.
- [ ] CI workflows use least-privilege permissions and exact tool versions.

## Expected deliverables

- Clean, non-duplicated documentation and governance files
- Updated cross-references and honest migration/cleanup notes

## Common mistakes

- Duplicating large rule sets across `AGENTS.md`, `copilot-instructions.md`, and `.agent/instructions/`
- Deleting useful historical records instead of migrating them
- Mixing unreleased/proposed features into `CHANGELOG.md` as released versions

## Related skills

- [`context-maintenance`](../context-maintenance/SKILL.md)
- [`project-architecture`](../project-architecture/SKILL.md)
- [`registry-management`](../registry-management/SKILL.md)
