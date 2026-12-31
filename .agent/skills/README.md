# FormaUI Agent Skills

Skills are focused, reusable operational instructions stored locally in `.agent/skills/`. They explain **how** coding agents perform specific categories of work in FormaUI.

> **Explicit loading required:** Coding agents do not automatically discover `.agent/skills/`. Root [`AGENTS.md`](../../AGENTS.md) and [`.github/copilot-instructions.md`](../../.github/copilot-instructions.md) require agents to select and read the relevant `SKILL.md` files before starting work.

Skills supplement — and never override — approved product requirements in [`requirements/`](../../requirements/README.md), repository rules in [`.agent/instructions/`](../instructions/architecture-rules.md), or verified facts in [`.agent/context/`](../context/README.md).

## Skill catalog (17 project-local skills)

| Skill                                                             | Use when                                                                                     |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| [`project-architecture`](project-architecture/SKILL.md)           | Changing package boundaries, dependency direction, workspace structure, or ADRs              |
| [`component-development`](component-development/SKILL.md)         | Specifying, designing, building, or modifying a FormaUI component                            |
| [`react-development`](react-development/SKILL.md)                 | Writing native React 18/19 components, hooks, types, `'use client'`, or React previews       |
| [`vue-development`](vue-development/SKILL.md)                     | Writing native Vue 3.5+ SFCs, props/emits, reactivity, or Vue previews                       |
| [`svelte-development`](svelte-development/SKILL.md)               | Writing native Svelte 5 rune components and `@sveltejs/package` builds (M3+)                 |
| [`angular-development`](angular-development/SKILL.md)             | Writing standalone Angular components, signals, `ControlValueAccessor`, and APF builds (M3+) |
| [`solid-development`](solid-development/SKILL.md)                 | Writing native SolidJS components with `splitProps` and fine-grained reactivity (M3+)        |
| [`styling-and-theming`](styling-and-theming/SKILL.md)             | Working on design tokens, SCSS modules, CSS distribution, or themes                          |
| [`accessibility`](accessibility/SKILL.md)                         | Reviewing or implementing semantics, ARIA, keyboard, focus, or contrast                      |
| [`testing-and-validation`](testing-and-validation/SKILL.md)       | Designing tests, running checks, or reporting validation evidence                            |
| [`verification-and-recovery`](verification-and-recovery/SKILL.md) | Running milestone verification matrices and executing rollback/recovery procedures           |
| [`npm-packaging`](npm-packaging/SKILL.md)                         | Building thin per-framework npm packages, `exports`, `.d.ts`, and Changesets releases        |
| [`cli-development`](cli-development/SKILL.md)                     | Designing or implementing the future `forma` (`@forma-ui/cli`) source installer              |
| [`registry-management`](registry-management/SKILL.md)             | Designing or managing component manifests, schemas, versioning, and integrity                |
| [`showcase-development`](showcase-development/SKILL.md)           | Working on the Astro site, previews, theme switcher, or GitHub Pages config                  |
| [`context-maintenance`](context-maintenance/SKILL.md)             | Updating `.agent/context/`, change records, ADRs, ownership, or handoffs                     |
| [`repository-governance`](repository-governance/SKILL.md)         | Enforcing repo conventions, documentation rules, licensing, and contribution policy          |

## External skill evaluation note

External/global agent skills (e.g., Vue 2 Options API rules, Vercel/Next.js/Tailwind templates, or domain-specific plugins) were deliberately **not** copied into `.agent/skills/` because they either conflict with FormaUI's multi-framework standalone-CSS architecture (for example Vue 2 vs. Vue 3, Tailwind vs. SCSS) or fall outside repository scope. All 17 repository skills are tailored directly to FormaUI's canonical format.

## Adding or updating a skill

Every skill lives at `.agent/skills/<skill-name>/SKILL.md` and must include: YAML frontmatter (`name`, `description`), purpose, activation triggers, required documentation, architectural rules, development workflow, validation checklist, expected deliverables, common mistakes, and related skills. Do not copy entire product requirement documents into a skill.
