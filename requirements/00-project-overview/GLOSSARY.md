# Glossary

**Status: proposed**

## Terms

- **Foundation:** Framework-independent tokens, theme helpers, constants, specifications, class builders, and pure SSR-safe accessibility utilities (`packages/core/`).
- **Native implementation:** Component rendering, state, refs, and lifecycle behavior authored idiomatically in one framework (`react/` or `vue3/`).
- **Source-first:** Component source code is copied/owned inside a consumer project rather than hidden exclusively inside an opaque runtime package.
- **Registry:** Versioned metadata schemas, authored manifests, and reproducible generated source artifacts (`registry/`), distinct from authored source in `packages/`.
- **Preview:** Showcase-only demonstration (`apps/showcase/src/previews/`) that imports production component source directly and never duplicates component internals.
- **Context:** Persistent, factual repository state and handoffs stored under `.agent/context/`.
- **Skill:** Reusable operational guide under `.agent/skills/` explaining _how_ agents perform a category of work.
- **CSS mirror (temporary):** Hand-authored standalone `.css` file matching an `.scss` source file prior to running the real `sass` compiler; must be replaced by compiled output once `sass` is installed.

## Related documents

- [Repository architecture](../02-architecture/REPOSITORY_ARCHITECTURE.md)
- [Component architecture](../02-architecture/COMPONENT_ARCHITECTURE.md)
- [`.agent/README.md`](../../.agent/README.md)
