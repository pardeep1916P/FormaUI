# React development skill

## Purpose

Guide idiomatic React implementation of FormaUI components.

## When to use

Use for React component source, React-specific state, typing, tests, or previews.

## Required context

Read root instructions, component contract, React compatibility requirements, accessibility requirements, and component-development skill.

## Architecture rules

Keep React rendering/hooks under the React implementation. Do not leak React into `packages/core` or framework-neutral modules.

## Development workflow

Follow the approved public contract; use typed props and native semantics; implement controlled/uncontrolled behavior only as specified; test user-observable behavior.

## Validation checklist

Check TypeScript, rendering and events, keyboard/accessibility, SSR assumptions, and React-specific tests.

## Expected deliverables

Native React source, focused tests, and updated status/records where warranted.

## Common mistakes

Avoid effect-driven state that can be derived, undocumented prop divergence, and showcase-only copies of production components.
