---
name: react-development
description: React sources of FormaUI components, built on radix-ui. Use when editing registry/*/react/ts or React previews.
---

# React development skill

## Purpose

Guide idiomatic React implementation of FormaUI components.

## When to use

Use for React component source, React-specific state, typing, tests, or previews.

## Required context

Read root instructions, component contract, React compatibility requirements, accessibility requirements, and component-development skill.

## Architecture rules

Edit `registry/<name>/react/ts` only; `react/js` is generated. Use `radix-ui` primitives for interactive behavior and keep `'use client'` first in files that need it. Do not leak React into `packages/core` or framework-neutral modules.

## Development workflow

Follow the approved public contract; use typed props and native semantics; implement controlled/uncontrolled behavior only as specified; test user-observable behavior.

## Validation checklist

Check TypeScript, rendering and events, keyboard/accessibility, SSR assumptions, and React-specific tests.

## Expected deliverables

Native React source, focused tests, and updated status/records where warranted.

## Common mistakes

Avoid effect-driven state that can be derived, undocumented prop divergence, and showcase-only copies of production components.
