# Architecture Decision Records (ADRs)

ADRs capture consequential architecture choices with context, problem, options, decision, consequences, and status. Accepted ADRs are immutable — supersede with a new ADR rather than silently rewriting history.

| ADR                                                                | Title                                                                              | Status   | Date       |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------- | -------- | ---------- |
| [0001](0001-agent-directory-consolidation.md)                      | Consolidate agent ecosystem under `.agent/`                                        | Proposed | 2026-12-30 |
| [0002](0002-native-dialog-and-zero-runtime-deps.md)                | Use native HTML `<dialog>` and zero runtime dependencies for initial components    | Proposed | 2026-12-30 |
| [0003](0003-scss-authoring-css-distribution.md)                    | Author in SCSS with `.fu-*` scoping and distribute standalone CSS                  | Proposed | 2026-12-30 |
| [0004](0004-documentation-and-agent-layout.md)                     | Keep root `requirements/` + ADRs canonical; add `.agent/verification/` and indexes | Proposed | 2026-12-31 |
| [0005](0005-dual-distribution-canonical-source.md)                 | Dual distribution (npm + CLI/registry) from one canonical component source         | Proposed | 2026-12-31 |
| [0006](0006-build-orchestration-and-release-tooling.md)            | Build orchestration, Astro docs, CLI, and release tooling adoption gates           | Proposed | 2026-12-31 |
| [0007](0007-framework-adapter-and-headless-primitives-strategy.md) | Framework adapter tiers, meta-frameworks, and headless primitives strategy         | Proposed | 2026-12-31 |

Do not mark an ADR **Accepted** without maintainer review and approval.
