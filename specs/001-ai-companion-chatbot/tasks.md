# Tasks: AI companion chatbot

## 📊 Implementation Status

**Phase 1: Setup (Shared Infrastructure)** - ✅ **COMPLETE** (8/8 tasks)

- All development infrastructure established and verified
- Test framework operational with 6 passing tests
- Build, lint, and type checking fully functional
- Security enhancements implemented

**Phase 2: Foundational (Blocking Prerequisites)** - 🔄 **NEXT** (0/12 tasks)

- Core infrastructure implementation required before user stories
- CLI entry point, data models, and service layer foundation

**Phase 3+: User Stories** - ⏳ **PENDING** (Phase 2 completion required)

**Input**: Design documents from `/specs/001-ai-companion-chatbot/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are included to satisfy constitution requirement FR-009 (regression tests + coverage gate).

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

- ## Format: `[ID] [P?] [Story] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US4, US2, US3)

Include exact file paths in descriptions

## Path Conventions

**Single project**: `src/`, `tests/` at repository root
Paths shown below follow the Single project structure from plan.md

## Phase 1: Setup (Shared Infrastructure) - ✅ COMPLETE

**Purpose**: Project initialization and basic structure  
**Status**: All tasks completed and verified ✅  
**Completed**: October 10, 2025

- [x] T001 Create package.json with TypeScript, pnpm, Vitest, ESLint, Prettier dependencies
- [x] T002 [P] Create tsconfig.json with strict mode and noImplicitAny enabled
- [x] T003 [P] Configure ESLint for TypeScript-aware rules (no any type allowed)
- [x] T004 [P] Configure Prettier with 2 spaces, no semicolons (semi: false)
- [x] T005 [P] Add Vitest configuration and coverage setup with c8 or vitest --coverage
- [x] T006 Create project directory structure: src/, src/cli/, src/models/, src/services/, tests/unit/, tests/integration/, tests/e2e/, tests/http/
- [x] T007 [P] Add pnpm scripts: lint, format, test, coverage:check (enforcing >=90% coverage)
- [x] T008 [P] Create .gitignore for Node.js, TypeScript, and local data files

**Additional Enhancements Completed:**

- ✅ Security enhancements (SECURITY.md, .nvmrc, enhanced .gitignore)
- ✅ Working test framework with 6 passing dummy tests
- ✅ Enhanced ESLint configuration with CLI-specific overrides
- ✅ Security-focused scripts (security:audit, security:check)
- ✅ All build, lint, and test scripts verified working

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T009 Create base CLI entry point in src/cli/index.ts with commander/yargs argument parsing
- [ ] T010 [P] Implement CLI flags: --demo, --model-backend <ollama|gemini> with environment variable support
- [ ] T011 [P] Create data directory initialization (~/.companion/data/) with proper permissions
- [ ] T012 [P] Implement base data model classes in src/models/: MemoryEntry, Message, ConversationSession, SearchResult, UserProfile
- [ ] T013 Create local JSON storage service in src/services/storage.ts for persistent data
- [ ] T014 [P] Create model backend abstraction in src/services/model-backend.ts with ollama/gemini adapters
- [ ] T015 [P] Implement terminal UX utilities in src/services/terminal-ux.ts: thinking animation, color support detection, accessibility fallback
- [ ] T016 [P] Add environment variable validation for COMPANION_GEMINI_API_KEY, COMPANION_MODEL_BACKEND, COMPANION_DEMO

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 4 - Terminal UX & Demo Mode (Priority: P1) 🎯 MVP

**Goal**: Provide deterministic demo mode and thinking animation for UX validation

**Independent Test**: Start companion with --demo flag, verify thinking animation displays and deterministic dummy response is returned

### Tests for User Story 4

**NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T017 [P] [US4] Unit test for demo mode flag parsing in tests/unit/test_cli_args.ts
- [ ] T018 [P] [US4] Integration test for demo response determinism in tests/integration/test_demo_mode.ts
- [ ] T019 [P] [US4] Unit test for thinking animation and accessibility fallback in tests/unit/test_terminal_ux.ts

