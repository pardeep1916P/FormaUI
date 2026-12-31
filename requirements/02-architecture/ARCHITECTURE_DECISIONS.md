# Architecture Decisions

**Status: proposed**

Authoritative Architecture Decision Records (ADRs) live in [`.agent/context/decisions/`](../../.agent/context/decisions/INDEX.md). Do not duplicate ADR bodies here.

## Index

| ADR                                                                                                   | Topic                                                                              | Status   |
| ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | -------- |
| [ADR 0001](../../.agent/context/decisions/0001-agent-directory-consolidation.md)                      | Consolidate agent ecosystem under `.agent/`                                        | Proposed |
| [ADR 0002](../../.agent/context/decisions/0002-native-dialog-and-zero-runtime-deps.md)                | Native HTML `<dialog>` and zero runtime dependencies for initial components        | Proposed |
| [ADR 0003](../../.agent/context/decisions/0003-scss-authoring-css-distribution.md)                    | Author in SCSS with `.fu-*` scoping and distribute standalone CSS                  | Proposed |
| [ADR 0004](../../.agent/context/decisions/0004-documentation-and-agent-layout.md)                     | Keep root `requirements/` + ADRs canonical; add `.agent/verification/` and indexes | Proposed |
| [ADR 0005](../../.agent/context/decisions/0005-dual-distribution-canonical-source.md)                 | Dual distribution (npm + CLI/registry) from one canonical component source         | Proposed |
| [ADR 0006](../../.agent/context/decisions/0006-build-orchestration-and-release-tooling.md)            | Build orchestration, Astro docs, CLI, and release tooling adoption gates           | Proposed |
| [ADR 0007](../../.agent/context/decisions/0007-framework-adapter-and-headless-primitives-strategy.md) | Framework adapter tiers, meta-frameworks, and headless primitives strategy         | Proposed |

## Planned ADRs

- **ADR 0008 (Milestone 2):** Tier 2 headless primitives spike (`Select` + `Popover`): Zag.js vs. framework-native primitives (`@radix-ui`, Reka UI, Bits UI, Angular CDK, Kobalte).
- **ADR 0009 (Milestone 6):** Public npm scope alignment (`@formaui/*` vs. `@forma-ui/*`) and linked vs. independent Changesets versioning.

## Related documents

- [System architecture](SYSTEM_ARCHITECTURE.md)
- [Distribution architecture](DISTRIBUTION_ARCHITECTURE.md)
- [Roadmap](../00-project-overview/ROADMAP.md)
