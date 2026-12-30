# Registry security

**Status: proposed**

## Purpose and scope

Set trust boundaries for registry data and source distribution.

## Functional requirements

Validate manifests and source paths, verify integrity before installation, identify licenses, and document provenance and compatibility.

## Non-functional requirements and constraints

Treat remote metadata and files as untrusted input. Prevent path traversal, unsafe writes, integrity substitution, accidental secret exposure, and automatic execution of downloaded code.

## Dependencies and acceptance criteria

Coordinate with [safe updates](../05-cli/SAFE_UPDATES.md) and [manifest schema](MANIFEST_SCHEMA.md). Acceptance: threat cases have automated tests and user-visible errors before registry release. Open: what signing/provenance mechanism is justified?
