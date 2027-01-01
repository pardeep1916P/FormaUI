# Consolidate agent configuration and correct project context

## Changed files

- `AGENTS.md`, `.github/copilot-instructions.md`, `.agents/README.md`, `.agent/README.md`
- `context/` moved to `.agent/context/`, `skills/` moved to `.agent/skills/`
- `.agent/architecture/`, `.agent/implementation/`, and `.agent/decisions/` folded into `.agent/context/`
- `.agent/instructions/` and `.agent/workflows/` added
- `scripts/context/validate_context.py`
- Path references in `README.md`, `CONTRIBUTING.md`, and three files under `requirements/`

## Requirements affected

- None. Only paths changed in `requirements/`.

## Work completed

- Gathered all agent guidance in one location and pointed the context validator at it (decision `0002`).
- Rewrote state, status, architecture, tasks, next steps, and known issues from source and command output. The previous files said no components existed.
- Added instructions for structure, components, SCSS and BEM, tokens, motion, accessibility, and documentation, and workflows for component changes, validation, and context updates.
- Added `name` and `description` frontmatter to the 11 project skills and corrected statements that no longer matched the source.

## Validation performed

Run on Windows in a separate LF clone with Node 26.15.1 and pnpm 12.31.0:

- Passed: `build:styles`, `build:packages`, ESLint, `validate:registry`, `validate:context`, core and showcase type checks, and 9 of 9 tests.
- Failed before and after this change: Prettier (9 `.vue` files) and `build:showcase` (missing `three`). See `KNOWN_ISSUES.md`.
- `build:registry` produced no diff.

## Remaining work

- Install the six requested external skills once the maintainer names them.
- Fix the defects listed in `KNOWN_ISSUES.md`.
