# Component Previews

**Status: implemented** (8 preview files authored under `apps/showcase/src/previews/`; not yet built or verified)

## Organization

```text
apps/showcase/src/previews/
  button/
    react/ButtonPreview.tsx
    vue3/ButtonPreview.vue
  input/
    react/InputPreview.tsx
    vue3/InputPreview.vue
  checkbox/
    react/CheckboxPreview.tsx
    vue3/CheckboxPreview.vue
  dialog/
    react/DialogPreview.tsx
    vue3/DialogPreview.vue
```

## Rules

- Every preview imports the real production component from `packages/components/<name>/{react,vue3}/`.
- Preview-only state, headings, and layout helpers belong inside `apps/showcase/src/previews/`, never inside `packages/components/`.
- Currently uses relative imports so previews do not depend on uninstalled workspace symlinks; transition to `@formaui/*` package specifiers after `pnpm install` links workspace packages.

## Related documents

- [Interactive examples](INTERACTIVE_EXAMPLES.md)
- [Component architecture](../02-architecture/COMPONENT_ARCHITECTURE.md)
