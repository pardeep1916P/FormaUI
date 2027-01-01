# 0002: Consolidate agent configuration in `.agent/`

**Status:** accepted (maintainer request, 2027-01-02)

**Context:** Guidance was split across `.agent/`, `.agents/`, `skills/`, and `context/`. The copies disagreed: one said no components existed while another tracked 14.

**Decision:** Keep everything in `.agent/`, under `instructions/`, `skills/`, `workflows/`, and `context/`. `AGENTS.md` and `.github/copilot-instructions.md` are entry points only. `scripts/context/validate_context.py` checks `.agent/context/`.

**Consequences:** `main` uses the same top-level layout with different content, so merging the branches will conflict in `.agent/` and needs a manual resolution. Change records written before this date refer to the old `context/` and `skills/` paths.
