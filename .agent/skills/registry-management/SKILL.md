---
name: registry-management
description: Manage FormaUI component manifests, validation schemas, versioning, cryptographic integrity, licensing, and reproducible generated artifacts.
---

# Registry Management Skill

## Purpose

Keep FormaUI's future source-distribution registry reproducible, auditable, schema-validated, and strictly separated from authored development source.

## When to activate

- Designing or updating `registry/schemas/` or `registry/manifests/`
- Building or reviewing registry generation tooling
- Defining versioning, integrity hashing, or provenance rules for distributed components

## Required documentation to read

1. [`requirements/06-registry/REGISTRY_ARCHITECTURE.md`](../../../requirements/06-registry/REGISTRY_ARCHITECTURE.md)
2. [`requirements/06-registry/MANIFEST_SCHEMA.md`](../../../requirements/06-registry/MANIFEST_SCHEMA.md)
3. [`requirements/06-registry/VERSIONING.md`](../../../requirements/06-registry/VERSIONING.md)
4. [`requirements/06-registry/SECURITY.md`](../../../requirements/06-registry/SECURITY.md)
5. [`requirements/10-governance/VERSIONING_POLICY.md`](../../../requirements/10-governance/VERSIONING_POLICY.md)
6. [`registry/README.md`](../../../registry/README.md)

## Architectural rules

- Keep `registry/schemas/` (validation contracts), `registry/manifests/` (authored metadata), and `registry/generated/` (build outputs) strictly separate.
- Development source remains in `packages/components/`, `packages/core/`, and `packages/styles/`.
- Never hand-edit `registry/generated/` or publish mutable versions that silently overwrite prior releases.
- Preserve license and provenance fields in every component manifest.

## Development workflow

1. Version and validate the manifest schema before authoring production manifests.
2. Author source metadata referencing exact relative paths, target frameworks, compatibility ranges, internal/external deps, styles, and license.
3. Validate paths (no traversal/absolute paths), hashes, and missing file references.
4. Generate distributable artifacts reproducibly from reviewed source.
5. Verify valid and invalid manifest fixtures (malformed schema, hash mismatch, unknown framework, missing dependency).

## Validation checklist

- [ ] Schema dialect and version declared explicitly.
- [ ] All source and destination paths are relative, normalized, and contained.
- [ ] Internal/external dependencies include version ranges and reasons.
- [ ] Integrity hashes computed deterministically from real build artifacts (never invented).
- [ ] License and upstream attribution fields preserved.

## Expected deliverables

- Validated schemas and/or authored manifests matching real component source
- Negative security/validation test fixtures once tooling exists
- Updated documentation distinguishing proposed vs. live registry status

## Common mistakes

- Treating `registry/` as the development source directory
- Inventing placeholder SHA-256 hashes
- Claiming a live registry endpoint exists before deployment is complete

## Related skills

- [`cli-development`](../cli-development/SKILL.md)
- [`repository-governance`](../repository-governance/SKILL.md)
- [`project-architecture`](../project-architecture/SKILL.md)
