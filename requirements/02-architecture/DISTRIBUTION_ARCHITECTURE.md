# Distribution Architecture (npm + CLI / Registry)

**Status: proposed** (see [ADR 0005](../../.agent/context/decisions/0005-dual-distribution-canonical-source.md))

FormaUI supports **two equal distribution methods** derived from **one canonical component source** (`packages/components/<name>/`). Independently maintained copies are strictly prohibited.

```text
                packages/components/<name>/
        (spec/, common/, styles/, tests/, react/, vue3/, ...)
                      │                    │
       ┌──────────────┘                    └──────────────┐
       ▼                                                  ▼
Thin npm adapter packages                      Registry build generator
(packages/react, packages/vue, ...)            (scripts/registry/ + manifests)
       │                                                  │
       ▼                                                  ▼
ESM + .d.ts + subpath exports                  registry/generated/ (JSON + files + SHA-256)
@formaui/{core,styles,react,vue,...}                      │
                                                          ▼
                                               forma CLI (@forma-ui/cli)
                                               (init, add, diff, update -> user repo)
```

---

## A. npm Package Distribution

### Package naming and boundaries

> **Open maintainer decision:** Workspace packages currently use `@formaui/*` while the CLI concept references `@forma-ui/cli`. Finalize one consistent public npm scope (`@formaui/*` vs. `@forma-ui/*`) before first publish (Milestone 6).

| Package            | Workspace path      | Contents                                                                         | Status                        |
| ------------------ | ------------------- | -------------------------------------------------------------------------------- | ----------------------------- |
| `@formaui/core`    | `packages/core/`    | Framework-independent tokens metadata, themes, `cx()`, a11y                      | Implemented (`private: true`) |
| `@formaui/styles`  | `packages/styles/`  | Compiled standalone CSS (`formaui.css`, tokens, themes, helpers) + optional SCSS | Implemented (`private: true`) |
| `@formaui/react`   | `packages/react/`   | Thin build/re-export shell over `packages/components/*/react/`                   | Planned (M2)                  |
| `@formaui/vue`     | `packages/vue/`     | Thin build/re-export shell over `packages/components/*/vue3/`                    | Planned (M2)                  |
| `@formaui/svelte`  | `packages/svelte/`  | Thin build/re-export shell over `packages/components/*/svelte/`                  | Planned (M3)                  |
| `@formaui/angular` | `packages/angular/` | Thin APF shell over `packages/components/*/angular/`                             | Planned (M3)                  |
| `@formaui/solid`   | `packages/solid/`   | Thin build/re-export shell over `packages/components/*/solid/`                   | Planned (M3)                  |
| `@formaui/preact`  | `packages/preact/`  | Evaluated thin adapter (vs. `preact/compat` guide)                               | Planned (M8)                  |
| `@formaui/lit`     | `packages/lit/`     | Standards-based Custom Elements shell                                            | Planned (M8)                  |

Do **not** publish one monolithic package containing every framework.

### Exports, ESM, types, tree-shaking, and CSS

- **Module format:** ESM-only (`"type": "module"`). Verify CJS interop gaps only if a concrete legacy consumer requires it.
- **Tree-shaking:** Set `"sideEffects": ["*.css"]` (NOT blanket `false` when CSS subpath imports exist; or keep CSS in `@formaui/styles` and per-component `./styles/<name>.css` subpaths with `"sideEffects": ["*.css"]`!).
- **Subpath exports pattern (example `@formaui/react`):**

```json
{
  "name": "@formaui/react",
  "type": "module",
  "sideEffects": ["*.css"],
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js"
    },
    "./button": {
      "types": "./dist/button/index.d.ts",
      "import": "./dist/button/index.js"
    },
    "./button.css": "./dist/styles/button.css",
    "./package.json": "./package.json"
  },
  "peerDependencies": {
    "react": ">=18.0.0",
    "react-dom": ">=18.0.0",
    "@formaui/styles": "workspace:*"
  },
  "dependencies": {
    "@formaui/core": "workspace:*"
  }
}
```

