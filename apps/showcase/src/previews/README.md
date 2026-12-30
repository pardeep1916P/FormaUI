# Showcase Previews

Preview demonstrations live here for the four initial components (`button`, `input`, `checkbox`, `dialog`), each separated into `react/` and `vue3/`:

```text
src/previews/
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

Every preview imports the actual production component from `packages/components/<name>/{react,vue3}/` — never duplicate component implementations here.
