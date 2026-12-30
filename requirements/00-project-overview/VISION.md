# Vision

**Status: proposed**

## Purpose and scope

FormaUI aims to provide customizable, reusable UI components with native implementations across frontend frameworks. The initial targets are React and Vue 3. This vision covers product direction, not a promise of current availability.

## Functional requirements

- Share design tokens, specifications, and genuinely framework-independent utilities.
- Provide native framework components, SCSS-authored styling distributed as CSS, themes, and a source-first installation experience.
- Offer a public showcase and versioned component registry as those features mature.

## Non-functional requirements and constraints

Prioritize accessibility, maintainability, compatibility, secure installation, and a consistent developer experience. Do not couple rendering to a single framework or implement future framework targets prematurely.

## Dependencies

See [goals](GOALS.md), [scope](SCOPE.md), and [system architecture](../02-architecture/SYSTEM_ARCHITECTURE.md).

## Acceptance criteria and open questions

The approved product direction must preserve native framework behavior and clear boundaries between shared foundations and implementations. Open: which capabilities qualify as the first stable release?
