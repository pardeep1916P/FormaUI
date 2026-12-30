# Product Requirements

This directory is the **single authoritative specification** for FormaUI. It defines _what_ FormaUI must do. Agent methodology lives under [`.agent/`](../.agent/README.md), and verified project state lives under [`.agent/context/`](../.agent/context/README.md).

## Status lifecycle

Every requirement document uses one of five explicit status labels:

| Status          | Meaning                                                                          |
| --------------- | -------------------------------------------------------------------------------- |
| **Proposed**    | Drafted and awaiting maintainer review/approval.                                 |
| **Approved**    | Accepted as target behavior; implementation may not yet exist.                   |
| **Implemented** | Source files exist in the repository; runtime verification may still be pending. |
| **Verified**    | Implemented **and** backed by executed build, test, and/or review evidence.      |
| **Deprecated**  | Superseded or scheduled for removal, linking to its replacement.                 |

Do not infer **Approved** or **Verified** status merely because files exist in the repository.

## Categories

| Category            | Directory              | Key documents                                                                                                                                                                                                                                                                                                                                                          |
| ------------------- | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 00 Project overview | `00-project-overview/` | [Vision](00-project-overview/VISION.md), [Goals](00-project-overview/GOALS.md), [Scope](00-project-overview/SCOPE.md), [Glossary](00-project-overview/GLOSSARY.md)                                                                                                                                                                                                     |
| 01 Product          | `01-product/`          | [Personas](01-product/USER_PERSONAS.md), [Journeys](01-product/USER_JOURNEYS.md), [DX](01-product/DEVELOPER_EXPERIENCE.md)                                                                                                                                                                                                                                             |
| 02 Architecture     | `02-architecture/`     | [System](02-architecture/SYSTEM_ARCHITECTURE.md), [Repository](02-architecture/REPOSITORY_ARCHITECTURE.md), [Components](02-architecture/COMPONENT_ARCHITECTURE.md), [Shared foundation](02-architecture/SHARED_FOUNDATION.md), [Decisions](02-architecture/ARCHITECTURE_DECISIONS.md)                                                                                 |
| 03 Components       | `03-components/`       | [Standards](03-components/COMPONENT_STANDARDS.md), [Contracts](03-components/COMPONENT_CONTRACTS.md), [Accessibility](03-components/ACCESSIBILITY.md), specs: [Button](03-components/specifications/button.md), [Input](03-components/specifications/input.md), [Checkbox](03-components/specifications/checkbox.md), [Dialog](03-components/specifications/dialog.md) |
| 04 Styling          | `04-styling/`          | [Tokens](04-styling/DESIGN_TOKENS.md), [SCSS](04-styling/SCSS_ARCHITECTURE.md), [CSS distribution](04-styling/CSS_DISTRIBUTION.md), [Theming](04-styling/THEMING.md), [Customization](04-styling/CUSTOMIZATION.md)                                                                                                                                                     |
| 05 CLI              | `05-cli/`              | [CLI requirements](05-cli/CLI_REQUIREMENTS.md), [Detection](05-cli/FRAMEWORK_DETECTION.md), [Install workflow](05-cli/INSTALLATION_WORKFLOW.md), [Dependencies](05-cli/DEPENDENCY_RESOLUTION.md), [Safe updates](05-cli/SAFE_UPDATES.md)                                                                                                                               |
| 06 Registry         | `06-registry/`         | [Registry](06-registry/REGISTRY_ARCHITECTURE.md), [Manifest schema](06-registry/MANIFEST_SCHEMA.md), [Versioning](06-registry/VERSIONING.md), [Security](06-registry/SECURITY.md)                                                                                                                                                                                      |
| 07 Showcase         | `07-showcase/`         | [Website](07-showcase/WEBSITE_REQUIREMENTS.md), [Previews](07-showcase/COMPONENT_PREVIEWS.md), [Interactive examples](07-showcase/INTERACTIVE_EXAMPLES.md), [GitHub Pages](07-showcase/GITHUB_PAGES.md)                                                                                                                                                                |
| 08 Compatibility    | `08-compatibility/`    | [Frameworks](08-compatibility/FRAMEWORK_SUPPORT.md), [Build tools](08-compatibility/BUILD_TOOL_SUPPORT.md), [SSR & hydration](08-compatibility/SSR_AND_HYDRATION.md), [Browsers](08-compatibility/BROWSER_SUPPORT.md)                                                                                                                                                  |
| 09 Quality          | `09-quality/`          | [Testing](09-quality/TESTING_STRATEGY.md), [Visual regression](09-quality/VISUAL_REGRESSION.md), [Performance](09-quality/PERFORMANCE.md), [Acceptance criteria](09-quality/ACCEPTANCE_CRITERIA.md)                                                                                                                                                                    |
| 10 Governance       | `10-governance/`       | [Contributions](10-governance/CONTRIBUTION_RULES.md), [Versioning](10-governance/VERSIONING_POLICY.md), [Releases](10-governance/RELEASE_PROCESS.md), [Coding standards](10-governance/CODING_STANDARDS.md)                                                                                                                                                            |

Record actual architectural decisions in [`.agent/context/decisions/`](../.agent/context/decisions/INDEX.md).
