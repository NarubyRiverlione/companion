# Feature Specification: [FEATURE NAME]

**Feature Branch**: `[###-feature-name]`  
**Created**: [DATE]  
**Status**: Draft  
**Input**: User description: "$ARGUMENTS"

## User Scenarios & Testing _(mandatory)_

<!--
  IMPORTANT: User stories should be PRIORITIZED as user journeys ordered by importance.
  Each user story/journey must be INDEPENDENTLY TESTABLE - meaning if you implement just ONE of them,
  you should still have a viable MVP (Minimum Viable Product) that delivers value.

  Assign priorities (P1, P2, P3, etc.) to each story, where P1 is the most critical.
  Think of each story as a standalone slice of functionality that can be:
  - Developed independently
  - Tested independently
  - Deployed independently
  - Demonstrated to users independently
-->

### User Story 1 - [Brief Title] (Priority: P1)

[Describe this user journey in plain language]

**Why this priority**: [Explain the value and why it has this priority level]

**Independent Test**: [Describe how this can be tested independently - e.g., "Can be fully tested by [specific action] and delivers [specific value]"]

# Feature Specification: AI companion chatbot

**Feature Branch**: `001-ai-companion-chatbot`  
**Created**: 2025-10-10  
**Status**: Draft  
**Input**: User description: "AI companion chatbot: Terminal-based conversation only; no speech-to-text nor text-to-speech; long-term memory; can search the internet for latest information."

## Clarifications

### Session 2025-10-10

- Q: How should Gemini API credentials be provided? → A: A

  (Recorded: Gemini API credentials will be provided via an environment
  variable. See FR-011 acceptance criteria and Assumptions for details.)

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Conversational Q&A (Priority: P1)

A user interacts with the AI companion in the terminal to ask questions, get
answers, and have follow-up clarification. The assistant should respond in
plain text, cite sources for web-sourced facts, and update long-term memory
when the user asks it to remember something.

**Why this priority**: Core interaction. The product's primary value is the
ability to ask questions and receive accurate, up-to-date answers.

**Independent Test**: Run a set of scripted conversational flows where the
user asks for recent facts, personal preferences, and follow-ups; verify the
assistant returns an accurate answer, cites sources when information required
an internet search, and stores memory entries when requested.

**Acceptance Scenarios**:

1. **Given** the user asks for a factual item that is available online within
   the last 7 days, **When** the assistant performs its search, **Then** it
   returns a concise, accurate answer and lists the top 1–3 sources used.
2. **Given** the user tells the assistant "Remember X about me", **When** the
   user later asks for X, **Then** the assistant recalls the stored memory and
   uses it appropriately in responses.

---

### User Story 2 - Memory Management (Priority: P2)

The user can inspect, update, and delete long-term memory entries via
terminal commands. The assistant confirms actions to the user.

**Why this priority**: Memory is a core differentiator but must be safely
manageable by the user.

**Independent Test**: Add, list, update, and delete memory entries via the
CLI; verify results persist and reflect correctly in subsequent conversations.

**Acceptance Scenarios**:

1. **Given** the user adds a memory entry, **When** they list memories, **Then**
   the new entry appears with a timestamp.
2. **Given** the user deletes an entry, **When** they later query for that
   memory, **Then** the assistant no longer returns it.

---

### User Story 3 - System Diagnostics & Offline Behavior (Priority: P3)

The user may request diagnostics (logs, last-search summary) and the assistant
must gracefully handle absent internet connectivity by indicating the lack of
live search and offering cached or best-effort answers.

**Why this priority**: Operational clarity and graceful failure modes improve
reliability and trust.

**Independent Test**: Simulate network loss and verify responses contain a
clear notice that live search was unavailable and show cached or fallback
behaviour when possible.

**Acceptance Scenarios**:

1. **Given** the system cannot reach search endpoints, **When** the user asks
   for a recent fact, **Then** the assistant responds with an explicit notice
   that live search failed and provides the best cached data available.

---

### Edge Cases

- What happens when memory contains conflicting entries for the same topic?
- How to handle user requests that require private or sensitive data?
- How are ambiguous user queries disambiguated in a terminal-only UI?

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The system MUST provide a terminal (CLI) conversational
  interface: text in via stdin/commands and text out to stdout.
- **FR-002**: The system MUST maintain a long-term memory store of user-saved
  entries (keyed by user or session) that survive process restarts.
- **FR-003**: The system MUST support live internet search to fetch up-to-date
  information and include source citations in answers when used.
- **FR-004**: The system MUST allow users to list, update, export, and delete
  memory entries via CLI commands.
- **FR-005**: The system MUST present clear notices when live search is
  unavailable and fall back to cached or best-effort responses.
