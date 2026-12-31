# Component & Framework Tracker

**Branch:** `feat/shadcn-multiframework-architecture`  
**Updated:** 2026-12-31

## Phase 2 Components (14 Adapted from `shadcn/ui` `new-york-v4`, MIT)

| Component       | Category     | React (TSX) | React (JSX, generated) | SCSS → CSS | Vue/Svelte/Angular/Solid | Automated tests |
| --------------- | ------------ | ----------- | ---------------------- | ---------- | ------------------------ | --------------- |
| `button`        | foundational | Adapted     | Validated              | Compiled   | Planned (Phase 3)        | Pending         |
| `input`         | foundational | Adapted     | Validated              | Compiled   | Planned (Phase 3)        | Pending         |
| `textarea`      | foundational | Adapted     | Validated              | Compiled   | Planned (Phase 3)        | Pending         |
| `checkbox`      | foundational | Adapted     | Validated              | Compiled   | Planned (Phase 3)        | Pending         |
| `radio-group`   | foundational | Adapted     | Validated              | Compiled   | Planned (Phase 3)        | Pending         |
| `select`        | foundational | Adapted     | Validated              | Compiled   | Planned (Phase 3)        | Pending         |
| `switch`        | foundational | Adapted     | Validated              | Compiled   | Planned (Phase 3)        | Pending         |
| `badge`         | foundational | Adapted     | Validated              | Compiled   | Planned (Phase 3)        | Pending         |
| `card`          | foundational | Adapted     | Validated              | Compiled   | Planned (Phase 3)        | Pending         |
| `dialog`        | interactive  | Adapted     | Validated              | Compiled   | Planned (Phase 3)        | Pending         |
| `dropdown-menu` | interactive  | Adapted     | Validated              | Compiled   | Planned (Phase 3)        | Pending         |
| `tooltip`       | interactive  | Adapted     | Validated              | Compiled   | Planned (Phase 3)        | Pending         |
| `tabs`          | interactive  | Adapted     | Validated              | Compiled   | Planned (Phase 3)        | Pending         |
| `accordion`     | interactive  | Adapted     | Validated              | Compiled   | Planned (Phase 3)        | Pending         |

## Framework & Meta-Framework Reuse Map

| Framework                            | Strategy                                                       | Status                              |
| ------------------------------------ | -------------------------------------------------------------- | ----------------------------------- |
| React                                | Canonical `registry/*/react/{ts,js}/` (`radix-ui` + BEM)       | 14 adapted (build-verified pending) |
| Next.js                              | Reuses React (`'use client'` preserved on interactive modules) | Reference docs only (untested)      |
| Vue 3                                | Native SFC (`ts` / `js`)                                       | Planned (Phase 3)                   |
| Nuxt                                 | Reuses Vue 3                                                   | Planned (Phase 3)                   |
| Svelte 5                             | Native runes (`ts` / `js`)                                     | Planned (Phase 3)                   |
| SvelteKit                            | Reuses Svelte 5                                                | Planned (Phase 3)                   |
| Angular                              | Standalone + signals (`ts`)                                    | Planned (Phase 3)                   |
| SolidJS                              | Native signals (`ts` / `js`)                                   | Planned (Phase 3)                   |
| Rust/WASM, Flutter, Compose, SwiftUI | Future separate native platform implementations                | Roadmap only                        |
