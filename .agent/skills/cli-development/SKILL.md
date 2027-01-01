# CLI development skill

## Purpose

Guide future safe source installation tooling.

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
