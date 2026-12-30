# Coding Standards

## Language and tooling

- **Language:** TypeScript (`strict: true`, `noEmit: true`, `skipLibCheck: true`, `forceConsistentCasingInFileNames: true`, `verbatimModuleSyntax: true` via root `tsconfig.base.json`).
- **Module format:** ESM (`"type": "module"`).
- **Formatting:** Match root `prettier.config.js` (`singleQuote: true`, `trailingComma: 'all'`, `printWidth: 100`, 2 spaces, LF line endings, final newline) and `.editorconfig`.
- **Linting:** Satisfy root `eslint.config.js` (`@eslint/js` recommended + `typescript-eslint` recommended). No `any`, no unused imports/variables, explicit `import type` for type-only imports.

## TypeScript conventions

- Prefer union string literals and `as const` arrays over TypeScript `enum` so values remain tree-shakable and JSON/runtime friendly.
- Export explicit public prop, emit, variant, size, and state types.
- Avoid non-null assertions (`!`) and unsafe casts (`as unknown as ...`).
- Guard every browser global access (`window`, `document`, `localStorage`, `HTMLElement`) for SSR safety.

## React conventions

- Use native React 18+ / 19-compatible idioms: `forwardRef` with explicit `displayName` so components work across both React 18 and React 19.
- Default `<button>` elements to `type="button"`.
- Prefer derived values over effect-driven state synchronization.
- Use `useId()` for accessible element IDs when callers do not supply an `id`.
- Keep compound subcomponents explicit and strongly typed.

## Vue 3 conventions

- Author native Vue 3 SFCs using `<script setup lang="ts">`.
- Use typed `withDefaults(defineProps<...>(), { ... })` and typed `defineEmits<...>()`.
- Use explicit `modelValue` / `update:modelValue` (or named `open` / `update:open` for Dialog) rather than `defineModel` where broader Vue 3 compatibility matters.
- Use `useId()` (Vue 3.5+) with an optional caller-supplied `id` prop; document the Vue 3.5 requirement in compatibility docs.
- Keep Vue 2 compatibility strictly out of Vue 3 SFCs.

## SCSS and CSS conventions

- Use `@use` / `@forward` Dart Sass module syntax, never deprecated `@import`.
- Consume semantic CSS custom properties (`var(--fu-*)`) instead of hardcoded colors/radii/shadows in component styles.
- Scope every rule under `.fu-*`; avoid `!important`, excessive nesting (max 3 levels), and global element resets.
- Never require Tailwind CSS or Sass in consumer runtime environments.

## Error handling and accessibility

- Never silently swallow unexpected errors.
- Handle disabled, loading, read-only, invalid, empty, and keyboard-only interaction states explicitly.
- Preserve native HTML semantics before adding ARIA attributes.

## Dependencies

- Minimize runtime dependencies. Do not add external packages for trivial helpers (such as class joining or basic focus helpers).
- Record any newly required or recommended dependency in documentation before assuming it is installed.
