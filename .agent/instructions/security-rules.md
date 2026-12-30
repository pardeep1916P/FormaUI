# Security Rules

## Workspace and environment safety

- Never read, print, commit, or reference secrets, tokens, SSH keys, credentials, or `.env` files (except safe `.env.example` templates).
- Never modify global system configuration, user-level agent settings, or files outside this repository.
- Respect task-specific execution restrictions; if command execution is disallowed, do not attempt alternate execution paths (shells, scripts, subagents, or workflows).

## Supply-chain and dependency safety

- Do not install unapproved packages or run unknown install scripts.
- Pin exact versions in manifests when workspace policy uses `save-exact=true` (`.npmrc`).
- Preserve upstream license and attribution notices when adapting open-source code; record provenance clearly.

## Future CLI and registry security boundaries

When working on `packages/cli/` or `registry/` (requirements or future implementation):

- Treat all remote manifests, registry payloads, and target-project files as **untrusted input**.
- Reject path traversal (`..`), absolute paths, symlink escapes, and destinations outside the target project root.
- Verify cryptographic integrity hashes before writing files to consumer projects.
- Never automatically execute downloaded code or package lifecycle scripts.
- Never silently overwrite user-modified files; require explicit preview/diff and user confirmation.

## Showcase and web security

- Never execute arbitrary user-supplied code inside showcase previews.
- Avoid `dangerouslySetInnerHTML` / `v-html` / Astro `set:html` with dynamic or untrusted data.
- Keep GitHub Actions workflows least-privilege (`permissions: contents: read` by default; elevate only on the specific deploy job for GitHub Pages).
- Do not hardcode sensitive tokens in client-side scripts or static pages.

## Context and agent records

- Do not store private keys, personal data, emails, internal hostnames, or sensitive environment details in `.agent/context/agents/`, `handoffs/`, or `changes/`.
