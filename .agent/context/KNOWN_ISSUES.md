# Known Issues, Technical Debt, and Unverified Assumptions

**Updated:** 2026-12-31

## Testing & tooling gaps

1. **Automated runtime tests not installed yet.** `vitest`, `@testing-library/react`, `@testing-library/vue`, `jsdom`, `@playwright/test`, and `@axe-core/playwright` are not installed; component behavior, keyboard navigation, hydration, and Dialog `showModal()`/Escape/backdrop focus-return flows require automated + manual browser/AT verification.
2. **No `vue-tsc` or ESLint `.vue`/`.astro`/a11y plugins.** Vue SFCs build via Vite/Astro SSR, but strict `vue-tsc` checking and framework/a11y ESLint rules are pending M2.
3. **`typescript@6.0.3` downstream compatibility risk.** Root uses `typescript@6.0.3`. Verify compatibility before pinning `vue-tsc`, `tsdown`, `vite-plugin-dts`, `@sveltejs/package`, and especially `@angular/compiler-cli`.
4. **Windows `python3` alias vs. Linux CI.** Root `package.json` uses `python3` for `validate:context` and `validate:registry`, matching Linux CI; on Windows local runs, invoke `python scripts/...` directly.

## Architecture & component debt

5. **Relative core imports in component helpers.** `packages/components/*/common/classes.ts` currently imports `../../../core/src` relatively instead of `@formaui/core`. Must be migrated before building thin npm shells or CLI source rewriting (M2).
6. **Stale component README mirror notes.** `packages/components/button/README.md` (and potentially sibling READMEs) still mention `styles/*.css` as "temporary hand-authored mirror pending `sass` installation" — update when touching component docs in M2.
7. **Vue 3.5+ `useId()` requirement.** `Input`, `Checkbox`, and `Dialog` in `vue3/` use `useId()` from Vue 3.5 (`vue@3.5.48`). Older Vue 3.0–3.4 consumers must pass explicit `id` props.
8. **Dialog `asChild` and nested dialogs deferred.** `DialogTrigger` and `DialogClose` render native `<button type="button">`; body scroll lock is single-dialog.
9. **jsdom `<dialog>` caveat.** Future Vitest/jsdom tests cannot fully validate `HTMLDialogElement.showModal()`; pair with Playwright real-browser tests.
10. **No `'use client'` banner yet on interactive React files.** Add explicit `'use client'` directive preservation before Next.js App Router RSC compatibility testing (M2/M4).

## Distribution, governance & deployment open items

11. **Public npm scope unresolved.** Workspace uses `@formaui/*` while CLI concept references `@forma-ui/cli`. Finalize one scope before M6 publish.
12. **Changesets versioning mode unresolved.** Decide linked/coordinated vs. independent package versions before M6.
13. **CLI (`@forma-ui/cli`), registry manifests (`registry/manifests/`), and `registry/generated/` not implemented.** Draft 2020-12 schemas and validator exist; generator & CLI wait for M5.
14. **ADRs `0001`–`0007` and requirements remain `proposed`.** Maintainer approval required before v1 stability claims.
15. **Live GitHub Pages check after `93b967e` pending.** Earlier live probe returned HTTP 200 on `/FormaUI/` and compiled CSS; re-verify after latest commits deploy.
16. **SHA-256 Git repository CI constraint.** Never revert `.github/workflows/*.yml` to `actions/checkout@v4` until upstream supports SHA-256 commit ref fetching.
