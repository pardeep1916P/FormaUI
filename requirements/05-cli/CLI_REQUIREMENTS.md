# CLI requirements

**Status: proposed**

## Purpose and scope

Specify a future source-first installer; no complete CLI is implemented.

## Functional requirements

Inspect the project, identify a supported framework, resolve compatibility/dependencies, show planned changes, install selected source/styles, and verify the result.

## Non-functional requirements and constraints

Fail safely on ambiguity, unsupported projects, network failures, or conflicts. Never silently overwrite consumer files or execute untrusted registry content.

## Dependencies and acceptance criteria

See [detection](FRAMEWORK_DETECTION.md), [workflow](INSTALLATION_WORKFLOW.md), [dependency resolution](DEPENDENCY_RESOLUTION.md), and [safe updates](SAFE_UPDATES.md). Open: what package manager and offline behavior are in scope?
