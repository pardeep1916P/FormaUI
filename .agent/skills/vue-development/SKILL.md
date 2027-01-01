# Vue development skill

## Purpose

Guide idiomatic Vue 3 implementation of FormaUI components.

## When to use

Use for Vue SFCs, props/events, Vue-specific state, tests, or previews.

## Required context

Read root instructions, component contract, Vue compatibility requirements, accessibility requirements, and component-development skill.

## Architecture rules

Keep Vue rendering and lifecycle behavior in Vue 3 implementation areas. Do not import Vue into `packages/core`.

## Development workflow

Follow the approved contract; use typed props/emits and native semantics; define reactivity and model behavior explicitly; test observable behavior.

## Validation checklist

Check TypeScript/SFC compilation, props and emitted events, keyboard/accessibility, SSR assumptions, and Vue-specific tests.

## Expected deliverables

Native Vue 3 source, focused tests, and updated status/records where warranted.

## Common mistakes

Avoid hidden mutable state, undocumented API differences, and showcase-only copies of production components.
