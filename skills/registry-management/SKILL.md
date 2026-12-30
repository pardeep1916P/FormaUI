# Registry management skill

## Purpose

Guide future versioned component source metadata and artifacts.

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
