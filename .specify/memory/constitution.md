<!--
Sync Impact Report (validation run: 2025-10-09)

Version change: 0.2.0 -> 0.3.0

Modified principles:
- III. Regression-Anchored Testing (clarified: mandated runner Vitest + API `.http` artifacts)

Added sections:
- Test runner and API test file requirements

Removed sections:
- None

Templates updated (status):
- ✅ .specify/templates/plan-template.md — Constitution Check and Vitest/.http guidance added
- ✅ .specify/templates/spec-template.md — Coverage and Vitest/.http guidance added
- ✅ .specify/templates/tasks-template.md — Coverage, Vitest, and API test task guidance added
- ⚠ .specify/templates/commands/*.md — Not all command files were present; review remaining command docs for agent-specific references

Validation results and notes:
- No unexplained bracket tokens remain in ` .specify/memory/constitution.md` except intentional TODO markers.
- Deferred placeholder: `TODO(RATIFICATION_DATE)` remains — please supply the original ratification date (ISO YYYY-MM-DD) or confirm adoption date to finalize.
- No `package.json` detected at repository root during earlier checks; therefore lint/test/tooling installation and execution are deferred until toolchain initialization.
- Coverage gate requirement documented; CI wiring and `coverage:check` job still required to be added to CI pipelines.

Follow-up actions (recommended):
1. Provide `RATIFICATION_DATE` to finalize the constitution header.
2. Initialize Node/TypeScript tooling (create `package.json`, `tsconfig.json`) and install dev dependencies (Vitest, ESLint, Prettier, coverage tool) so the coverage and lint gates can be enforced.
3. Add CI job `coverage` to run `pnpm run coverage:check` and fail builds when coverage < 90%.
4. Review `.specify/templates/commands/*.md` files and replace any agent-specific names or references if present.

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

Testing runner: Vitest

The official test runner for the repository is Vitest. All test suites (unit,
integration, contract) MUST be runnable via Vitest. Use Vitest's coverage
integration to produce coverage reports consumed by the coverage check script.

API tests: .http files

If a feature exposes HTTP APIs, the implementer MUST include a `.http` file
(or files) alongside the tests (convention: `tests/http/*.http` or
`tests/api/*.http`) that defines the requests used to validate the API. CI
must run these API tests (via a suitable runner invoked from the test script)
and include their results in the test reporting.

Coverage requirement

The project has a coverage objective: the codebase SHOULD aim for at least
90% line coverage. A coverage check script MUST be present and documented
 (for example `pnpm run coverage:check`), and CI MUST fail the build if coverage
falls below the configured threshold for changed modules or the repo-wide gate.

Rationale: Regression tests provide practical protection for existing behaviour
without mandating TDD workflow. Requiring a coverage gate encourages test
thoroughness and prevents silent regressions.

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
- Testing runner: Vitest is the required test runner. All test scripts and CI
  jobs MUST run Vitest for unit and integration tests.
- API tests: If the project exposes HTTP APIs, `.http` files MUST be provided
  in the repo (convention: `tests/http/*.http` or `tests/api/*.http`) that
  define API requests used by API tests. CI MUST include a step to execute
  these `.http` files and fail the build on API test failures.
- Coverage: A coverage measurement and enforcement script MUST be present
  (e.g., `pnpm run coverage:check`) and must use Vitest's coverage output or a
  compatible reporter. The repository's CI MUST include a coverage gate that
  enforces a minimum of 90% (repo-wide) or a defined per-module threshold for
  changed modules.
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

**Version**: 0.3.0 | **Ratified**: TODO(RATIFICATION_DATE): provide original adoption date | **Last Amended**: 2025-10-09