### Implementation for User Story 4

- [ ] T020 [US4] Implement demo mode service in src/services/demo-mode.ts with deterministic responses
- [ ] T021 [US4] Implement thinking animation with @inquirer/prompts and chalk/yoctocolors in src/services/terminal-ux.ts
- [ ] T022 [US4] Add demo mode integration to CLI entry point in src/cli/index.ts
- [ ] T023 [US4] Add accessibility fallback for non-color terminals in terminal-ux service
- [ ] T024 [US4] Add startup parameter validation and error messages for invalid backends

### UX Testing Enhancement for User Story 4

- [ ] T065 [P] [US4] Add --scenario <name> flag to demo mode for scripted UX flows (conversation-flow, memory-operations, search-with-citations)
- [ ] T066 [P] [US4] Create E2E test scripts in tests/e2e/ using input pipes and output validation for automated UX testing
- [ ] T067 [P] [US4] Add programmatic test harness in tests/e2e/ux-test-harness.ts for automated UX validation without terminal interaction
- [ ] T068 [P] [US4] Add timing validation for thinking animations to ensure consistent UX performance across environments

**Checkpoint**: Demo mode fully functional - can validate UX without external dependencies

---

## Phase 4: User Story 1 - Conversational Q&A (Priority: P1)

**Goal**: Core conversational interface with memory storage and web search

**Independent Test**: Ask questions, verify answers with citations, store and recall memory entries

### Tests for User Story 1

- [ ] T025 [P] [US1] Unit test for memory storage operations in tests/unit/test_memory_service.ts
- [ ] T026 [P] [US1] Integration test for conversation flow with memory in tests/integration/test_conversation.ts
- [ ] T027 [P] [US1] Unit test for search result citation formatting in tests/unit/test_search_service.ts

### Implementation for User Story 1

- [ ] T028 [P] [US1] Create memory management service in src/services/memory.ts with CRUD operations
- [ ] T029 [P] [US1] Create web search service in src/services/search.ts with citation extraction
- [ ] T030 [US1] Implement conversation manager in src/services/conversation.ts coordinating memory and search
- [ ] T031 [US1] Integrate model backend calls for response generation in conversation manager
- [ ] T032 [US1] Add memory commands ("Remember X", recall functionality) to conversation flow
- [ ] T033 [US1] Add source citation formatting (1-3 URLs with titles) to search responses

**Checkpoint**: Basic Q&A with memory works independently

---

## Phase 5: User Story 2 - Memory Management (Priority: P2)

**Goal**: CLI commands for inspecting, updating, and deleting memory entries

**Independent Test**: Use memory management commands via CLI, verify persistence and display

### Tests for User Story 2

- [ ] T034 [P] [US2] Unit test for memory CLI commands in tests/unit/test_memory_commands.ts
- [ ] T035 [P] [US2] Integration test for memory export/import functionality in tests/integration/test_memory_export.ts

### Implementation for User Story 2

- [ ] T036 [P] [US2] Add memory list command with timestamp display to CLI
- [ ] T037 [P] [US2] Add memory delete command with confirmation prompts
- [ ] T038 [P] [US2] Add memory export command (JSON format)
- [ ] T039 [US2] Add memory update/edit functionality with interactive prompts
- [ ] T040 [US2] Add expiry date support for memory entries (ISO date format)
- [ ] T041 [US2] Add permanent memory marker functionality

**Checkpoint**: Memory management commands work independently

---

## Phase 6: User Story 3 - System Diagnostics & Offline Behavior (Priority: P3)

**Goal**: Graceful handling of network failures and diagnostic information

**Independent Test**: Simulate network loss, verify offline behavior and diagnostic output

### Tests for User Story 3

- [ ] T042 [P] [US3] Unit test for network failure detection in tests/unit/test_network_service.ts
- [ ] T043 [P] [US3] Integration test for offline conversation flow in tests/integration/test_offline_mode.ts

