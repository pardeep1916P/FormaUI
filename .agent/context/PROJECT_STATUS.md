# Project status

| Area                                  | Status                    | Evidence or gap                                                            |
| ------------------------------------- | ------------------------- | -------------------------------------------------------------------------- |
| Design tokens and styles              | Implemented               | Compiles; contrast not audited                                             |
| React components (14)                 | Implemented               | Type-checked through the showcase; no behavior tests                       |
| Vue 3 components (14)                 | Implemented               | Used in the showcase; not type-checked, no behavior tests                  |
| Svelte 5, SolidJS, Angular components | Authored, unverified      | No toolchain installed for them                                            |
| CLI                                   | Implemented in repository | End-to-end tests pass; not packaged for use outside the repository         |
| npm packages                          | Built, private            | Export smoke tests pass; not published                                     |
| Documentation site                    | Implemented               | Builds and type-checks; no browser tests                                   |
| Browser and accessibility testing     | Not started               | `tests/visual`, `tests/compatibility`, `tests/contracts` hold READMEs only |
| Product requirements                  | Proposed                  | Not formally approved                                                      |
