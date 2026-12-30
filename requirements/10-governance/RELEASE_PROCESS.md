# Release process

**Status: proposed**

## Purpose and scope

Describe a future auditable release process.

## Functional requirements

Verify tests, package contents, generated registry artifacts, changelog, version compatibility, and release notes before distribution.

## Non-functional requirements and constraints

Keep showcase deployment independent of npm publishing. Do not publish packages or registry artifacts until owners and release gates are approved.

## Dependencies and acceptance criteria

See [versioning policy](VERSIONING_POLICY.md), [registry](../06-registry/REGISTRY_ARCHITECTURE.md), and [testing](../09-quality/TESTING_STRATEGY.md). Acceptance: released artifacts map to reviewed source and reproducible evidence. Open: who can publish and how are releases signed?
