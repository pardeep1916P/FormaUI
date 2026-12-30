# Architecture Decisions

**Status: proposed**

## Purpose and scope

Require material architecture choices to be explicit, reviewable, and traceable.

## Requirements

- Record every consequential decision as `.agent/context/decisions/NNNN-short-title.md` with: **Context**, **Problem**, **Options**, **Decision**, **Consequences**, **Status**, and **Date**.
- Index all records in [`.agent/context/decisions/INDEX.md`](../../.agent/context/decisions/INDEX.md).
- Do not present proposed ADRs or requirements as accepted decisions.
- Keep accepted ADRs immutable; supersede with a newer ADR rather than rewriting history silently.

## Open questions

- Maintainer approval quorum required to move an ADR from `proposed` to `accepted`.
