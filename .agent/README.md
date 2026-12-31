# FormaUI Architecture (`feat/shadcn-multiframework-architecture`)

This branch implements FormaUI's shadcn/ui-adapted, multi-framework, SCSS + BEM + CSS Custom Properties architecture independently of `main`.

## Directory Layout

- `requirements/` — project overview, framework support, JS/TS language support, styling, component, distribution, and performance requirements
- `architecture/` — system architecture, component registry, design tokens, SCSS/BEM rules, framework adapters, CLI, npm distribution, deployment
- `implementation/` — component tracker, framework tracker, testing strategy, phased roadmap
- `decisions/` — Architecture Decision Records (ADRs)
- `skills/` — focused agent operational playbooks

Legacy root `context/` remains intact so `scripts/context/validate_context.py` passes cleanly until consolidated in a dedicated migration commit.
