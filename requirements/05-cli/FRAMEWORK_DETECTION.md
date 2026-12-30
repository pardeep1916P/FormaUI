# Framework detection

**Status: proposed**

## Purpose and scope

Define how a future CLI identifies an installation target.

## Functional requirements

Use manifest and configuration evidence to detect React or Vue 3, supported versions, package manager, and build context. Explain conflicting or missing evidence and allow an explicit user choice.

## Non-functional requirements and constraints

Detection must be read-only and deterministic. Do not infer framework solely from a directory or install dependencies during detection.

## Dependencies and acceptance criteria

See [CLI requirements](CLI_REQUIREMENTS.md) and [build tool support](../08-compatibility/BUILD_TOOL_SUPPORT.md). Acceptance: ambiguous and unsupported projects produce actionable, non-destructive results. Open: which config files count as authoritative evidence?
