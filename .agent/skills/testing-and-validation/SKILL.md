---
name: testing-and-validation
description: Design meaningful tests, run verification gates when allowed, and report exact, unexaggerated validation evidence across FormaUI.
---

# Testing and Validation Skill

## Purpose

Ensure every claim of correctness is backed by real, reproducible verification — and prevent fake placeholder tests or overstated validation reports.

## When to activate

- Adding or updating component tests, contract tests, CLI tests, or Playwright browser tests
- Updating CI workflows or validation scripts
- Running or documenting pre-commit / pre-PR checks
- Completing a task when command execution is restricted

## Required documentation to read

1. [`requirements/09-quality/TESTING_STRATEGY.md`](../../../requirements/09-quality/TESTING_STRATEGY.md)
2. [`requirements/09-quality/VISUAL_REGRESSION.md`](../../../requirements/09-quality/VISUAL_REGRESSION.md)
3. [`requirements/09-quality/PERFORMANCE.md`](../../../requirements/09-quality/PERFORMANCE.md)
4. [`requirements/09-quality/ACCEPTANCE_CRITERIA.md`](../../../requirements/09-quality/ACCEPTANCE_CRITERIA.md)
5. [`tests/README.md`](../../../tests/README.md)

## Architectural rules

- Never write always-passing placeholder tests or import uninstalled test runners in active `.ts`/`.tsx` files.
- Keep test categories organized under `packages/components/*/tests/` (component-local) and root `tests/{contracts,cli,integration,visual,compatibility}/`.
- Never claim lint, typecheck, build, or tests passed unless the command actually ran and succeeded in this session.
- If execution is prohibited or tools are missing, write concrete test matrices and mark status as **Not validated / Pending**.

## Development workflow

1. Identify observable user behavior, edge cases, SSR constraints, and cross-framework parity risks.
2. Select the narrowest relevant verification layers (static lint/typecheck, unit/contract, accessibility, visual/Playwright, compatibility).
3. Author deterministic tests targeting real failures (state transitions, keyboard events, ARIA wiring, focus restoration, error states).
4. Execute checks (when permitted) from narrowest to broadest and capture exact command output.
5. Record exact results and unrun checks in `.agent/context/changes/` and the completion summary.

## Validation checklist

- [ ] `pnpm lint` (ESLint + Prettier)
- [ ] `pnpm typecheck` (`astro check` and package `tsc` once configured)
- [ ] `pnpm validate:context`
- [ ] `pnpm build`
- [ ] Framework component tests (`vitest` + Testing Library — pending setup)
- [ ] Browser/a11y/visual checks (`@playwright/test` — pending setup)
- [ ] Exact gaps and unrun commands explicitly listed

## Expected deliverables

- Real test specs/suites aligned with requirements (no empty fakes)
- Truthful validation summary distinguishing **Verified** vs. **Pending / Not run**

## Common mistakes

- Claiming a successful static build proves runtime behavior or accessibility
- Writing snapshot-only tests instead of behavioral assertions
- Leaving unused test-runner imports that break TypeScript or ESLint

## Related skills

- [`component-development`](../component-development/SKILL.md)
- [`accessibility`](../accessibility/SKILL.md)
- [`context-maintenance`](../context-maintenance/SKILL.md)
