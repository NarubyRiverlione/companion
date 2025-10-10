# companion Development Guidelines

Auto-generated from all feature plans. Last updated: 2025-10-10

## Active Technologies

- TypeScript (Node.js LTS, e.g., 18.x or 20.x) + `pnpm`, `typescript`, `vitest`, `eslint` (TypeScript), `prettier`, `@inquirer/prompts` for CLI prompts, optional `chalk` or `yoctocolors` for colorization/animation, `commander` or `yargs` for CLI parsing, optional `ollama` client integration, optional Gemini client adapter. (001-ai-companion-chatbot)

## Project Structure

```
src/
tests/
```

## Recent Changes

- **Phase 1 Complete** (October 10, 2025): All development infrastructure established
  - TypeScript strict mode configuration
  - Enhanced ESLint with TypeScript rules and CLI overrides  
  - Vitest test framework with coverage enforcement
  - Security enhancements (SECURITY.md, .nvmrc, enhanced .gitignore)
  - Working test suite with 6 passing tests verifying infrastructure
- 001-ai-companion-chatbot: Added TypeScript (Node.js LTS, e.g., 18.x or 20.x) + `pnpm`, `typescript`, `vitest`, `eslint` (TypeScript), `prettier`, `@inquirer/prompts` for CLI prompts, optional `chalk` or `yoctocolors` for colorization/animation, `commander` or `yargs` for CLI parsing, optional `ollama` client integration, optional Gemini client adapter.

## Commands

pnpm test
pnpm test:watch
pnpm lint
pnpm dev
pnpm build

## Code Style

TypeScript (Node.js LTS, e.g., 18.x or 20.x): Follow standard conventions

## Recent Changes

- 001-ai-companion-chatbot: Added TypeScript (Node.js LTS, e.g., 18.x or 20.x) + `pnpm`, `typescript`, `vitest`, `eslint` (TypeScript), `prettier`, `@inquirer/prompts` for CLI prompts, optional `chalk` or `yoctocolors` for colorization/animation, `commander` or `yargs` for CLI parsing, optional `ollama` client integration, optional Gemini client adapter.

<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->
