# Add or change a component

1. Read the specification in `requirements/03-components/component-specifications/` if one exists, and [`coding-standards.md`](../instructions/coding-standards.md).
2. Edit the authored files under `registry/<name>/`: `metadata.json`, the SCSS, and each framework's TypeScript source. Update the hand-written Svelte and SolidJS `js/` copies too.
3. Put new tokens in `packages/tokens/tokens.css` (light and dark) and `tokens.json`. Put shared keyframes in `packages/styles/src/scss/index.scss`.
4. Regenerate, in this order, because the index hashes the compiled files:

   ```sh
   pnpm build:styles
   pnpm build:registry
   pnpm build:packages
   ```

5. For a new component, also:
   - add its slug and usage snippets to `apps/showcase/src/data/registry.ts`;
   - add it to `ComponentPreview.tsx` and `ComponentPreviewVue.vue`;
   - if it imports another registry component, extend the import rewrites in `packages/cli/src/index.mjs` (`rewriteCoreImport`) and `scripts/build/build-packages.mjs`. Both currently handle only `button`.
6. Exercise it in the showcase in both themes, by keyboard, and with reduced motion.
7. Follow [`validation.md`](validation.md), then [`context-update.md`](context-update.md), including the row in [`COMPONENT_STATUS.md`](../context/COMPONENT_STATUS.md).
