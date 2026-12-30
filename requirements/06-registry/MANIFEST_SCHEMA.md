# Manifest schema

**Status: proposed**

## Purpose and scope

Specify metadata required for safe, reproducible source installation.

## Functional requirements

Describe component/version, framework and compatibility, source/destination paths, internal/external dependencies, styles/utilities, integrity hashes, and license.

## Non-functional requirements and constraints

Use a machine-validatable, versioned schema. Reject unknown unsafe paths, malformed hashes, and incompatible or incomplete records.

## Dependencies and acceptance criteria

See [registry architecture](REGISTRY_ARCHITECTURE.md), [security](SECURITY.md), and [dependency resolution](../05-cli/DEPENDENCY_RESOLUTION.md). Acceptance: valid and invalid examples can be tested once a schema is selected. Open: JSON Schema dialect and migration policy?
