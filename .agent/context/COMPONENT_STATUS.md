# Component & Framework Tracker

**Branch:** `feat/shadcn-multiframework-architecture`  
**Updated:** 2027-01-02. "Live" means used in the showcase, not covered by behavior tests. React sources are type-checked there; Vue sources are not.

## Components

| Component       | Category     | React (TSX/JSX) | Vue 3 (TS/JS SFC) | Svelte 5 (TS/JS)      | SolidJS (TS/JS)       | Angular (TS)          | SCSS → CSS | CLI + npm (`@formaui/react`, `@formaui/vue`) | Browser/a11y tests |
| --------------- | ------------ | --------------- | ----------------- | --------------------- | --------------------- | --------------------- | ---------- | -------------------------------------------- | ------------------ |
| `button`        | foundational | Live            | Live              | Authored (unverified) | Authored (unverified) | Authored (unverified) | Compiled   | Built & smoke-tested                         | Pending            |
| `input`         | foundational | Live            | Live              | Authored (unverified) | Authored (unverified) | Authored (unverified) | Compiled   | Built & smoke-tested                         | Pending            |
| `textarea`      | foundational | Live            | Live              | Authored (unverified) | Authored (unverified) | Authored (unverified) | Compiled   | Built & smoke-tested                         | Pending            |
| `checkbox`      | foundational | Live            | Live              | Authored (unverified) | Authored (unverified) | Authored (unverified) | Compiled   | Built & smoke-tested                         | Pending            |
| `radio-group`   | foundational | Live            | Live (2 SFCs)     | Authored (unverified) | Authored (unverified) | Authored (unverified) | Compiled   | Built & smoke-tested                         | Pending            |
| `select`        | foundational | Live            | Live              | Authored (unverified) | Authored (unverified) | Authored (unverified) | Compiled   | Built & smoke-tested                         | Pending            |
| `switch`        | foundational | Live            | Live              | Authored (unverified) | Authored (unverified) | Authored (unverified) | Compiled   | Built & smoke-tested                         | Pending            |
| `badge`         | foundational | Live            | Live              | Authored (unverified) | Authored (unverified) | Authored (unverified) | Compiled   | Built & smoke-tested                         | Pending            |
| `card`          | foundational | Live            | Live              | Authored (unverified) | Authored (unverified) | Authored (unverified) | Compiled   | Built & smoke-tested                         | Pending            |
| `dialog`        | interactive  | Live            | Live              | Authored (unverified) | Authored (unverified) | Authored (unverified) | Compiled   | Built & smoke-tested                         | Pending            |
| `dropdown-menu` | interactive  | Live            | Live              | Authored (unverified) | Authored (unverified) | Authored (unverified) | Compiled   | Built & smoke-tested                         | Pending            |
| `tooltip`       | interactive  | Live            | Live              | Authored (unverified) | Authored (unverified) | Authored (unverified) | Compiled   | Built & smoke-tested                         | Pending            |
| `tabs`          | interactive  | Live            | Live              | Authored (unverified) | Authored (unverified) | Authored (unverified) | Compiled   | Built & smoke-tested                         | Pending            |
| `accordion`     | interactive  | Live            | Live              | Authored (unverified) | Authored (unverified) | Authored (unverified) | Compiled   | Built & smoke-tested                         | Pending            |

## Framework & Meta-Framework Status

| Framework                            | Strategy                                              | Status                                     |
| ------------------------------------ | ----------------------------------------------------- | ------------------------------------------ |
| React                                | Canonical `registry/*/react/{ts,js}/`                 | 14 live (`@formaui/react` + CLI)           |
| Next.js                              | Reuses React (`'use client'` preserved)               | Verified in package smoke; app test queued |
| Vue 3                                | Native SFC `registry/*/vue/{ts,js}/` (zero extra dep) | 14 live (`@formaui/vue` + CLI)             |
| Nuxt                                 | Reuses Vue 3                                          | App SSR test queued                        |
| Svelte 5 / SvelteKit                 | Native runes (`registry/*/svelte/{ts,js}/`)           | 14 authored (unverified)                   |
| SolidJS                              | Fine-grained signals (`registry/*/solid/{ts,js}/`)    | 14 authored (unverified)                   |
| Angular                              | Standalone + signals (`registry/*/angular/ts/`)       | 14 authored (unverified)                   |
| Rust/WASM, Flutter, Compose, SwiftUI | Separate native platform ecosystems                   | Roadmap only                               |
