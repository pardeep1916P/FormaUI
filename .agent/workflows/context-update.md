# Update project context

1. Re-check the facts you are about to write against source or command output from this session.
2. Update only the files the change affects:

   | Changed                                       | Update                                                            |
   | --------------------------------------------- | ----------------------------------------------------------------- |
   | What exists or works                          | `CURRENT_STATE.md`, `PROJECT_STATUS.md`                           |
   | Component or framework coverage               | `COMPONENT_STATUS.md`                                             |
   | Packages, data flow, deployment               | `ARCHITECTURE_SNAPSHOT.md`, `DEPLOYMENT.md`                       |
   | A rule, API convention, token, or motion rule | `../instructions/coding-standards.md`                             |
   | A defect or limitation found or fixed         | `KNOWN_ISSUES.md`                                                 |
   | Work started, finished, or unblocked          | `ACTIVE_TASKS.md`, `NEXT_STEPS.md`                                |
   | A consequential choice                        | A numbered record in `decisions/`, listed in `decisions/INDEX.md` |

3. Add `changes/YYYY-MM-DD-short-description.md` with the headings Changed files, Requirements affected, Work completed, Validation performed, and Remaining work. Leave earlier records as they were written.
4. Delete statements that stopped being true; do not append a correction beneath them.
5. Run `pnpm validate:context` and commit the context with the change it describes.
