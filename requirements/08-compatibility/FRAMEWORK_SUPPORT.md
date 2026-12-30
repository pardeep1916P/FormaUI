# Framework Support

**Status: proposed**

## Initial targets

| Framework | Target range                                        | Notes                                                                                       |
| --------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| **React** | 18.x / 19.x (untested; showcase pinned to `19.3.1`) | Uses `forwardRef` and `useId()` for React 18 & 19 compatibility.                            |
| **Vue 3** | 3.5+ (untested; showcase pinned to `3.5.48`)        | Uses `<script setup lang="ts">`, typed props/emits, `modelValue`, and `useId()` (Vue 3.5+). |

## Deferred / out of scope

- Vue 2 (must remain completely separate from `vue3/` if ever explored)
- Angular, Svelte, Web Components

## Constraints

Do not claim tested compatibility for any framework version until compatibility tests execute and pass.

## Related documents

- [Build tool support](BUILD_TOOL_SUPPORT.md)
- [SSR and hydration](SSR_AND_HYDRATION.md)
- [Browser support](BROWSER_SUPPORT.md)
