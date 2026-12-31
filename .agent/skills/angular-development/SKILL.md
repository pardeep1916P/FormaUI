---
name: angular-development
description: Build idiomatic, accessible, standalone Angular 18+/19+ implementations of FormaUI components using signals, ControlValueAccessor, and ng-packagr.
---

# Angular Development Skill

## Purpose

Implement native standalone Angular FormaUI adapters in `packages/components/<name>/angular/` adhering to Angular Package Format (APF) and FormaUI's canonical contracts.

## When to activate

- Implementing or modifying Angular component adapters (Milestone 3+)
- Configuring `packages/angular/` (`ng-packagr`)
- Adding Angular consumer compatibility examples

## Required documentation to read

1. [`requirements/02-architecture/COMPONENT_ARCHITECTURE.md`](../../../requirements/02-architecture/COMPONENT_ARCHITECTURE.md)
2. [`requirements/03-components/COMPONENT_STANDARDS.md`](../../../requirements/03-components/COMPONENT_STANDARDS.md)
3. [`requirements/08-compatibility/FRAMEWORK_SUPPORT.md`](../../../requirements/08-compatibility/FRAMEWORK_SUPPORT.md)
4. [`requirements/08-compatibility/SSR_AND_HYDRATION.md`](../../../requirements/08-compatibility/SSR_AND_HYDRATION.md)
5. Target component spec under `requirements/03-components/specifications/<name>.md`

## Architectural rules

- Use **standalone components**, signal-based `input()` / `output()` / `model()`, and `ChangeDetectionStrategy.OnPush`.
- Implement `ControlValueAccessor` for form controls (`input`, `checkbox`, `select`, etc.) so Reactive Forms and Template-driven Forms work natively.
- Guard DOM globals with `afterNextRender` / `isPlatformBrowser(PLATFORM_ID)` for Angular SSR compatibility.
- Consume canonical `spec/contract.ts` and `common/classes.ts`; package via `ng-packagr` in thin shell `packages/angular/`.

## Development workflow

1. Map canonical contract props/events to idiomatic Angular selectors (`fu-button`, `[fuButton]` directive evaluation for native elements!), inputs, outputs, and `ng-content` projection.
2. Check TypeScript version compatibility between monorepo root `typescript` and `@angular/compiler-cli` **before** pinning packages (TS 6 compatibility risk!).
3. Ensure native `<button>`/`<input>`/`<dialog>` semantics are preserved (attribute selectors where host wrapping breaks accessibility or form layout).
4. Write TestBed unit tests, `ngc` build verification, SSR hydration check, and Playwright + axe-core checks.
5. Document Angular-specific API differences in component `README.md`.

## Validation checklist

- [ ] Standalone, `OnPush`, signal APIs, and `ControlValueAccessor` where applicable.
- [ ] SSR-safe (`isPlatformBrowser` guards, deterministic IDs).
- [ ] `ng-packagr` APF build emits clean secondary entry points (`@formaui/angular/button`).
- [ ] Angular TS compatibility verified against root `typescript`.

## Expected deliverables

- Native `packages/components/<name>/angular/` source
- APF build config in `packages/angular/` and parity test suite

## Common mistakes

- Wrapping `<button>` in a custom host element that breaks `display: flex`, form submission, or focus targeting
- Accessing `document` in constructor/`ngOnInit` without platform checks
- Forgetting `ng-packagr` secondary entry point dependencies

## Related skills

- [`component-development`](../component-development/SKILL.md)
- [`accessibility`](../accessibility/SKILL.md)
- [`npm-packaging`](../npm-packaging/SKILL.md)
