---
name: cli-development
description: Design and safely implement the future forma (@forma-ui/cli) source-first installer covering detection, dependency resolution, dry-run previews, and safe updates.
---

# CLI Development Skill

## Purpose

Guide architecture and future implementation of FormaUI's source-first CLI (`forma` / `@forma-ui/cli`) with strict safety, determinism, and user-ownership guarantees.

## When to activate

- Refining CLI requirements or designing `packages/cli/` module architecture
- Implementing framework detection, registry fetching, dependency resolution, file installation, or update diffing
- Reviewing CLI security or recovery behavior

## Required documentation to read

1. [`requirements/05-cli/CLI_REQUIREMENTS.md`](../../../requirements/05-cli/CLI_REQUIREMENTS.md)
2. [`requirements/05-cli/FRAMEWORK_DETECTION.md`](../../../requirements/05-cli/FRAMEWORK_DETECTION.md)
3. [`requirements/05-cli/INSTALLATION_WORKFLOW.md`](../../../requirements/05-cli/INSTALLATION_WORKFLOW.md)
4. [`requirements/05-cli/DEPENDENCY_RESOLUTION.md`](../../../requirements/05-cli/DEPENDENCY_RESOLUTION.md)
5. [`requirements/05-cli/SAFE_UPDATES.md`](../../../requirements/05-cli/SAFE_UPDATES.md)
6. [`requirements/06-registry/SECURITY.md`](../../../requirements/06-registry/SECURITY.md)

## Architectural rules

- Keep CLI modules cleanly separated: `commands`, `detection`, `compatibility`, `registry`, `resolver`, `installer`, `updater`, `verification`.
- Treat target-project files and remote registry responses as **untrusted input**.
- Do not build the complete CLI prematurely while component contracts, registry schema, and security requirements remain proposed.
- Never silently overwrite user-modified files or run downloaded scripts automatically.

## Development workflow

1. Specify exact inputs, read-only inspection phase, dry-run plan output, and filesystem side effects.
2. Detect framework (React / Vue 3), version range, package manager, and styling setup deterministically without guessing from weak evidence.
3. Validate registry schema, path containment (no `..` / symlink escapes), and integrity hashes before writing.
4. Show planned file additions, modifications, conflicts, and dependency changes before applying.
5. Support explicit conflict choices (skip, diff, backup, overwrite with confirmation) and recoverable error messages.
6. Test against temporary fixture projects (React, Vue 3, ambiguous, unsupported, modified-file conflict, traversal attempt).

## Validation checklist

- [ ] Read-only detection handles ambiguous and unsupported projects safely.
- [ ] Path containment blocks traversal and writes outside project root.
- [ ] Integrity hash mismatches abort installation cleanly.
- [ ] User customizations trigger explicit conflict handling.
- [ ] No remote code or lifecycle scripts are executed automatically.

## Expected deliverables

- Focused CLI design/implementation scoped to approved requirements
- Fixture-based filesystem tests under `tests/cli/`
- Clear CLI docs distinguishing planned vs. implemented commands

## Common mistakes

- Claiming `npx @forma-ui/cli add button` works before the CLI and registry exist
- Inferring React or Vue from directory names alone
- Claiming atomic rollback without implementing and testing it

## Related skills

- [`registry-management`](../registry-management/SKILL.md)
- [`project-architecture`](../project-architecture/SKILL.md)
- [`testing-and-validation`](../testing-and-validation/SKILL.md)
