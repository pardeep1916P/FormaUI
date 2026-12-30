# Registry architecture

**Status: proposed**

## Purpose and scope

Describe future versioned component-source distribution.

## Functional requirements

Separate schemas, authored manifests, and generated artifacts under `registry/`. Manifests describe versions, frameworks, compatibility, files, dependencies, styles, utilities, integrity, and licensing.

## Non-functional requirements and constraints

Keep development source distinct from generated distributables; validate input before publication or installation.

## Dependencies and acceptance criteria

See [manifest schema](MANIFEST_SCHEMA.md), [versioning](VERSIONING.md), and [security](SECURITY.md). Acceptance: an artifact can be traced to source and a version. Open: where will immutable releases be hosted?
