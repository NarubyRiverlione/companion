# Implementation Plan: AI Companion Chatbot

**Branch**: `001-ai-companion-implementation` | **Date**: October 10, 2025 | **Spec**: [spec.md](spec.md)  
**Input**: Feature specification from `/specs/001-ai-companion-chatbot/spec.md`

## 📊 Implementation Status

**Phase 1: Development Infrastructure** - ✅ **COMPLETE** (October 10, 2025)
- All constitution requirements satisfied
- TypeScript strict mode, ESLint, Prettier configured  
- Vitest test framework with coverage enforcement
- Project structure and security enhancements in place

**Phase 2: Core Infrastructure** - 🔄 **NEXT**
- CLI foundation and command parsing
- Data models and service layer
- Basic AI integration setup

## Summary

The feature implements a terminal-first AI companion with long-term local
memory, live web search, and selectable model backends (default: Ollama). A
deterministic demo mode and a visible terminal "thinking" animation are
required for UX validation. The technical approach favors a small TypeScript
CLI app using `pnpm` for package management, `Vitest` for tests, ESLint and
Prettier for code quality, and environment variables for operator-facing
configuration.

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: TypeScript (Node.js LTS, e.g., 18.x or 20.x)
**Primary Dependencies**: `pnpm`, `typescript`, `vitest`, `eslint` (TypeScript), `prettier`, `@inquirer/prompts` for CLI prompts, optional `chalk` or `yoctocolors` for colorization/animation, `commander` or `yargs` for CLI parsing, optional `ollama` client integration, optional Gemini client adapter.
**Storage**: Local file-based storage (JSON or lightweight embedded DB like `better-sqlite3` if needed). Start with simple JSON files under `~/.companion/data/`.
**Testing**: Vitest for unit and integration tests; `coverage` tooling via `c8` or `vitest --coverage` with coverage:check script.
**Target Platform**: Desktop (macOS, Linux). Initial development on macOS (user environment); ensure POSIX compatibility.
**Project Type**: Single project - CLI-first TypeScript package with `src/`, `cli/`, and `tests/`.
**Performance Goals**: No strict high-throughput goals for MVP; aim for sub-3s median response time for simple queries when using local models or cached results.
**Constraints**: Must run offline for demo mode; model backends may be unavailable in some environments (handle gracefully).
**Scale/Scope**: Single-user local deployment initially.

## Constitution Check - ✅ PASSED

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._  
**Status**: ✅ **ALL REQUIREMENTS SATISFIED** (October 10, 2025)

The following gates are enforced from the repository constitution and have been
verified and implemented:

- ✅ **Language**: TypeScript with `tsconfig.json` strict mode and `noImplicitAny` enabled
- ✅ **No `any` type**: ESLint rule `@typescript-eslint/no-explicit-any: 'error'` enforced
- ✅ **Linting**: ESLint (TypeScript-aware) configured with recommended + type-checked rules  
- ✅ **Formatting**: Prettier configured (2 spaces, no semicolons)
- ✅ **Tests**: Vitest configured for unit, integration, and E2E tests
  cross-module behaviour MUST exist for all non-trivial features. Tests MUST
  pass in CI.
- CI / Local Hooks: Linter and tests MUST be runnable locally and included in
  CI checks / pre-commit hooks.

- Testing runner: The repository uses Vitest as the standard test runner. Plans
  MUST document the Vitest commands used (e.g., `pnpm test`, `pnpm test:watch`).
- API tests: If the feature provides HTTP APIs, include `.http` file(s) that
  define the test requests. Plans MUST document where these `.http` files live
  and how CI will execute them (e.g., via a runner or test harness).
- Coverage: A coverage measurement and enforcement script MUST be present
  (for example `pnpm coverage:check`). Plans SHOULD state the command(s)
  to run coverage and the threshold (project default is 90%). CI MUST include
  a coverage gate for the feature or repository as appropriate.

✅ **GATE CONFIRMATION**: All gates satisfied with pnpm-based commands documented below.

Suggested commands (pnpm):

- Install: `pnpm install`
- Lint: `pnpm lint` (runs type check and auto-fixes linting issues)
- Type check: `pnpm typecheck` (TypeScript type checking)
- Test: `pnpm test` (Vitest - single run)
- Test watch: `pnpm test:watch` (Vitest in watch mode)
- Coverage check: `pnpm coverage:check` (script to enforce >=90% coverage)
- E2E UX tests: `pnpm test:e2e` (scripted scenarios and programmatic harness)
- UX validation: `pnpm test:ux` (animation timing and terminal compatibility)

## Project Structure

### Documentation (this feature)

```
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

**Structure Decision**: Single project structure selected for this CLI-focused TypeScript application.

```
src/
├── models/      # Data model classes (UserProfile, MemoryEntry, etc.)
├── services/    # Business logic services (storage, search, model backends)
├── cli/         # CLI entry point and command handling
└── lib/         # Shared utilities and helpers

tests/
├── unit/        # Unit tests for individual modules
├── integration/ # Cross-module and external service tests
├── e2e/         # End-to-end UX tests with scripted scenarios and programmatic harness
├── contract/    # Contract tests for public interfaces
└── http/        # HTTP API tests (.http files) if APIs are implemented
```

This structure supports the TypeScript + pnpm + Vitest toolchain and enables
independent testing of user stories as specified in tasks.md.

## Testing Strategy

**UX Testing Approach**: Enhanced demo mode with scripted scenarios for efficient
terminal UX validation without external dependencies.

- **Demo Scenarios**: `companion --demo --scenario <name>` for testing specific user journeys
- **E2E Scripts**: Automated input/output validation using shell pipes and Vitest
- **Programmatic Harness**: API-driven testing for CI environments (`tests/e2e/ux-test-harness.ts`)
- **Animation Validation**: Timing and accessibility fallback testing for terminal UX

This approach maintains the single-project architecture while enabling comprehensive
UX testing across different terminal environments and usage patterns.

## Complexity Tracking

_Fill ONLY if Constitution Check has violations that must be justified_

| Violation                  | Why Needed         | Simpler Alternative Rejected Because |
| -------------------------- | ------------------ | ------------------------------------ |
| [e.g., 4th project]        | [current need]     | [why 3 projects insufficient]        |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient]  |
