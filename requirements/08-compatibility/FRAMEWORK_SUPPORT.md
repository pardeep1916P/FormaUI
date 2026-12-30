# Framework support

**Status: proposed**

## Purpose and scope

Define the initial and potential framework support policy.

## Functional requirements

Target React and Vue 3 initially, with framework-native implementations. Any supported version range must be published and tested.

## Non-functional requirements and constraints

Vue 2, Angular, Svelte, and Web Components are future possibilities, not current targets. Do not claim support without compatibility evidence.

## Dependencies and acceptance criteria

See [build tools](BUILD_TOOL_SUPPORT.md), [SSR](SSR_AND_HYDRATION.md), and [browser support](BROWSER_SUPPORT.md). Acceptance: each release states supported versions and tested environments. Open: which framework versions define the first compatibility matrix?