### Implementation for User Story 3

- [ ] T044 [P] [US3] Add network connectivity detection to search service
- [ ] T045 [P] [US3] Implement cached search results fallback in search service
- [ ] T046 [US3] Add diagnostic commands (logs, last-search summary) to CLI
- [ ] T047 [US3] Add explicit network failure notices to conversation responses
- [ ] T048 [US3] Add best-effort response generation when search unavailable

**Checkpoint**: All user stories work independently and handle failure modes

---

## Phase 7: Integration & Constitution Compliance

**Purpose**: Cross-cutting concerns and constitution gate validation

- [ ] T049 [P] Add comprehensive error handling and structured logging across all services
- [ ] T050 [P] Validate TypeScript strict mode compliance (no any types) across codebase
- [ ] T051 Run ESLint and fix all TypeScript-aware rule violations
- [ ] T052 Run Prettier formatting across all source files
- [ ] T053 Achieve >=90% test coverage and validate with pnpm coverage:check
- [ ] T054 [P] Add model backend health checks and startup validation
- [ ] T055 [P] Add configuration validation for all environment variables
- [ ] T056 [P] Performance optimization: ensure <3s response time for simple queries
- [ ] T063 [P] **[CONDITIONAL]** If HTTP APIs are implemented: Create .http files in tests/http/ directory per FR-010 constitution requirement
- [ ] T064 [P] **[CONDITIONAL]** If HTTP APIs are implemented: Add pnpm script to run .http tests and integrate with CI

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Final improvements and documentation

- [ ] T057 [P] Update quickstart.md with actual pnpm commands and examples
- [ ] T058 [P] Add comprehensive README.md with installation and usage instructions
- [ ] T059 [P] Add example conversation scripts for testing and demonstration
- [ ] T060 [P] Validate all acceptance scenarios from spec.md work end-to-end
- [ ] T061 Code cleanup and refactoring for maintainability
- [ ] T062 [P] Add shell completion scripts for CLI commands (optional)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phases 3-6)**: All depend on Foundational phase completion
  - User Story 4 (Demo Mode): Can start after Foundational - No dependencies on other stories
  - User Story 1 (Q&A): Can start after Foundational - No dependencies on other stories
  - User Story 2 (Memory Mgmt): Can start after Foundational - May integrate with US1 but independently testable
  - User Story 3 (Diagnostics): Can start after Foundational - May integrate with US1 but independently testable
- **Integration (Phase 7)**: Depends on desired user stories being complete
- **Polish (Phase 8)**: Depends on Integration phase completion

### User Story Dependencies

- **User Story 4 (P1)**: Independent - demo mode works without real backends
- **User Story 1 (P1)**: Independent - core Q&A functionality standalone
- **User Story 2 (P2)**: Independent - memory management works without conversation
- **User Story 3 (P3)**: Independent - diagnostics work without active conversation

### Within Each User Story

- Tests before implementation (TDD approach for constitution compliance)
- Models before services
- Services before CLI integration
- Core implementation before edge case handling

## Parallel Execution Examples

**After Foundational Phase Completes:**

**Option 1 - Sequential by Priority:**

1. Complete User Story 4 (Demo Mode)
2. Complete User Story 1 (Q&A)
3. Complete User Story 2 (Memory Management)
4. Complete User Story 3 (Diagnostics)

**Option 2 - Parallel Development (if team has multiple developers):**

- Developer A: User Story 4 + User Story 1
- Developer B: User Story 2 + User Story 3
- Merge and integrate after both tracks complete

**MVP Recommendation**: Implement User Story 4 + User Story 1 only for initial release (demo mode + basic Q&A with memory)

## Implementation Strategy

- **MVP First**: Focus on User Stories 4 + 1 for initial working demo
- **Independent Delivery**: Each user story can be deployed and tested independently
- **Constitution Gates**: All phases include constitution compliance checks (TypeScript strict, ESLint, Prettier, 90% coverage)
- **Test-Driven**: Tests written before implementation to ensure requirements are met
