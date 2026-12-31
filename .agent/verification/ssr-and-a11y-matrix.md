# SSR, Hydration, Keyboard, and Accessibility Matrix

Use this checklist whenever verifying components, meta-framework examples, or showcase pages (Milestone 2 / 4 / 7).

## SSR & hydration checks

- [ ] Server-rendered HTML matches initial client DOM with zero React/Vue/Svelte/Solid hydration mismatch warnings in console.
- [ ] All generated DOM IDs (`aria-labelledby`, `aria-describedby`, `aria-controls`, `<label for>`) come from framework-native `useId()` (or framework equivalent), never mutable module counters.
- [ ] Browser globals (`window`, `document`, `localStorage`, `showModal`) are strictly guarded or invoked inside client lifecycle/effect/event handlers.
- [ ] Interactive React modules emit/preserve `'use client';` at top of file for Next.js App Router RSC compatibility.
- [ ] Theme initialization applies `data-fu-theme` before paint without mutating component markup during hydration.

## Keyboard & focus contract (minimum per Tier 1 component)

- **Button:** `Tab` focusable (unless `disabled`/loading), `Enter` & `Space` activate, `:focus-visible` ring visible, `aria-busy="true"` + SR-only loading label when loading.
- **Input:** Associated `<label>`, `aria-describedby` links hint + error, `aria-invalid="true"` when invalid, `disabled`/`readonly` respected, `16px` mobile font avoids iOS auto-zoom.
- **Checkbox:** Native `<input type="checkbox">` semantics, `Space` toggles, indeterminate visual + DOM `.indeterminate = true` synced cleanly, associated label/hint/error.
- **Dialog:** Opens via native `showModal()`, focus enters dialog, `Tab`/`Shift+Tab` stays inside top layer, `Escape` fires `cancel` and respects `closeOnEscape`, drag-safe backdrop click respects `closeOnBackdrop`, focus restores to trigger on close, `body` scroll lock cleans up on unmount.

## Automated & manual WCAG 2.2 AA gates

- [ ] Zero critical/serious `@axe-core/playwright` violations in both **light** and **dark** themes.
- [ ] Contrast verified >= 4.5:1 (normal text) and >= 3:1 (large text / UI boundaries & focus rings).
- [ ] Viewports checked: `320px`, `768px`, `1280px`, `1440px` with zero horizontal overflow.
- [ ] Manual screen-reader sweep recorded (NVDA and/or VoiceOver) before labeling a component **Verified**.