- **TypeScript declarations:** Emit `.d.ts` per subpath (`tsc` / `vue-tsc` / `@sveltejs/package` / `ng-packagr`), verified with `@arethetypeswrong/cli` and `publint` before publishing.
- **React Server Components (`'use client'`):** Preserve `'use client';` at the top of bundled interactive React modules (never hoist/strip during bundling). Pure presentational components without hooks remain Server-Component-safe.
- **CSS distribution:** Consumers import `@formaui/styles/css` (or individual `@formaui/styles/css/tokens` + `@formaui/react/button.css`). Zero Sass or Tailwind CSS requirement.
- **Peer dependencies:** Declare frameworks (`react`, `react-dom`, `vue`, `svelte`, `@angular/core`, `solid-js`, `lit`) exclusively in `peerDependencies` — never bundle framework runtimes.
- **Versioning & compatibility:** Coordinated/linked Changesets version group during `0.x` so `@formaui/core`, `@formaui/styles`, and framework adapters advertise tested compatibility ranges; revisit independent versions post-1.0 only if ecosystems diverge.

### Prerequisite before Milestone 2 packaging

`packages/components/*/common/classes.ts` currently imports `../../../core/src` via relative path. Migrate those imports to `@formaui/core` so both npm bundlers and the CLI source rewriter resolve one clean contract specifier.

---

## B. CLI and Registry Distribution

### Expected developer experience

```sh
npx forma init            # (or npx @forma-ui/cli init — final scope TBD)
npx forma add button
npx forma add input dialog
npx forma diff button
npx forma update button
```

### 10-step CLI installation workflow

1. **Detect framework:** Inspect `package.json`, lockfile, and config files deterministically (`react`, `vue`, `svelte`, `@angular/core`, `solid-js`, etc.); abort cleanly on ambiguity rather than guessing.
2. **Detect meta-framework:** Check Next.js, Nuxt, SvelteKit, Astro, SolidStart, React Router, TanStack Start configs (enables accurate `'use client'`, CSS import, and alias placement).
3. **Identify structure & build tool:** Vite, webpack/Rspack, esbuild, Astro, Angular CLI, `src/` vs. root app layout.
4. **Detect aliases & styling config:** `tsconfig.json` / `jsconfig.json` path aliases, existing global CSS entry point, CSS layers/prefix collisions.
5. **Resolve component & registry dependencies:** Expand `registryDependencies` (e.g., `dialog` -> `button` if composed) and internal helpers (`core` utilities or local copy mode) topologically; reject cycles.
6. **Plan third-party dependencies:** Check required peer/runtime deps (zero for Tier 1 components) and display exact package manager install command (support `--dry-run`, `--yes`, `--json`). Never run arbitrary remote scripts.
7. **Copy framework-native source files:** Verify SHA-256 integrity hashes and strict path containment (reject `..`, absolute paths, symlink escapes) before copying canonical source with deterministic import-specifier rewrites.
8. **Configure imports and styles:** Suggest or apply explicit, reversible edits to the app's CSS entrypoint (tokens + theme + component CSS) with clear diff output.
9. **Verify installation:** Confirm copied files exist, hashes match recorded manifest state (stored in local `forma.json` / lock metadata), and required dependencies are present.
10. **Actionable errors & recovery:** On failure, network drop, version mismatch, or local-edit conflict, report exact file/reason and recovery commands (`diff`, `skip`, `backup`, explicit `--overwrite`, or revert from backup).

### Safe updates and customization ownership

- Once copied, **the consumer owns the source files**.
- Track installed component version, registry URL/ref, and baseline file SHA-256 hashes in project config (`forma.json` — proposed).
- On `update`, compare local SHA-256 vs. baseline SHA-256:
  - Unchanged file → safe fast-forward update (with preview).
  - Locally modified file → **conflict**: never silently overwrite; offer unified diff, skip, backup (`.bak`), or explicit overwrite confirmation.

### Single-source guarantee

Registry manifests (`registry/manifests/<name>.json`) reference canonical files directly inside `packages/components/<name>/` and `packages/core/`. `registry/generated/` is a reproducible build output — never hand-edited.

## Related documents

- [ADR 0005](../../.agent/context/decisions/0005-dual-distribution-canonical-source.md)
- [Registry architecture](../06-registry/REGISTRY_ARCHITECTURE.md)
- [Manifest schema](../06-registry/MANIFEST_SCHEMA.md)
- [CLI requirements](../05-cli/CLI_REQUIREMENTS.md)
- [Safe updates](../05-cli/SAFE_UPDATES.md)
- [Security](../06-registry/SECURITY.md)