- **FR-006**: The system MUST include privacy controls and a documented data
  retention policy for long-term memory. Default retention behavior: memory
  entries are retained until the user explicitly deletes them (infinite by
  default). The system MUST provide per-entry controls to mark an entry as
  permanent or to set an expiry timestamp.

  - Acceptance criteria:
    1. Users can delete individual memory entries via CLI and the entry is no
       longer available in subsequent queries (tested across 100 trials).
    2. Users can mark an entry as `permanent`; the system preserves such
       entries unless explicitly deleted.
    3. Users can set an expiry (ISO date) when creating/updating an entry and
       the system purges expired entries on a configurable schedule.

- **FR-007**: The system MUST restrict internet search sources according to
  project policy. Default behavior: the assistant uses open web search by
  default and must include source citations for all web-derived facts. The
  system MUST allow operators to configure a curated list of preferred/vetted
  sources which the ranking algorithm can boost.

  - Acceptance criteria:
    1. Web-derived answers include 1–3 source citations with URLs.
    2. System configuration allows adding/removing curated sources and tests
       demonstrate that curated sources are ranked higher when present.

- **FR-008**: The system MUST define user identity model for memory scoping.
  Default: single-user local deployment (memory scoped to local installation
  / local user). The system MUST document the option to enable a multi-user
  mode later; however, initial acceptance tests assume single-user scoping.

  - Acceptance criteria:
    1. Memory entries are scoped to the local installation and visible to the
       local user only.
    2. Documentation includes guidance on enabling multi-user mode and the
       implications for auth and isolation.
- **FR-009**: The project MUST include regression tests that anchor feature
  behaviour and enforce a coverage gate; test scripts and a documented
  coverage-checking command MUST be part of repository tooling as required by
  the constitution.
- **FR-010**: If any HTTP APIs are provided (administration, metrics, or remote
  access), the implementer MUST include `.http` files to test them and document
  their location (convention: `tests/http/*.http`).

- **FR-011**: The system MUST support multiple model backends and provide a
  selectable startup parameter to choose the backend. Supported backends must
  include `ollama` and `gemini`. The default backend MUST be `ollama` when no
  selection is provided.

  - Acceptance criteria:
   1. Launching the companion with no explicit backend selection starts the
     system using the `ollama` backend by default (verified in start-up
     logs or a health command).
   2. The companion accepts an explicit startup parameter (CLI flag or
     equivalent) to select `gemini` and uses the Gemini API for inference
     when requested. Switching back to `ollama` via the parameter uses the
     Ollama backend.
   3. When a backend that requires external credentials or services is
     selected (e.g., Gemini), the system provides a clear, testable error
     message when required configuration is missing; acceptance tests must
     validate both successful startup (with mocked/available backend) and
     graceful failure when configuration is absent.
   4. The spec documents the startup parameter name and environment variable
     (example: `--model-backend <ollama|gemini>`; environment variable
     `COMPANION_MODEL_BACKEND` may be used to override defaults) as a
     configurable operator-facing detail.
  5. When `gemini` is selected, the system reads credentials from the
    environment variable `COMPANION_GEMINI_API_KEY`. Acceptance tests must
    validate behavior when the variable is present (successful calls with a
    mocked Gemini client) and when absent (clear error message and non-zero
    exit code).

### Key Entities _(include if feature involves data)_

- **UserProfile**: Identifier and metadata for the user (when multi-user support
  is required).
- **ConversationSession**: Time-bounded interaction context where messages and
  ephemeral state are stored.
- **MemoryEntry**: Long-term record {id, key, value, timestamp, metadata, expiry}.
- **SearchResult**: Captured search outputs and source citations used in answers.
- **Message**: Single user or assistant message record with timestamp and
  optional reference to memory or search results.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: In an automated sample of 50 recent-fact queries (facts
  published within the last 7 days), the assistant returns a correct answer
  with source citations in >= 85% of cases (measured by an adjudication
  script against authoritative sources).
- **SC-002**: Memory operations (create, read, update, delete) complete
  successfully and are reflected in subsequent conversations in 100% of
  scripted tests across 100 trials.
- **SC-003**: When live search is available, 95% of simple factual queries
  return within 3 seconds (measured end-to-end in CI synthetic tests).
- **SC-004**: Regression test suite coverage for core modules meets or exceeds
  90% line coverage as enforced by repository tooling.

## Assumptions

- The initial implementation targets a single-user terminal deployment; multi-user
  or hosted deployments are considered later unless the clarification for
  authentication indicates otherwise.
- Search functionality uses standard web search or curated sources as agreed
  (see clarification question).
- The system stores memory locally unless an external store is configured.

- The system reads Gemini API credentials from `COMPANION_GEMINI_API_KEY` in
  the environment when `gemini` backend is selected; CI and operator
  environments must set this variable for Gemini integration tests.

```

```
