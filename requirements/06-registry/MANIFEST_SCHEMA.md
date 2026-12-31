# Manifest Schema

**Status: proposed** (Draft 2020-12 JSON Schemas authored in `registry/schemas/`; CI validator active; authored manifests & build generator deferred to Milestone 5)

## Schema files

- [`registry/schemas/component.schema.json`](../../registry/schemas/component.schema.json) — per-component distribution manifest (`schemaVersion: "1.0.0"`).
- [`registry/schemas/registry-index.schema.json`](../../registry/schemas/registry-index.schema.json) — versioned registry index linking all published component manifests.

## Required fields (`component.schema.json`)

| Field                  | Type / Constraint                                                                          | Purpose                                                                                                                                    |
| ---------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `$schema`              | string (optional URL/path)                                                                 | Links JSON Schema validation dialect (`2020-12`).                                                                                          |
| `schemaVersion`        | `"1.0.0"` (semver)                                                                         | Enables forward-compatible schema migrations.                                                                                              |
| `name`                 | kebab-case string                                                                          | Canonical component identifier (e.g., `button`, `dialog`).                                                                                 |
| `version`              | semver string                                                                              | Component release version.                                                                                                                 |
| `category`             | enum (`forms`, `overlays`, `navigation`, `data-display`, `advanced`)                       | Maps to documented component taxonomy.                                                                                                     |
| `tier`                 | enum (`native`, `headless`)                                                                | Aligns with ADR `0007` primitive tiering.                                                                                                  |
| `license`              | string (SPDX, e.g., `Apache-2.0`)                                                          | Preserves licensing metadata during distribution.                                                                                          |
| `provenance`           | object (`origin`, optional `upstreamUrl`, `upstreamLicense`, `attribution`)                | Preserves MIT/upstream notices (e.g., shadcn/ui `new-york-v4`).                                                                            |
| `styles`               | array of relative paths                                                                    | Required stylesheet dependencies (`packages/styles` + component CSS).                                                                      |
| `registryDependencies` | array of kebab-case component names                                                        | Other FormaUI components installed recursively (cycle-checked).                                                                            |
| `frameworks`           | object keyed by framework (`react`, `vue3`, `svelte`, `angular`, `solid`, `preact`, `lit`) | Contains `versionRange`, `dependencies`, `devDependencies`, `peerDependencies`, `files[]`, and optional `directives` (e.g., `use-client`). |

### File entry constraints (`frameworks.<fw>.files[]`)

- `source`: repo-relative normalized POSIX path (no leading `/`, no `..`, no backslashes, no drive letters).
- `destination`: project-relative normalized POSIX target path (same containment rules).
- `sha256`: optional in authored `registry/manifests/`, **required** in `registry/generated/` (`^[a-f0-9]{64}$`).
- `kind`: enum (`component`, `helper`, `spec`, `style`, `type`, `directive`).

## Validation & security enforcement

- Machine-validated via [`scripts/validation/validate_registry.py`](../../scripts/validation/validate_registry.py) (`pnpm validate:registry`), including negative in-memory security fixtures (path traversal, absolute paths, malformed SHA-256, unknown framework, missing license).
- In Milestone 5, add `ajv` Draft 2020-12 full-schema execution plus deterministic generator hash verification.

## Related documents

- [Registry architecture](REGISTRY_ARCHITECTURE.md)
- [Versioning](VERSIONING.md)
- [Security](SECURITY.md)
- [Distribution architecture](../02-architecture/DISTRIBUTION_ARCHITECTURE.md)
