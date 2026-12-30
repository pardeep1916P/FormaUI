# Dialog Test Plan

**Status:** Not implemented (no test runner installed yet; planned: `@playwright/test` for real `<dialog>` modal semantics, plus `vitest` / Testing Library for state contracts).

## Planned test cases (run identically against React and Vue 3)

1. Trigger carries `aria-haspopup="dialog"`, `aria-expanded` synced with open state, and `aria-controls` pointing to dialog ID.
2. Opens modally via `showModal()`, renders `aria-modal="true"`, links `aria-labelledby` to `DialogTitle` and `aria-describedby` to `DialogDescription` only when mounted.
3. Closes via `DialogClose`, explicit close icon button (`aria-label="Close dialog"`), `Escape` key (intercepted via `cancel`), and backdrop click.
4. Dragging pointer from inside `.fu-dialog__surface` and releasing on the backdrop does **not** close the dialog.
5. Respects `closeOnEscape={false}` and `closeOnBackdrop={false}`.
6. Traps keyboard `Tab` / `Shift+Tab` inside the modal and restores focus to trigger when closed.
7. Supports controlled (`open`/`onOpenChange`, `v-model:open`) and uncontrolled (`defaultOpen`) modes cleanly.
8. Restores `document.body.style.overflow` on close and unmount.
9. Light and dark theme rendering and contrast verified in Playwright.
