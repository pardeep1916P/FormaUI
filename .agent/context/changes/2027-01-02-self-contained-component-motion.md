# Make component stylesheets carry their own motion rules

## Changed files

- `scripts/build/compile-styles.mjs`
- `registry/*/styles/*.css`, `packages/styles/css/components.css`, and `registry/generated/index.json` (regenerated)
- `tests/cli/cli.test.mjs`, `tests/integration/package-smoke.test.mjs`, `tests/helpers/motion.mjs`
- `.agent/` context and coding standards

## Requirements affected

- None.

## Work completed

- Component CSS referred to keyframes that only `formaui.css` defined, so components installed by the CLI or imported through `./styles/<component>.css` did not animate and ignored reduced motion. The style build now adds the keyframes each file uses and the reduced-motion rule.
- `components.css` now includes the shared base rules.
- The build fails when a component uses an undefined `ui-` keyframe.

## Validation performed

- The two new tests failed before the change and pass after it.
- Passed in an LF clone on Windows: every command in `ci-multiframework.yml`, with 11 of 11 tests.
- Checked a CLI-installed dialog and accordion stylesheet in a browser: the animations run.

## Remaining work

- Projects that already installed components need to run `formaui add <component>` again to receive the updated CSS.
