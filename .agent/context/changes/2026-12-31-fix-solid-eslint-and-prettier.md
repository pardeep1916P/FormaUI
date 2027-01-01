# Fix SolidJS ESLint errors and registry Prettier diffs

## Changed files

- `registry/dialog/solid/ts/dialog.tsx`
- `registry/dropdown-menu/solid/ts/dropdown-menu.tsx`
- `registry/button/angular/ts/button.component.ts`
- `registry/button/solid/ts/button.tsx`
- `registry/tabs/angular/ts/tabs.component.ts`
- `context/changes/2026-12-31-fix-solid-eslint-and-prettier.md`

## Requirements affected

- Branch CI lint and formatting gate (`.github/workflows/ci-multiframework.yml`).

## Work completed

- Replaced bare `ref={dialogEl}` and `ref={rootEl}` bindings in the SolidJS `dialog` and
  `dropdown-menu` adapters with callback refs (`ref={(el) => { ... = el; }}`) to satisfy ESLint
  `no-unassigned-vars`.
- Formatted the 3 newly added registry files flagged by `prettier --check .` from commit
  `86c358e`.

## Validation performed

- `pnpm exec eslint .` — exit 0 (0 errors, 0 warnings across the entire repository).
- `pnpm exec prettier --write` on the 5 modified registry files — exit 0.

## Remaining work

- Verify Linux CI passes on `feat/shadcn-multiframework-architecture`, including any existing
  pre-LF-normalization warnings if present.
