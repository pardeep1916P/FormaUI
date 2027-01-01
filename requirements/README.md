# Product requirements

This directory is the authoritative specification for FormaUI. Every document is a proposal until explicitly reviewed and approved; planned behavior is not implemented behavior. Keep each requirement concise, actionable, cross-linked, and honest about unknowns.

## Areas

| Area                                                      | Scope                                                         |
| --------------------------------------------------------- | ------------------------------------------------------------- |
| [00 Project overview](00-project-overview/VISION.md)      | Vision, goals, scope, shared terminology                      |
| [01 Product](01-product/USER_PERSONAS.md)                 | Users, journeys, developer experience                         |
| [02 Architecture](02-architecture/SYSTEM_ARCHITECTURE.md) | System, repository, components, foundation, decisions         |
| [03 Components](03-components/COMPONENT_STANDARDS.md)     | Contracts, accessibility, initial specifications              |
| [04 Styling](04-styling/DESIGN_TOKENS.md)                 | Tokens, SCSS, CSS distribution, themes, customization         |
| [05 CLI](05-cli/CLI_REQUIREMENTS.md)                      | Framework detection, installation, dependencies, safe updates |
| [06 Registry](06-registry/REGISTRY_ARCHITECTURE.md)       | Versioned source manifests, schema, security                  |
| [07 Showcase](07-showcase/WEBSITE_REQUIREMENTS.md)        | Astro site, previews, interactive examples, Pages             |
| [08 Compatibility](08-compatibility/FRAMEWORK_SUPPORT.md) | Frameworks, build tools, SSR, browsers                        |
| [09 Quality](09-quality/TESTING_STRATEGY.md)              | Testing, visual regression, performance, acceptance           |
| [10 Governance](10-governance/CONTRIBUTION_RULES.md)      | Contributions, versioning, releases, coding standards         |

Requirement documents use **proposed**, **approved**, **implemented**, or **deprecated** status. Approval and implementation require evidence and must not be inferred from this scaffold. Record accepted architectural decisions in `.agent/context/decisions/`.
