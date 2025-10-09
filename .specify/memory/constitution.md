<!--
Sync Impact Report

Version change: 0.1.0 -> 0.2.0

Modified principles:
- III. Test-First (replaced) -> III. Regression-Anchored Testing

Added sections:
- Coverage & Regression Testing Requirements

Removed sections:
- None

Templates requiring updates:
- ✅ .specify/templates/plan-template.md (Constitution Check updated)
- ✅ .specify/templates/spec-template.md (coverage & regression guidance added)
- ✅ .specify/templates/tasks-template.md (coverage & tasks guidance added)
- ⚠ .specify/templates/commands/*.md (some command files may need review)

Follow-up TODOs:
- TODO(RATIFICATION_DATE): ratification date unknown; please provide original adoption date.
- ⚠ Verify CI wiring and add a coverage check job (e.g., `npm run coverage:check`).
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

### III. Regression-Anchored Testing

This repository is NOT a strict TDD project. Instead, every feature or
behavioural change MUST be anchored by regression tests that demonstrate the
expected behaviour and protect against future regressions. For non-trivial
work the author MUST include unit tests for logic and integration/contract
tests for cross-module or external interactions.

Additionally, the project has a coverage objective: the codebase SHOULD aim
for at least 90% line coverage. A coverage check script MUST be present and
documented (for example `npm run coverage:check`), and CI MUST fail the build
if coverage falls below the threshold for changed modules or the repo-wide
gate (as configured in CI).

Rationale: Regression tests provide practical protection for existing behaviour
without mandating TDD workflow. Requiring a coverage gate encourages test
thoroughness and prevents silent test regressions.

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
- Coverage: A coverage measurement and enforcement script MUST be present
  (e.g., `npm run coverage:check`). The repository's CI MUST include a
  coverage gate that enforces a minimum of 90% (repo-wide) or a defined
  per-module threshold for changed modules.
- CI / Local Hooks: Linter, coverage check, and tests MUST run in CI and via
  pre-commit hooks where practical.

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

**Version**: 0.2.0 | **Ratified**: TODO(RATIFICATION_DATE): provide original adoption date | **Last Amended**: 2025-10-09
