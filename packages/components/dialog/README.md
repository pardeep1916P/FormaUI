# Dialog Component

**Status:** Implemented (unverified — lint, typecheck, Sass compile, and tests have not been run).  
**Specification:** [`requirements/03-components/specifications/dialog.md`](../../../requirements/03-components/specifications/dialog.md)  
**ADR:** [`0002-native-dialog-and-zero-runtime-deps.md`](../../../.agent/context/decisions/0002-native-dialog-and-zero-runtime-deps.md)

## Compound API

- `Dialog` — root state provider (`open` + `onOpenChange` / `v-model:open`, or `defaultOpen`)
- `DialogTrigger` — native `<button type="button">` with `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls`
- `DialogContent` — native `<dialog>` modal (`showCloseButton`, `closeLabel`, `closeOnEscape`, `closeOnBackdrop`)
- `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogBody`, `DialogFooter`
- `DialogClose` — native `<button type="button">` dismissing the dialog

## Framework differences

- **React (`react/`):** React Context provider; `open` + `onOpenChange` or `defaultOpen`; `forwardRef` on `DialogTrigger`, `DialogContent`, and `DialogClose`.
- **Vue 3 (`vue3/`):** Vue `provide` / `inject` via typed `InjectionKey`; `v-model:open` (`open` + `update:open`) or `defaultOpen`; `useId()` requires Vue 3.5+.

## Accessibility & interaction

- Uses native HTML `<dialog>` via `.showModal()` / `.close()` (never sets HTML `open` attribute directly).
- Native top-layer modal rendering, background inertness, and `Tab`/`Shift+Tab` focus containment.
- Intercepts `cancel` event (`preventDefault()`) so `Escape` drives controlled state safely.
- Drag-safe backdrop dismissal checks both `pointerdown` and `click` targets against `<dialog>` itself (card padding lives inside `.fu-dialog__surface`).
- Saves and restores previously focused element and `document.body.style.overflow` on close/unmount.
- `aria-labelledby` and `aria-describedby` attach dynamically only while `DialogTitle` / `DialogDescription` are mounted.

## Dependencies & CSS mirror notice

- Internal shared helpers: `packages/core` (`FORMA_PREFIX`, `cx`, `createIdPart`).
- External runtime dependencies: **none**.
- `styles/dialog.css` is a temporary hand-authored mirror of `styles/dialog.scss` pending `sass` installation.

## Source provenance

Compound anatomy, spacing, backdrop dim, close button, and responsive footer layout are adapted from [shadcn/ui `new-york-v4`](https://github.com/shadcn-ui/ui) (MIT License, Copyright (c) shadcn). Reimplemented on native HTML `<dialog>` (`showModal()`/`close()`) with standalone SCSS/CSS — zero Radix UI or Tailwind CSS dependencies. Project licensed under Apache-2.0.

## Known limitations

- `asChild` / Slot merging on trigger/close controls is deferred.
- Nested stacked dialogs are not supported (single-dialog scroll lock).
- jsdom lacks complete `HTMLDialogElement.showModal()` support; full verification requires Playwright/real browsers.
- Automated tests have not been executed yet; see [`tests/README.md`](tests/README.md).
