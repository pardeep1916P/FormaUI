# Dialog Specification

**Status: implemented** (source authored in React & Vue 3; **not yet validated** by build/tests)

> Replaces legacy `component-specifications/dialog.md`.

## Purpose

Accessible modal dialog built on the native HTML `<dialog>` element (`showModal()` / `close()`), supporting compound composition, controlled/uncontrolled open state, Escape dismissal, drag-safe backdrop dismissal, explicit close button, and focus restoration with zero external runtime dependencies. See [ADR 0002](../../../.agent/context/decisions/0002-native-dialog-and-zero-runtime-deps.md).

## Compound subcomponents

- `Dialog` — owns open state (controlled `open` + `onOpenChange` / `v-model:open`, or uncontrolled `defaultOpen`).
- `DialogTrigger` — semantic `<button type="button">` with `aria-haspopup="dialog"`, `aria-expanded`, and `aria-controls`.
- `DialogContent` — native `<dialog>` element styled as centered modal card with `::backdrop`, `aria-labelledby`, `aria-describedby`, Escape `cancel` interception, drag-safe backdrop close, optional close button (`showCloseButton`, default `true`; `closeLabel`, default `'Close dialog'`), and focus return.
- `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogBody`, `DialogFooter`.
- `DialogClose` — semantic `<button type="button">` that requests dismissal.

## Accessibility & interaction

- Opening calls `dialog.showModal()` client-side only, saving `document.activeElement` (and restoring focus cleanly on close).
- Pressing `Escape` fires native `cancel`; FormaUI calls `event.preventDefault()` and invokes `onOpenChange(false)` / `emit('update:open', false)` so controlled state never falls out of sync with the DOM.
- Backdrop click compares pointer-down **and** click target to the `<dialog>` element itself so dragging text out of the dialog body does not accidentally dismiss it.
- Background scrolling is paused while modal is open and restored on close/unmount.
- `aria-labelledby` and `aria-describedby` register automatically when `DialogTitle` and `DialogDescription` mount.

## Framework differences

- **React:** Context via `DialogContext`; `open` + `onOpenChange` (or `defaultOpen`); `forwardRef` on `DialogContent` and `DialogTrigger`.
- **Vue 3:** Context via Vue `InjectionKey` (`provide` / `inject`); `v-model:open` (`open` + `update:open`) or `defaultOpen`.

## Known limitations / open questions

- `asChild` / Slot merging on `DialogTrigger` and `DialogClose` is deferred.
- Nested stacked dialogs are out of scope initially (body scroll lock is single-dialog).
- jsdom lacks full `HTMLDialogElement.showModal()` support; Playwright real-browser testing is required for complete verification.
- Evaluate optional Radix UI / Reka UI adapters only if real testing exposes gaps.

## Source provenance

Original FormaUI implementation inspired by shadcn/ui compound dialog anatomy and WAI-ARIA modal dialog guidelines, implemented on native HTML `<dialog>`. No upstream source files copied.
