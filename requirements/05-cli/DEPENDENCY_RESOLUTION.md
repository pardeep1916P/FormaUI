# Dependency resolution

**Status: proposed**

## Purpose and scope

Specify resolution of external and internal component dependencies.

## Functional requirements

Declare dependency name, compatible range, reason, and whether it is installed or represented as source. Detect existing versions and explain conflicts before changes.

## Non-functional requirements and constraints

Use supported package-manager metadata; do not run package scripts from downloaded source automatically. Keep dependency resolution deterministic and auditable.

## Dependencies and acceptance criteria

See [manifest schema](../06-registry/MANIFEST_SCHEMA.md) and [CLI workflow](INSTALLATION_WORKFLOW.md). Acceptance: a dry run shows all requested changes and incompatibilities. Open: which package managers are first supported?
