# Add interactive 3D FormaUI logo to hero page

## Changed files

- `apps/showcase/package.json`
- `pnpm-lock.yaml`
- `apps/showcase/src/lib/logo3d/types.ts`
- `apps/showcase/src/lib/logo3d/assets.ts`
- `apps/showcase/src/lib/logo3d/interaction.ts`
- `apps/showcase/src/lib/logo3d/scene.ts`
- `apps/showcase/src/lib/logo3d/index.ts`
- `apps/showcase/src/components/Logo3D.tsx`
- `apps/showcase/src/components/Logo3D.vue`
- `apps/showcase/src/pages/index.astro`
- `apps/showcase/src/styles/docs.css`
- `context/CURRENT_STATE.md`
- `context/changes/2026-12-31-add-3d-hero-logo.md`

## Requirements affected

- Hero page visual polish and interactive 3D emblem brief (framework-independent Three.js core,
  lazy loading, reduced-motion support, WebGL fallback, clean disposal, responsive layout).

## Work completed

- Added `three` (`0.188.0`) and `@types/three` (`0.188.0`) to `@formaui/showcase` only (no React
  Three Fiber core dependency).
- Built a framework-independent Three.js module under `apps/showcase/src/lib/logo3d/` split into
  types, asset/geometry (`assets.ts` extruding the exact `logo-mark-*.svg` contours with bevels,
  rear architectural inlay, brushed micro-grain roughness canvas map, and an optional dynamic
  `GLTFLoader` hook), interaction (`interaction.ts` with hover, pointer tilt, drag-to-orbit with
  inertia, gentle auto-return, click micro-pulse, double-click reset, and passive scroll parallax),
  and scene lifecycle (`scene.ts` with procedural PMREM studio lighting, dynamic contact shadow,
  `maxDpr <= 2`, `visibilitychange`, `IntersectionObserver`, `ResizeObserver`, `MutationObserver`
  light/dark theme sync, `prefers-reduced-motion`, `webglcontextlost`, and full GPU/DOM disposal).
- Added thin React (`Logo3D.tsx`) and Vue 3 (`Logo3D.vue`) wrapper components with
  `IntersectionObserver` lazy dynamic import and seamless light/dark SVG fallbacks.
- Updated `apps/showcase/src/pages/index.astro` and `apps/showcase/src/styles/docs.css` to use a
  responsive two-column editorial hero on desktop and compact centered stage on mobile.

## Validation performed

- `pnpm --filter @formaui/showcase add three` & `add -D @types/three` — exit 0.
- `pnpm exec eslint apps/showcase/src/lib/logo3d apps/showcase/src/components/Logo3D.tsx` — exit 0.
- `pnpm exec prettier --check` on `logo3d`, `Logo3D.tsx`, `docs.css`, and `package.json` — exit 0.
- `pnpm --filter @formaui/showcase typecheck` (`ASTRO_TELEMETRY_DISABLED=1`) — exit 0
  (`Result (43 files): 0 errors, 0 warnings, 0 hints`).
- `pnpm --filter @formaui/showcase build` (`ASTRO_TELEMETRY_DISABLED=1`) — exit 0
  (`24 page(s) built in 10.16s`); verified `Logo3D` shell is `2,088 B`, `logo3d` core chunk is
  `17,744 B`, and `GLTFLoader` (`46,372 B`) and Three.js are split into async chunks.
- Note: Full-repo `eslint .` reported 2 pre-existing `no-unassigned-vars` errors from commit
  `86c358e` (`registry/dialog/solid/ts/dialog.tsx` and
  `registry/dropdown-menu/solid/ts/dropdown-menu.tsx`).

## Remaining work

- Visually verify live WebGL rendering, lighting, touch scrolling, and frame rate in real desktop
  and mid-range mobile browsers.
- Optionally add a dedicated documentation page or showcase example demonstrating the Vue 3
  `Logo3D.vue` adapter and vanilla `FormaLogoScene.mount(el)` API.
- Fix the 2 pre-existing SolidJS ESLint errors and 3 Prettier diffs flagged in commit `86c358e`.
