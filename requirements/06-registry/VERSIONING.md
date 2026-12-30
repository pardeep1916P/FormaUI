# Registry versioning

**Status: proposed**

## Purpose and scope

Define identity and compatibility of distributed component source.

## Functional requirements

Associate each artifact with an immutable version and report compatibility and required dependencies. Explain how component and registry schema changes are versioned.

## Non-functional requirements and constraints

Do not silently replace a published version or present generated artifacts as authored source.

## Dependencies and acceptance criteria

See [manifest schema](MANIFEST_SCHEMA.md) and [release process](../10-governance/RELEASE_PROCESS.md). Acceptance: consumers can resolve a stable version and identify incompatible changes. Open: independent component versions or coordinated releases?
