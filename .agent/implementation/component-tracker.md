# Component & Framework Tracker

**Branch:** `feat/shadcn-multiframework-architecture`  
**Updated:** 2026-12-31

## Core Components (14 React + 14 Native Vue 3)

| Component       | Category     | React (TSX/JSX) | Vue 3 (TS/JS SFC) | SCSS → CSS | CLI + npm (`@formaui/react`, `@formaui/vue`) | Browser/a11y tests |
| --------------- | ------------ | --------------- | ----------------- | ---------- | -------------------------------------------- | ------------------ |
| `button`        | foundational | Live            | Live              | Compiled   | Built & smoke-tested                         | Pending            |
| `input`         | foundational | Live            | Live              | Compiled   | Built & smoke-tested                         | Pending            |
| `textarea`      | foundational | Live            | Live              | Compiled   | Built & smoke-tested                         | Pending            |
| `checkbox`      | foundational | Live            | Live              | Compiled   | Built & smoke-tested                         | Pending            |
| `radio-group`   | foundational | Live            | Live (2 SFCs)     | Compiled   | Built & smoke-tested                         | Pending            |
| `select`        | foundational | Live            | Live              | Compiled   | Built & smoke-tested                         | Pending            |
| `switch`        | foundational | Live            | Live              | Compiled   | Built & smoke-tested                         | Pending            |
| `badge`         | foundational | Live            | Live              | Compiled   | Built & smoke-tested                         | Pending            |
| `card`          | foundational | Live            | Live              | Compiled   | Built & smoke-tested                         | Pending            |
| `dialog`        | interactive  | Live            | Live              | Compiled   | Built & smoke-tested                         | Pending            |
| `dropdown-menu` | interactive  | Live            | Live              | Compiled   | Built & smoke-tested                         | Pending            |
| `tooltip`       | interactive  | Live            | Live              | Compiled   | Built & smoke-tested                         | Pending            |
| `tabs`          | interactive  | Live            | Live              | Compiled   | Built & smoke-tested                         | Pending            |
| `accordion`     | interactive  | Live            | Live              | Compiled   | Built & smoke-tested                         | Pending            |

## Framework & Meta-Framework Status

| Framework                            | Strategy                                              | Status                                     |
| ------------------------------------ | ----------------------------------------------------- | ------------------------------------------ |
| React                                | Canonical `registry/*/react/{ts,js}/`                 | 14 live (`@formaui/react` + CLI)           |
| Next.js                              | Reuses React (`'use client'` preserved)               | Verified in package smoke; app test queued |
| Vue 3                                | Native SFC `registry/*/vue/{ts,js}/` (zero extra dep) | 14 live (`@formaui/vue` + CLI)             |
| Nuxt                                 | Reuses Vue 3                                          | App SSR test queued                        |
| Svelte 5 / SvelteKit                 | Native runes                                          | Planned                                    |
| Angular                              | Standalone + signals (`ts`)                           | Planned                                    |
| SolidJS                              | Fine-grained signals (`ts`/`js`)                      | Planned                                    |
| Rust/WASM, Flutter, Compose, SwiftUI | Separate native platform ecosystems                   | Roadmap only                               |
