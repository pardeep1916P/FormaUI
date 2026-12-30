# Workflow: New Component

## Relevant skills

Load: `component-development`, `react-development`, `vue-development`, `styling-and-theming`, `accessibility`, `testing-and-validation`, `showcase-development`, `context-maintenance`.

## Steps

1. **Check scope and state:** Confirm the component is approved in scope via `requirements/00-project-overview/SCOPE.md` and `.agent/context/ACTIVE_TASKS.md`. Do not expand the component list prematurely.
2. **Author or verify specification:** Create/review `requirements/03-components/specifications/<name>.md` covering purpose, API, variants, sizes, states, keyboard/ARIA behavior, SSR considerations, and open questions.
3. **Scaffold component directory:**
   ```text
   packages/components/<name>/
     package.json
     README.md
     spec/contract.ts
     common/classes.ts
     react/<Name>.tsx, index.ts
     vue3/<Name>.vue, index.ts
     styles/<name>.scss, <name>.css
     tests/README.md (and real tests once runner is installed)
   ```
4. **Implement framework-independent contract & helpers:** Define variant/size unions, defaults, props documentation types, and class/ARIA helpers in `spec/` and `common/` with zero React/Vue imports.
5. **Implement styles:** Author SCSS under `styles/<name>.scss` using `packages/styles` tokens/mixins and `.fu-*` naming. Update compiled/mirror CSS as required.
6. **Implement React and Vue 3 natively:** Keep contracts aligned, preserve native HTML semantics, implement controlled/uncontrolled and SSR-safe behavior, and document unavoidable framework differences.
7. **Record provenance:** Document whether implementation is original or adapted from an upstream project (license, attribution, modifications).
8. **Create showcase previews:** Add `apps/showcase/src/previews/<name>/{react,vue3}/` importing production components and wire up gallery/detail metadata.
9. **Add tests and validate:** Run lint, typecheck, context validation, build, and component/a11y/browser tests (or document pending validation if execution is unavailable).
10. **Update context:** Update `COMPONENT_STATUS.md`, `CURRENT_STATE.md`, `ACTIVE_TASKS.md`, `NEXT_STEPS.md`, `KNOWN_ISSUES.md`, and add a dated record in `.agent/context/changes/`.
