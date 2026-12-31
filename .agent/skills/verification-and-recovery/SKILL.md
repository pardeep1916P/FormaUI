---
name: verification-and-recovery
description: Run end-to-end verification gates (foundation, SSR/hydration, a11y, CLI/npm smoke checks) and execute safe rollback or recovery procedures.
---

# Verification and Recovery Skill

## Purpose

Complement `testing-and-validation` with operational verification gates across the entire release surface (static, schemas, SSR/hydration, a11y, packaging, CLI security) and safe recovery procedures when failures occur.

## When to activate

- Auditing a milestone gate before marking it complete
- Debugging CI, GitHub Pages, SSR hydration, or packaging failures
- Planning or executing a rollback, revert, deprecation, or CLI recovery path

## Required documentation to read

1. [`.agent/verification/README.md`](../../verification/README.md)
2. [`.agent/verification/foundation-checklist.md`](../../verification/foundation-checklist.md)
3. [`.agent/verification/ssr-and-a11y-matrix.md`](../../verification/ssr-and-a11y-matrix.md)
4. [`.agent/verification/recovery-and-rollback.md`](../../verification/recovery-and-rollback.md)
5. [`requirements/09-quality/TESTING_STRATEGY.md`](../../../requirements/09-quality/TESTING_STRATEGY.md)

## Architectural rules

- Report exact command outputs and exit codes; distinguish **Verified**, **Build/type/lint verified**, and **Pending / Not run**.
- Never force-push `main`, overwrite published immutable registry versions, or silence failing CI/a11y gates to ship.
- Keep recovery steps reversible and documented in `.agent/context/changes/` and `KNOWN_ISSUES.md`.

## Development workflow

1. Select the applicable checklist in `.agent/verification/`.
2. Run checks from narrowest to broadest (`lint`, `typecheck`, `validate:context`, `validate:registry`, `build`, runtime/browser/smoke suites when installed).
3. On failure, follow `.agent/verification/recovery-and-rollback.md` — diagnose root cause rather than masking symptoms.
4. Record exact evidence in the change record before handing off or committing.

## Validation checklist

- [ ] Applicable `.agent/verification/` checklist executed honestly.
- [ ] All unexecuted or blocked checks explicitly listed.
- [ ] Recovery/rollback actions documented if a revert or deprecation occurred.

## Expected deliverables

- Verified pass/fail matrix with exact evidence
- Updated `KNOWN_ISSUES.md` / change record when issues or recoveries occurred

## Common mistakes

- Claiming live deployment, SSR hydration, or screen-reader compliance from local static builds alone
- Reverting SHA-256-safe CI checkout back to `actions/checkout@v4`
- Rewriting immutable registry tags instead of publishing a patched version

## Related skills

- [`testing-and-validation`](../testing-and-validation/SKILL.md)
- [`accessibility`](../accessibility/SKILL.md)
- [`context-maintenance`](../context-maintenance/SKILL.md)
