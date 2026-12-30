# Project Overview Instructions

## Identity

- **Project name:** FormaUI
- **Repository:** `forma-ui` (`https://github.com/pardeep1916P/FormaUI`)
- **Showcase target URL:** `https://pardeep1916p.github.io/forma-ui/`
- **CLI command concept:** `forma`
- **npm package concept:** `@forma-ui/cli`
- **License:** Apache-2.0 (see root [`LICENSE`](../../LICENSE))

## Vision and core principle

FormaUI is an open-source, source-first, multi-framework UI design system delivering customizable native components, shared design foundations, a future source-installation CLI, and an interactive Astro showcase.

**One design system. Multiple native implementations. One consistent developer experience.**

## Current scope boundaries

- **In scope now:** framework-independent core foundation (`packages/core`), SCSS authoring + CSS distribution (`packages/styles`), initial four components (`button`, `input`, `checkbox`, `dialog`) implemented natively in **React** and **Vue 3**, Astro showcase with production-backed previews (`apps/showcase`), agent ecosystem (`.agent/`), requirements (`requirements/`), and repository configs.
- **Explicitly deferred / out of scope right now:** Vue 2, Angular, Svelte, Web Components, expanding beyond the four initial components (for example `select`), full CLI implementation (`packages/cli`), live registry publication (`registry/generated/`), and npm publishing.

## Authoritative document map

- Product requirements: [`requirements/README.md`](../../requirements/README.md)
- Agent ecosystem: [`.agent/README.md`](../README.md)
- Operational skills: [`.agent/skills/README.md`](../skills/README.md)
- Persistent project state: [`.agent/context/README.md`](../context/README.md)
- Repeatable workflows: [`.agent/workflows/README.md`](../workflows/README.md)
- Root entry point: [`AGENTS.md`](../../AGENTS.md)

## Status honesty rule

Always distinguish between **proposed**, **approved**, **implemented**, **verified**, and **deprecated** states. Never present planned features, unrun checks, or hand-authored CSS mirrors as verified production artifacts.
