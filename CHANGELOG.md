# Changelog

All notable changes to FormaUI will be recorded here. The project has not made a product release.

## Unreleased

- Restructured the agent ecosystem under `.agent/` (`instructions/`, 12 local `skills/`, 6 `workflows/`, `context/` with ADRs `0001`–`0003`, change records, and handoff note).
- Reorganized product requirements with canonical paths (`REPOSITORY_ARCHITECTURE.md`, `specifications/{button,input,checkbox,dialog}.md`, `GITHUB_PAGES.md`) and 5-state status labels.
- Implemented framework-independent `packages/core/` foundation and `packages/styles/` SCSS modules (plus temporary hand-authored CSS mirrors pending `sass` installation).
- Implemented initial four shadcn/ui-inspired components (**Button**, **Input**, **Checkbox**, **Dialog**) natively in React and Vue 3 with zero external runtime dependencies (unvalidated pending install/build/tests).
- Expanded Astro showcase (`apps/showcase/`) with layout, theme switcher, gallery, detail routes, tokens page, architecture page, and production-backed React + Vue 3 previews.
- Updated `scripts/context/validate_context.py` and `.github/workflows/deploy-showcase.yml`.
- Established the initial repository scaffold, project requirements, agent guidance, context workflow, and static showcase foundation.
