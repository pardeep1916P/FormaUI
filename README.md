# FormaUI

FormaUI is an early-stage, source-first UI design system for reusable components with native React and Vue 3 implementations. Its goal is one shared design foundation and a consistent developer experience without forcing framework-specific rendering into shared code.

> **Status:** repository foundation only. Production components, the installation CLI, and the distributable registry are not implemented or published.

## Planned architecture

- `packages/core` — framework-independent tokens, themes, specifications, utilities, and accessibility foundations.
- `packages/styles` — SCSS source and distributable CSS.
- `packages/components` — framework-native component implementations, kept separate from showcase previews.
- `packages/cli` and `registry` — future source installation and versioned component distribution.
- `apps/showcase` — Astro project site with React and Vue integrations for future interactive previews.
- `requirements` — authoritative product requirements; `.agent/skills` — focused agent workflows; `.agent/context` — verified project state and handoffs.

These are planned boundaries, not claims that the products are implemented. See [the requirements index](requirements/README.md) for scope and status.

## Development setup

Prerequisites: Node.js `>=22.23.4` and pnpm `12.31.0` (see `package.json`).

```sh
pnpm install
pnpm lint
pnpm typecheck
pnpm validate:context
pnpm build
```

The initial app is a static Astro homepage. No production component tests exist yet; test categories and future coverage are documented under `tests/` and `requirements/09-quality/`.

## Contributing

Start with [CONTRIBUTING.md](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md). Keep product requirements, agent skills, current context, Git history, and test evidence distinct. The next recommended milestone is to approve the shared component contracts and design-token foundation before implementing a component.

## License

Apache-2.0. See [LICENSE](LICENSE).
