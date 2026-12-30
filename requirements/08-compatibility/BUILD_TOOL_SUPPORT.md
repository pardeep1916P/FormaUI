# Build tool support

**Status: proposed**

## Purpose and scope

Specify consumer build-tool compatibility and the validation policy.

## Functional requirements

Document tested TypeScript, bundler, CSS, and package-manager integration for each framework and package.

## Non-functional requirements and constraints

Avoid claiming universal compatibility. Do not add a build tool solely for an unvalidated matrix.

## Dependencies and acceptance criteria

See [framework support](FRAMEWORK_SUPPORT.md) and [testing strategy](../09-quality/TESTING_STRATEGY.md). Acceptance: documented combinations are exercised by compatibility checks. Open: which bundlers and package managers are release blockers?
