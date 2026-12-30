# ADR 0002: Native HTML `<dialog>` and Zero Runtime Dependencies for Initial Components

- **Status:** Proposed
- **Date:** 2026-12-30
- **Related requirements:** [`requirements/03-components/specifications/dialog.md`](../../../requirements/03-components/specifications/dialog.md), [`requirements/03-components/ACCESSIBILITY.md`](../../../requirements/03-components/ACCESSIBILITY.md), [`requirements/08-compatibility/BROWSER_SUPPORT.md`](../../../requirements/08-compatibility/BROWSER_SUPPORT.md)

## Context

FormaUI aims to be source-first, framework-native (React and Vue 3), accessible, and lightweight — without forcing Tailwind CSS or heavy third-party lock-in on consumers.

## Problem

Modal dialogs require top-layer stacking, background inertness, Escape handling, focus trapping, focus restoration, and backdrop interaction. Should FormaUI pull in headless UI libraries immediately (for example Radix UI for React and Reka UI for Vue) or build directly on the native HTML `<dialog>` element?

## Options

1. Adopt Radix UI (`@radix-ui/react-dialog`) and Reka UI (`reka-ui`) as required dependencies.
2. Build a custom `<div role="dialog">` portal with manual focus trap, inert polyfill, and scroll lock.
3. Build on the native HTML `<dialog>` element (`showModal()` / `close()`) with controlled-state `cancel` interception, explicit focus restoration fallback, drag-safe backdrop dismissal, and zero external runtime dependencies.

## Decision

Adopt **Option 3** for the initial implementation. Keep pure focus-query/trap utilities in `packages/core/src/a11y/focus.ts` for future non-`<dialog>` overlays and test compatibility. Revisit Option 1 only if real browser/AT testing exposes gaps (such as complex nested dialogs, animation exit orchestration, or `asChild` composition).

## Consequences

- **Positive:** Zero external runtime dependencies, native top-layer rendering (no z-index conflicts), native browser inertness/focus trapping, clean SSR rendering, simple copyable source-first files.
- **Negative:** No built-in `asChild` Slot merging or nested-dialog stacking yet. jsdom lacks complete `HTMLDialogElement.showModal()` support, so unit tests require Playwright or a scoped test shim.
