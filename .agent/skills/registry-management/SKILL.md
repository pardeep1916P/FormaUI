---
name: registry-management
description: Registry metadata, generated index, hashes, and validation scripts. Use when changing metadata.json, scripts/registry, or how components are indexed.
---

# Registry management skill

## Purpose

Guide changes to component metadata, the generated index, and the registry scripts.

## When to use

Use for manifest/schema, generation, versioning, integrity, licensing, or publication preparation.

## Required context

Read `requirements/06-registry/`, CLI safe-update requirements, and relevant source packages.

## Architecture rules

Keep authored source, validated manifests, schemas, and generated artifacts distinct. Preserve traceability and immutable published versions.

## Development workflow

Validate schema and paths; derive artifacts reproducibly; check framework compatibility/dependencies; verify hashes and licenses; review diffs.

## Validation checklist

Exercise malformed metadata, traversal, missing files, incompatible versions, integrity mismatch, and reproducibility.

## Expected deliverables

Validated metadata/artifacts with provenance and focused checks.

## Common mistakes

Do not hand-edit generated output, trust remote paths, or invent release/version guarantees.
