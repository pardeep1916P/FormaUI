# Workflow: Component Release (Future)

> **Status:** Process playbook for future releases. Automated publishing and registry generation are not yet implemented.

## Relevant skills

Load: `registry-management`, `testing-and-validation`, `repository-governance`, `showcase-development`, `context-maintenance`.

## Steps

1. **Verify readiness:** Confirm component specification is `approved`, React and Vue 3 implementations pass unit/contract/a11y/visual/SSR checks, and CSS is compiled cleanly from SCSS.
2. **Review licensing and provenance:** Verify Apache-2.0 compatibility and upstream attributions.
3. **Check version and compatibility:** Align component version, dependency ranges, and breaking-change notes with `requirements/10-governance/VERSIONING_POLICY.md`.
4. **Generate and validate registry artifacts:** Produce schema-validated manifests and integrity hashes under `registry/generated/` via reproducible tooling (never hand-edit generated output).
5. **Update showcase and changelog:** Ensure live previews match released source, update `CHANGELOG.md`, and keep GitHub Pages deployment independent of npm publishing.
6. **Verify and record:** Record exact release checks, artifacts, and post-release state under `.agent/context/`.
