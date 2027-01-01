# Architecture decisions

**Status: proposed**

## Purpose and scope

Require material architecture choices to be explicit and reviewable.

## Functional requirements

Record decision context, considered alternatives, selected option, consequences, status, and related requirements in an ADR under `.agent/context/decisions/`.

## Non-functional requirements and constraints

Do not describe a proposed direction as approved. Keep ADRs immutable after acceptance; supersede rather than silently rewrite accepted decisions.

## Dependencies and acceptance criteria

Index actual decisions in [`.agent/context/decisions/INDEX.md`](../../.agent/context/decisions/INDEX.md). Acceptance: consequential choices have an accepted record before dependent implementation. Open: what project review threshold approves an ADR?
