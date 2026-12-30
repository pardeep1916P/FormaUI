# Components

Production component source lives here, separate from showcase demonstrations under `apps/showcase/src/previews/`.

## Initial four components (source implemented, unvalidated)

- [`button/`](button/README.md) — `@formaui/button` (React + Vue 3 + SCSS/CSS mirror)
- [`input/`](input/README.md) — `@formaui/input` (React + Vue 3 + SCSS/CSS mirror)
- [`checkbox/`](checkbox/README.md) — `@formaui/checkbox` (React + Vue 3 + SCSS/CSS mirror)
- [`dialog/`](dialog/README.md) — `@formaui/dialog` (React + Vue 3 + SCSS/CSS mirror, native `<dialog>`)

## Deferred

- [`select/`](select/README.md) — intentionally deferred until the initial four components are built, linted, typechecked, and tested.

Each implemented component separates `spec/`, `common/`, `react/`, `vue3/`, `styles/`, and `tests/`. See [component architecture](../../requirements/02-architecture/COMPONENT_ARCHITECTURE.md).
