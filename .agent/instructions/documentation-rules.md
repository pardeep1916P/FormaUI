# Documentation Rules

## Single source of truth

Each artifact has exactly one home:

| Information                             | Authoritative location                                    |
| --------------------------------------- | --------------------------------------------------------- |
| Product requirements and specifications | `requirements/`                                           |
| Agent rules, skills, workflows, context | `.agent/`                                                 |
| Live component/token/API demos          | `apps/showcase/`                                          |
| Source code                             | `packages/`                                               |
| Change history                          | Git (plus concise summaries in `.agent/context/changes/`) |

Link between documents instead of copying large sections.

## Requirement status labels

Every requirement document must carry one accurate status label:

- **Proposed** — drafted and awaiting maintainer review/approval.
- **Approved** — accepted as target behavior, not yet implemented.
- **Implemented** — source code exists in the repository; runtime verification may still be pending.
- **Verified** — implemented **and** backed by executed test/build/review evidence.
- **Deprecated** — superseded or scheduled for removal, linking to its replacement.

Never promote a status to **Implemented** or **Verified** without inspecting actual source or actual verification output.

## Component documentation requirements

Whenever a component is created or updated, document:

- Purpose and public API (props, emits/callbacks, slots/children, defaults)
- Variants, sizes, and states
- React vs. Vue 3 API differences
- Styling classes and CSS custom properties
- Keyboard interaction and accessibility behavior
- Required/optional dependencies
- Source provenance and licensing (especially for shadcn-inspired or adapted work)
- Known limitations and unverified status

## Writing style

- Keep Markdown concise, scannable, and concrete.
- Use relative links within the repository so docs remain valid across forks and GitHub branches.
- Match Prettier Markdown conventions (no unnecessary trailing spaces, blank lines around headings/tables/code fences).
- Do not fabricate metrics, test results, URLs, or commit SHAs.
- Do not store conversation transcripts inside repository docs.
