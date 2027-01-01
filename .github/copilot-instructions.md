# GitHub Copilot instructions

Follow the repository-wide [AGENTS.md](../AGENTS.md). All agent configuration lives in [`.agent/`](../.agent/README.md). Before work, verify actual files and Git state, then read `CURRENT_STATE.md`, `ACTIVE_TASKS.md`, `NEXT_STEPS.md`, and `KNOWN_ISSUES.md` in [`.agent/context/`](../.agent/context/README.md).

Select and read the relevant skill in [`.agent/skills/README.md`](../.agent/skills/README.md); skills are not automatically loaded. Treat `requirements/` as the specification and `.agent/context/` as a record that must be checked against source. Canonical component source is `registry/<name>/`; showcase previews import it and never duplicate it.

Update relevant context and add a dated change record with the work. Run applicable existing checks and state what was actually verified. Do not implement beyond the requested scope or claim planned features as complete.
