# Architecture Decisions (`feat/shadcn-multiframework-architecture`)

1. **Upstream source:** Adapt official `shadcn-ui/ui` `new-york-v4` components (MIT License, Copyright (c) 2023 shadcn) using unified `radix-ui` instead of cloning the full repository.
2. **Styling:** Mandatory **SCSS authoring + BEM (`.ui-*`) naming + `--ui-*` CSS Custom Properties** as single token source of truth (`packages/tokens/tokens.css`). Compile SCSS to standalone CSS so end users never need Sass or Tailwind CSS. Tailwind integration remains optional.
3. **JS + TS parity:** Author canonical `.tsx` source and generate valid, Prettier-formatted `.jsx` via TypeScript Compiler API (`scripts/registry/generate-js.mjs`, `jsx: Preserve`). Never blindly rename `.tsx` to `.jsx`.
4. **Branch & preview isolation:** Keep `main` (`d96527a`) and `https://pardeep1916p.github.io/FormaUI/` untouched. Branch serves at `/` on Vercel (`env.VERCEL`) and `/FormaUI1/` on GitHub Pages (`deploy-formaui1.yml`, awaiting user-created `pardeep1916P/FormaUI1` repo + `FORMAUI1_DEPLOY_TOKEN` secret).
5. **Licensing:** FormaUI is Apache-2.0; full upstream MIT notice for `shadcn/ui`, `radix-ui`, and ISC notice for `lucide-react` live in `THIRD_PARTY_NOTICES.md` and every `registry/<name>/metadata.json`.
