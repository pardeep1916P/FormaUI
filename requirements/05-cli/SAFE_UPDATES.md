# Safe updates

**Status: proposed**

## Purpose and scope

Protect user-owned files during source installation and updates.

## Functional requirements

Detect unchanged, modified, missing, and conflicting files; present differences and require deliberate user choice before replacing customized content.

## Non-functional requirements and constraints

Never silently destroy user edits. Treat registry paths and content as untrusted; validate destinations and integrity before writing.

## Dependencies and acceptance criteria

See [registry security](../06-registry/SECURITY.md), [installation workflow](INSTALLATION_WORKFLOW.md), and [customization](../04-styling/CUSTOMIZATION.md). Acceptance: update outcomes are explicit, bounded to the project, and recoverable. Open: which merge/reject options should be supported?
