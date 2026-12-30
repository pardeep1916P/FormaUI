# Known Issues, Technical Debt, and Unverified Assumptions

**Updated:** 2026-12-30

## Testing & tooling gaps

1. **Automated runtime tests not installed yet.** `vitest`, `@testing-library/react`, `@testing-library/vue`, `jsdom`, and `@playwright/test` are not installed; component behavior, keyboard navigation, and Dialog `showModal()`/Escape/backdrop focus-return flows still require automated + manual browser tests.
2. **No `vue-tsc` or ESLint `.vue`/`.astro` plugins.** Vue SFCs build cleanly through Vite/Astro SSR, but strict `vue-tsc` typechecking and Vue/React/a11y ESLint rules are not yet configured.

## Component limitations

3. **Vue 3.5+ `useId()` requirement.** `Input`, `Checkbox`, and `Dialog` in `vue3/` use `useId()` from Vue 3.5 (matching `vue@3.5.48`). Older Vue 3.0–3.4 consumers must supply explicit `id` props or wait for a fallback strategy.
4. **Dialog `asChild` and nested dialogs deferred.** `DialogTrigger` and `DialogClose` render native `<button type="button">`; body scroll lock is single-dialog.
5. **jsdom `<dialog>` caveat.** Future Vitest/jsdom unit tests cannot fully validate `HTMLDialogElement.showModal()`; pair with Playwright real-browser tests.

## Deployment & product open items

6. **Live GitHub Pages verification pending.** Confirm repository Pages source is set to **GitHub Actions** and inspect `https://pardeep1916p.github.io/forma-ui/` after push.
7. **CLI (`@forma-ui/cli`) and registry (`registry/generated/`) not implemented.** Showcase CLI snippet is explicitly labeled as a planned concept.
8. **Requirements and ADRs (`0001`–`0003`) remain `proposed`.** Maintainer approval needed before v1 API stability claims.
