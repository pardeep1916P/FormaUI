---
name: npm-packaging
description: Design, build, validate, and publish thin per-framework FormaUI npm packages derived from canonical component source using ESM, .d.ts, subpath exports, and Changesets.
---

# npm Packaging & Release Skill

## Purpose

Package FormaUI's canonical `packages/components/<name>/` source into clean, tree-shakeable, versioned per-framework npm packages (`@formaui/core`, `@formaui/styles`, `@formaui/react`, `@formaui/vue`, etc.) with zero duplicated component code.

## When to activate

- Creating or updating thin framework packaging shells (`packages/react/`, `packages/vue/`, etc.)
- Configuring package `exports`, `.d.ts` emit, `peerDependencies`, `sideEffects`, or `'use client'` preservation
- Configuring Changesets (`.changeset/`), release workflows, or tarball smoke tests

## Required documentation to read

1. [`requirements/02-architecture/DISTRIBUTION_ARCHITECTURE.md`](../../../requirements/02-architecture/DISTRIBUTION_ARCHITECTURE.md)
2. [`requirements/10-governance/VERSIONING_POLICY.md`](../../../requirements/10-governance/VERSIONING_POLICY.md)
3. [`requirements/10-governance/RELEASE_PROCESS.md`](../../../requirements/10-governance/RELEASE_PROCESS.md)
4. [ADR 0005](../../context/decisions/0005-dual-distribution-canonical-source.md)
5. [ADR 0006](../../context/decisions/0006-build-orchestration-and-release-tooling.md)

## Architectural rules

- Thin npm shells **never** contain hand-edited duplicate component implementations; they build directly from `packages/components/*/{framework}/`.
- Frameworks (`react`, `react-dom`, `vue`, `svelte`, `@angular/core`, `solid-js`, `lit`) are always `peerDependencies`, never bundled.
- Set `"type": "module"` and `"sideEffects": ["*.css"]` (when CSS subpaths exist) to preserve tree-shaking without stripping stylesheet imports.
- Preserve `'use client';` banners on interactive React entry bundles for Next.js App Router RSC compatibility.
- Include Apache-2.0 `LICENSE` and upstream MIT attribution (`NOTICE` / `README.md`) in every published tarball.
- Keep showcase deployment decoupled from npm publishing.

## Development workflow

1. Ensure canonical `packages/components/*/common/` imports `@formaui/core` (no relative `../../../core/src`).
2. Match bundler to framework (`tsdown`/`tsc`, Vite + `vue-tsc`, `@sveltejs/package`, `ng-packagr`, Solid `solid` condition).
3. Author explicit subpath `exports` (`./button`, `./input`, `./button.css`, `./package.json`).
4. Verify package integrity with `publint`, `@arethetypeswrong/cli`, and an isolated `npm pack` consumer fixture test outside the monorepo.
5. Configure Changesets linked/independent versioning only after maintainer approves scope (`@formaui/*` vs. `@forma-ui/*`).

## Validation checklist

- [ ] `publint` passes with zero errors.
- [ ] `@arethetypeswrong/cli` confirms clean ESM + `.d.ts` resolution.
- [ ] External temp-project install works with zero workspace protocol leaks (`workspace:*` resolved).
- [ ] `'use client'` preserved on interactive React outputs.
- [ ] No unintended runtime/dev dependencies bundled; Apache-2.0 + MIT notices included.

## Expected deliverables

- Buildable thin packaging shell(s) referencing canonical source
- Clean tarball smoke test evidence in `tests/integration/`
- Updated `DISTRIBUTION_ARCHITECTURE.md` and release runbook

## Common mistakes

- Copying component files into `packages/react/` (causes drift with CLI/registry)
- Setting `"sideEffects": false` on a package that ships CSS subpath imports
- Publishing before verifying `typescript@6.0.3` compatibility with `.d.ts` emitters

## Related skills

- [`registry-management`](../registry-management/SKILL.md)
- [`project-architecture`](../project-architecture/SKILL.md)
- [`verification-and-recovery`](../verification-and-recovery/SKILL.md)
