<!--
Sync Impact Report

Version change: UNSET -> 0.1.0

Modified principles:
- (new) I. TypeScript First
- (new) II. Library-First & Modular Code
- (new) III. Test-First (NON-NEGOTIABLE)
- (new) IV. Integration & Contract Testing
- (new) V. Observability, Versioning & Simplicity

Added sections:
- Technology & Tooling Constraints
- Development Workflow

Removed sections:
- None (template -> concrete)

Templates requiring updates:
- ✅ .specify/templates/plan-template.md (Constitution Check updated)
- ⚠ .specify/templates/spec-template.md (review for constraints)
- ⚠ .specify/templates/tasks-template.md (review for task categories)
- ⚠ .specify/templates/commands/*.md (some command files missing or need review)

Follow-up TODOs:
- TODO(RATIFICATION_DATE): ratification date unknown; please provide original adoption date.
- ⚠ Check for a runtime README.md and CI configs to ensure pre-commit/CI lint & test gates are wired.
-->

# companion Constitution

## Core Principles

### I. TypeScript First

The codebase MUST be written in TypeScript. Compiler strictness MUST be enabled
(`strict`, `noImplicitAny`, `strictNullChecks`) and the use of the `any` type is
forbidden except where a documented, timeboxed exception is approved by the
maintainers. Type definitions MUST be maintained for all public packages and
public API surfaces.

Rationale: Type safety reduces runtime errors, makes refactors safer, and
improves DX for contributors.

### II. Library-First & Modular Code

New functionality SHOULD be implemented as small, well-scoped modules or
libraries inside the repository (packages or src modules). Each module MUST be
independently testable and documented. Modules that are organizational-only or
without clear reuse rationale MUST be rejected in review.

Rationale: Modularity improves reuse, testing, and incremental delivery.

### III. Test-First (NON-NEGOTIABLE)

Tests MUST be written before implementation for all non-trivial behavior (TDD).
Every significant change MUST include tests demonstrating the desired
behaviour. Unit tests are required for library logic; contract and integration
tests are required for cross-module or external interactions.

Rationale: Tests define expected behaviour, reduce regressions, and serve as
living documentation.

### IV. Integration & Contract Testing

Areas that cross module boundaries, external services, or public contracts MUST
have integration or contract tests that run in CI. Contract tests MUST assert
backwards compatibility or document breaking changes and migration guidance.

Rationale: Integration/contract tests catch system-level regressions that unit
tests do not.

### V. Observability, Versioning & Simplicity

All services and libraries MUST emit structured logs and meaningful errors. Use
semantic versioning for public APIs. Keep APIs and implementations as simple as
possible; YAGNI applies. Breaking changes MUST follow the versioning and
migration rules in Governance.

Rationale: Observability helps debugging in production; versioning protects
consumers and simplifies upgrades.

## Technology & Tooling Constraints

The repository adopts the following constraints and tooling standards:

- Runtime: Node.js (LTS) for local development and server-side execution.
- Language: TypeScript (see Principle I). No `any` allowed except by approved
  exception.
- Linting: ESLint (latest stable) with TypeScript-aware rules is REQUIRED. A
  lint rule must forbid `any` and enforce the project's style rules.
- Formatting: Prettier configured with 2 spaces and no semicolons (semi: false).
- CI / Local Hooks: Linter and tests MUST run in CI and via pre-commit hooks.

## Development Workflow

- Pull requests MUST include: passing linter, passing tests, and a short
  rationale for non-trivial changes.
- Code reviews require at least one approver (two for major changes) and any
  API changes MUST include a migration plan.
- Commits that change public APIs MUST increment the constitution or release
  notes and be documented in changelogs where appropriate.

## Governance

Amendments to this constitution MUST be made via pull request. Each amendment
PR MUST include: the proposed text change, a summary of impact, and a
migration/compatibility plan if behaviour changes. Non-trivial governance
changes (new principles, removals, or redefinitions) require at least two
approvals from project maintainers and a documented migration path.

Versioning policy for the constitution and governance documents:

- MAJOR: Backwards-incompatible governance or principle removals/redefinitions.
- MINOR: New principle/section added or materially expanded guidance.
- PATCH: Clarifications, wording, typo fixes, and non-semantic refinements.

**Version**: 0.1.0 | **Ratified**: TODO(RATIFICATION_DATE): provide original adoption date | **Last Amended**: 2025-10-09
