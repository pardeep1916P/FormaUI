---
name: cli-development
description: Work on the formaui source installer in packages/cli. Use when changing list, init, add, or diff, project detection, dependency resolution, or overwrite safety.
---

# CLI development skill

## Purpose

Guide work on the source installer in `packages/cli`. It supports React and Vue and reads `registry/generated/index.json`.

## When to use

Use for commands, framework detection, dependency resolution, installation, updates, or verification.

## Required context

Read `requirements/05-cli/`, registry security requirements, and package boundaries.

## Architecture rules

Separate detection, compatibility, registry, resolution, installer, updater, and verification responsibilities. Treat project files and remote inputs as untrusted.

## Development workflow

Specify inputs and side effects; make inspection/dry-run behavior clear; validate all paths and manifests; show changes before writes; test conflicts and failures.

## Validation checklist

Check React/Vue detection, unsupported and ambiguous projects, path containment, integrity, user modifications, and recoverable errors.

## Expected deliverables

Small tested CLI behavior, user-facing documentation, and no silent destructive changes.

## Common mistakes

Do not execute downloaded code, overwrite edits without consent, or infer framework from weak evidence.
