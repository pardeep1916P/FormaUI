# Repository restructuring, agent ecosystem, and initial four components

## Changed files

- **Agent ecosystem (`.agent/`):** Created `.agent/README.md`, `.agent/instructions/{project-overview,architecture-rules,coding-standards,documentation-rules,security-rules,contribution-rules}.md`, `.agent/skills/README.md` + 12 `SKILL.md` files (including new `repository-governance`), `.agent/workflows/README.md` + 6 workflow playbooks, and `.agent/context/` (7 core state files, `README.md`, `decisions/INDEX.md`, ADRs `0001`–`0003`, `changes/README.md`, migrated `2026-12-30-repository-foundation.md`, this record, `handoffs/README.md`, `handoffs/2026-12-30-post-restructure-handoff.md`, `agents/README.md`).
- **Requirements (`requirements/`):** Updated `README.md` and requirement docs to reflect `.agent/` paths, 5-state lifecycle labels, and canonical filenames; created `02-architecture/REPOSITORY_ARCHITECTURE.md`, `03-components/specifications/{button,input,checkbox,dialog}.md`, and `07-showcase/GITHUB_PAGES.md`.
- **Core & styles (`packages/core/`, `packages/styles/`):** Added `package.json`, `tsconfig.json`, `src/` framework-independent foundation (tokens, themes, constants, `cx`, ID/ARIA helpers, SSR-safe focus helpers), SCSS modules (`abstracts/`, `base/`, `themes/`, `index.scss`), and temporary hand-authored CSS mirrors under `packages/styles/css/`.
- **Components (`packages/components/{button,input,checkbox,dialog}/`):** Added `package.json`, `README.md`, `spec/contract.ts`, `common/classes.ts`, `react/`, `vue3/`, `styles/` (SCSS + temporary CSS mirror), and `tests/README.md` for all four initial components, plus `packages/components/tsconfig.json`.
- **Showcase (`apps/showcase/`):** Added `src/env.d.ts`, `src/layouts/BaseLayout.astro`, `src/styles/showcase.css`, `src/data/components.ts`, `src/previews/{button,input,checkbox,dialog}/{react,vue3}/`, `src/pages/components/index.astro`, `src/pages/components/[slug].astro`, `src/pages/tokens.astro`, `src/pages/architecture.astro`, and updated `src/pages/index.astro`, `src/styles/global.css`, `tsconfig.json`, and `README.md`.
- **Root, `.github/`, scripts, and legacy stubs:** Updated `AGENTS.md`, `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `.github/copilot-instructions.md`, `.github/PULL_REQUEST_TEMPLATE.md`, `.github/workflows/deploy-showcase.yml`, `scripts/context/validate_context.py`, package READMEs, and turned legacy `context/`, `skills/`, `.agents/`, and renamed requirement files into redirect stubs pending manual removal.

## Requirements affected

- `00-project-overview/` (`VISION.md`, `GOALS.md`, `SCOPE.md`, `GLOSSARY.md`)
- `02-architecture/` (`SYSTEM_ARCHITECTURE.md`, `REPOSITORY_ARCHITECTURE.md`, `COMPONENT_ARCHITECTURE.md`, `SHARED_FOUNDATION.md`, `ARCHITECTURE_DECISIONS.md`)
- `03-components/` (`COMPONENT_STANDARDS.md`, `COMPONENT_CONTRACTS.md`, `ACCESSIBILITY.md`, `specifications/{button,input,checkbox,dialog}.md`)
- `04-styling/` (`DESIGN_TOKENS.md`, `SCSS_ARCHITECTURE.md`, `CSS_DISTRIBUTION.md`, `THEMING.md`, `CUSTOMIZATION.md`)
- `07-showcase/` (`WEBSITE_REQUIREMENTS.md`, `COMPONENT_PREVIEWS.md`, `INTERACTIVE_EXAMPLES.md`, `GITHUB_PAGES.md`)
- `08-compatibility/` (`FRAMEWORK_SUPPORT.md`, `SSR_AND_HYDRATION.md`, `BROWSER_SUPPORT.md`)
- `09-quality/` (`TESTING_STRATEGY.md`, `ACCEPTANCE_CRITERIA.md`)
- `10-governance/` (`CONTRIBUTION_RULES.md`, `CODING_STANDARDS.md`)

## Work completed

Consolidated the agent ecosystem into `.agent/`, expanded all 12 skills and 6 workflows, created persistent context and ADRs `0001`–`0003`, organized `requirements/` to match canonical filenames, implemented framework-independent `packages/core` and `packages/styles` SCSS + temporary CSS mirrors, authored native React and Vue 3 implementations of Button, Input, Checkbox, and Dialog (original shadcn/ui-inspired, zero external runtime dependencies), built production-backed Astro showcase pages and previews, and updated `scripts/context/validate_context.py` and root docs.

## Validation performed

- **None executed.** Command execution, package installation, Git commands, builds, lint, typecheck, and tests were strictly prohibited in the office-system session environment.
- Manual static review only: inspected imports for framework isolation, `import type` usage under `verbatimModuleSyntax`, `.fu-*` CSS scoping, `/forma-ui/` base-path handling, and required headings in change records.

## Remaining work

- Manually delete legacy redirect-stub directories/files (`context/`, `skills/`, `.agents/`, old renamed requirement files).
- Run `pnpm install`, `pnpm lint`, `pnpm typecheck`, `pnpm validate:context`, and `pnpm build`; fix any reported issues.
- Install `sass` and compile authoritative SCSS into CSS artifacts, removing temporary hand-authored CSS mirrors.
- Install `vue-tsc`, testing stack (`vitest`, Testing Library, `jsdom`, `@playwright/test`), and ESLint framework plugins; write and run real tests.
- Review and approve proposed ADRs (`0001`–`0003`) and requirements.
- Verify GitHub Pages deployment via GitHub Actions.
