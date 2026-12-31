# Architecture Snapshot

**Updated:** 2026-12-31

## Workspace packages (`pnpm-workspace.yaml`)

- `apps/showcase` — `@formaui/showcase` (Astro `7.5.5`, React `19.3.1`, Vue `3.5.48`), targeting `https://pardeep1916p.github.io/FormaUI/` (`base: '/FormaUI/'`), deduping `react`, `react-dom`, `vue`, linked to `@formaui/*` via `workspace:*`.
- `packages/core` — `@formaui/core` (zero runtime deps, passes `tsc`).
- `packages/styles` — `@formaui/styles` (`sass@2.3.0` compiles core + 4 component `.scss` sources to standalone `.css`).
- `packages/components/{button,input,checkbox,dialog}` — canonical component source (`spec/`, `common/`, `react/`, `vue3/`, `styles/`, `tests/`), optional `peerDependencies` (`react >=18`, `vue >=3.5`), `@types/react` devDependency. _(Note: `common/classes.ts` currently imports `../../../core/src` relatively; scheduled to migrate to `@formaui/core` in M2.)_
- `packages/components/select`, `packages/cli`, `examples/`, `tests/`, `apps/playground` — reserved boundaries (not implemented).
- Planned thin npm shells (`packages/react`, `packages/vue`, later `svelte`, `angular`, `solid`, `preact`, `lit`) — **not created yet**; will re-export canonical source with zero duplication (ADR `0005`).

## Registry, validation & `.agent/` ecosystem

- `registry/schemas/{component,registry-index}.schema.json` — Draft 2020-12 JSON Schemas (implemented M0).
- `scripts/context/validate_context.py` — validates `.agent/context/` + change records.
- `scripts/validation/validate_registry.py` — validates schemas, manifests, and 8 in-memory security self-checks.
- `.agent/` — `instructions/`, 17 `skills/`, 6 `workflows/`, `verification/` (3 runbooks), `context/` (ADRs `0001`–`0007`), plus zero-duplication `requirements/README.md` and `decisions/README.md` pointer indexes (ADR `0004`).

## Styling & showcase design

- Monochrome Zinc palette modeled after shadcn/ui `new-york-v4` (`:root, [data-fu-theme='light']` and `[data-fu-theme='dark']`), compiled with Dart Sass into scoped `.fu-*` CSS with zero Tailwind or Sass required by consumers.
- Showcase features brand SVG logo + favicon, responsive drawer nav, search dialog (`Ctrl+K`/`Cmd+K`), 3-column `DocsLayout` with right sticky TOC scroll-spy, `PageActions` split menu (Copy Page / Markdown / Coding Agent / ChatGPT / Claude / Perplexity / GitHub), Shiki dual-theme `CodeBlock`, `HomeWorkbench` bento grid, and 15 live React/Vue 3 examples.
- GitHub Actions uses SHA-256-safe native `git clone --no-checkout` (`pardeep1916P/FormaUI` is a SHA-256 Git repository).
