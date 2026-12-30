# Workflow: Modify Component

## Relevant skills

Load: `component-development`, `styling-and-theming`, `accessibility`, plus `react-development` and/or `vue-development`, `testing-and-validation`, `context-maintenance`.

## Steps

1. **Inspect current state:** Read `packages/components/<name>/README.md`, `spec/contract.ts`, `common/`, `react/`, `vue3/`, `styles/`, and `requirements/03-components/specifications/<name>.md`.
2. **Assess contract impact:** Identify whether the change affects both frameworks, breaks public API, alters accessibility semantics, or requires new CSS tokens/classes. Record breaking changes or ADR needs before coding.
3. **Update specification first if behavior changes:** Keep `requirements/03-components/specifications/<name>.md` aligned with intended behavior.
4. **Apply minimal targeted edits:** Update `spec/`, `common/`, `styles/`, `react/`, and `vue3/` consistently. Do not refactor unrelated components.
5. **Update showcase previews:** Adjust `apps/showcase/src/previews/<name>/` only if demos need to reflect the changed API or state.
6. **Update documentation and tests:** Update component README (including framework differences and limitations) and exercise the modified behavior in tests (or record pending tests).
7. **Validate:** Run applicable checks (`pnpm lint`, `pnpm typecheck`, `pnpm validate:context`, `pnpm build`, focused tests). Report exact outcomes.
8. **Update context:** Update `COMPONENT_STATUS.md`, `KNOWN_ISSUES.md` (if resolved/introduced), and add a change record in `.agent/context/changes/`.
