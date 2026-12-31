# ADR 0005: Dual Distribution (npm + CLI/Registry) From One Canonical Component Source

- **Status:** Proposed
- **Date:** 2026-12-31
- **Related requirements:** [`requirements/02-architecture/DISTRIBUTION_ARCHITECTURE.md`](../../../requirements/02-architecture/DISTRIBUTION_ARCHITECTURE.md), [`requirements/02-architecture/COMPONENT_ARCHITECTURE.md`](../../../requirements/02-architecture/COMPONENT_ARCHITECTURE.md), [`requirements/06-registry/REGISTRY_ARCHITECTURE.md`](../../../requirements/06-registry/REGISTRY_ARCHITECTURE.md)

## Context

FormaUI must support two first-class distribution channels without duplicating component source code:

1. **CLI / Registry source copying** (`forma init`, `forma add button`) for teams that want editable framework-native source inside their repository.
2. **Versioned npm packages** (`@formaui/core`, `@formaui/styles`, `@formaui/react`, `@formaui/vue`, and later `@formaui/svelte`, `@formaui/angular`, `@formaui/solid`, `@formaui/lit`) for teams that want managed dependency upgrades.

The repository already stores canonical components per component at `packages/components/<name>/{spec,common,react,vue3,styles,tests}/`.

## Problem

If per-framework npm packages (`packages/react/`, `packages/vue/`, etc.) held their own copied component implementations, npm packages and CLI source copies would inevitably drift apart in accessibility, styles, and behavior.

## Options

1. Reorganize all source strictly into `packages/{react,vue,svelte,angular,solid}/` and split specs/styles across separate packages (loses per-component parity co-location).
2. Maintain separate copies for CLI registry and npm packages (explicitly rejected — drift risk).
3. Keep `packages/components/<name>/` as the **single canonical source** (co-locating `spec/`, `common/`, `styles/`, `tests/`, and native framework subdirectories `react/`, `vue3/`, later `svelte/`, `angular/`, `solid/`, `preact/`, `lit/`). Derive **both** thin per-framework npm adapter packages (`packages/react`, `packages/vue`, etc.) **and** `registry/generated/` artifacts directly from `packages/components/<name>/` at build time.

## Decision

Adopt **Option 3**.

- `packages/components/<name>/` owns the sole editable implementation of every component contract, pure helper, stylesheet, test suite, and framework adapter.
- Per-framework npm packages (`packages/react/`, `packages/vue/`, etc. — created in Milestone 2+) are **thin packaging shells** containing only `package.json`, build config, and generated entry re-exports/bundles pointing at canonical `packages/components/*/{framework}/` source.
- Registry generation (`scripts/registry/` → `registry/generated/`) reads the exact same canonical source files and `registry/manifests/*.json` metadata, attaching deterministic SHA-256 hashes and rewriting workspace specifiers only as defined in manifest rules.
- Replace internal relative imports (such as `../../../core/src` found today in `packages/components/*/common/classes.ts`) with `@formaui/core` workspace imports before building npm packages or CLI templates (tracked for Milestone 2).

## Consequences

- **Positive:** Zero source duplication, effortless cross-framework spec parity reviews, clean npm consumer DX (`@formaui/react/button`, `@formaui/vue/dialog`), and clean CLI source-copying boundaries.
- **Negative:** Per-framework npm build configs must resolve files outside their own directory (inside `packages/components/*/`), requiring explicit path checks in bundler configs, `tsconfig`, and `changesets` dependency graphs.
- **Open maintainer choice:** Confirm whether published scope stays `@formaui/*` or migrates to `@forma-ui/*` before first npm publication.
