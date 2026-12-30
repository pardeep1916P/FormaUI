# Workflow: Documentation Update

## Relevant skills

Load: `repository-governance`, `context-maintenance`.

## Steps

1. **Locate authoritative doc:** Verify whether the change belongs in `requirements/`, `.agent/instructions/`, `.agent/skills/`, `.agent/workflows/`, `.agent/context/`, or root/package READMEs. Do not duplicate content across locations.
2. **Verify against source:** Inspect actual files so status labels (`proposed`, `approved`, `implemented`, `verified`, `deprecated`) and file paths match reality.
3. **Edit cleanly:** Preserve Markdown structure, relative links, concise tone, and Prettier formatting.
4. **Check cross-references:** Ensure renamed or moved files have no broken internal links left behind.
5. **Update context:** Even documentation-only changes affecting repository guidance or status require a record in `.agent/context/changes/`.
6. **Validate:** Run `pnpm validate:context` and `pnpm lint` (or document as pending if execution is restricted).
