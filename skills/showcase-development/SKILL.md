# Showcase development skill

## Purpose

Guide Astro site and future interactive preview work.

## When to use

Use for site pages, docs, navigation, code views, themes, or React/Vue previews.

## Required context

Read `requirements/07-showcase/`, the production component source, `apps/showcase/README.md`, and context state.

## Architecture rules

Keep the site static where possible, preserve `/forma-ui/`, and import production components rather than implementing copies in preview folders.

## Development workflow

Confirm feature exists and is specified; add accessible content; account for project base URL; build the static site; inspect output paths.

## Validation checklist

Check Astro build/typecheck, keyboard and responsive behavior, asset/deep-link paths, and preview/source fidelity.

## Expected deliverables

Documented site behavior with successful build evidence and no unrelated generated artifacts.

## Common mistakes

Do not assume root hosting, ship placeholder product claims, or copy component internals into showcase code.
