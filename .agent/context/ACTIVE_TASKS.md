# Active Tasks

**Updated:** 2026-12-31

| Task                                                                                                                                                                        | Priority | Owner      | Status           | Blocker           |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ---------- | ---------------- | ----------------- |
| Review and approve proposed ADRs (`0001`–`0007`), scope (`@formaui/*` vs. `@forma-ui/*`), and M0 architecture docs                                                          | High     | Maintainer | Open             | Maintainer review |
| Verify `typescript@6.0.3` compatibility and install M2 QA stack (`vitest`, Testing Library, `jsdom`, `@playwright/test`, `@axe-core/playwright`, `vue-tsc`, ESLint plugins) | High     | Unassigned | Open (Next task) | None              |
| Replace relative `../../../core/src` imports in `packages/components/*/common/classes.ts` with `@formaui/core`                                                              | High     | Unassigned | Open (M2)        | None              |
| Complete M1 token parity check, opt-in reset, breakpoint map, and light/dark WCAG contrast audit                                                                            | Medium   | Unassigned | Open (M1)        | None              |
| Confirm live GitHub Pages deployment at `https://pardeep1916p.github.io/FormaUI/` after `93b967e` / next push                                                               | Medium   | Maintainer | Pending check    | None              |
| Run Tier 2 headless primitives spike (`Select` + `Popover`: Zag.js vs. framework-native) and write ADR `0008`                                                               | Medium   | Unassigned | Deferred (M2)    | M2 QA harness     |
| Implement `registry/manifests/`, generator, and `packages/cli`                                                                                                              | Low      | Unassigned | Deferred (M5)    | M2 verified       |
