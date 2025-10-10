# research.md

Decision: Use TypeScript + pnpm + Vitest as primary dev toolchain

Rationale: Repository constitution mandates TypeScript-first, no `any`, ESLint and Prettier rules. `pnpm` is requested by the user for package management; it offers fast installs and monorepo friendliness if the project later expands.

Alternatives considered:

- npm: default Node package manager; accepted but slower installs and less monorepo-friendly than pnpm.
- yarn: similar to pnpm but user requested pnpm.

Decision: Demo mode and terminal UX

Rationale: The user requested a deterministic demo mode and a visible 'thinking' animation for UI validation. Demo mode avoids live backend dependencies and allows designers to run visual regression tests.

Decision: Model backends selection

Rationale: Support `ollama` and `gemini` with a CLI flag `--model-backend` and env var `COMPANION_MODEL_BACKEND`. Gemini credentials via `COMPANION_GEMINI_API_KEY` (recorded via /speckit.clarify). Ollama default avoids requiring cloud credentials.

Decision: CLI UX and startup flags

Rationale: Use standard CLI flags (e.g., `--demo`, `--model-backend <ollama|gemini>`), plus environment variables for CI-friendly configuration (`COMPANION_DEMO`, `COMPANION_MODEL_BACKEND`, `COMPANION_GEMINI_API_KEY`).

Security/Testing notes:

- Gemini API key must be treated as a secret; tests should mock external calls.
- Acceptance tests must verify both success and graceful failure when the env var is missing.

Next steps: Implement quickstart, data-model, and a small demo harness.

Decision: Interactive prompt and color libraries

Rationale: Use `@inquirer/prompts` for interactive CLI prompts (lightweight,
modern alternative to inquirer v6). For terminal color/animation semantics, use
`chalk` or `yoctocolors` as optional dependencies to render colorized text. The
spec requires an accessibility fallback, so color/animation must not be the
only signal.

Alternatives considered:

- `enquirer`: powerful, but `@inquirer/prompts` is requested and sufficient.
- `ora` for spinners: useful, but a simple text animation or timed prints are
  adequate for the demo harness.
