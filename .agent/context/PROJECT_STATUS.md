# Project Status

**Updated:** 2026-12-30

## Milestones

| Milestone                                                     | Status                                 | Evidence / Next Action                                                                                                                                  |
| ------------------------------------------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Repository foundation and `.agent/` ecosystem                 | Verified                               | Consolidated under `.agent/`, legacy stubs deleted, `validate_context.py` passes.                                                                       |
| Shared requirements and architecture                          | Proposed                               | Canonical hierarchy complete; maintainer review needed on open questions & ADRs `0001`–`0003`.                                                          |
| Shared core foundation (`packages/core`)                      | Verified (types/lint)                  | Passes `tsc`, ESLint, Prettier, and Astro bundle. Unit tests pending.                                                                                   |
| Styling & theming (`packages/styles`)                         | Verified (compiled)                    | `sass@2.3.0` compiles all 8 SCSS bundles to standalone Zinc light/dark CSS. Visual contrast audit pending.                                              |
| Initial 4 components (Button, Input, Checkbox, Dialog)        | Implemented (build/type/lint verified) | React & Vue 3 native source passes `tsc`, ESLint, Prettier, and Astro SSR build. Automated unit/Playwright tests pending.                               |
| Astro showcase & live demo                                    | Verified (static build)                | All 8 pages build cleanly at `/forma-ui/` with real `@formaui/*` previews and Code/Preview + React/Vue 3 switcher. Live GitHub Pages deploy check next. |
| Automated testing stack (Vitest, Testing Library, Playwright) | Not started                            | Dependencies documented; not yet installed.                                                                                                             |
| Source installation CLI (`packages/cli`)                      | Not started                            | Deferred until components have automated tests and registry schema is approved.                                                                         |
| Versioned registry (`registry/`)                              | Not started                            | Deferred until schema and security review are complete.                                                                                                 |
