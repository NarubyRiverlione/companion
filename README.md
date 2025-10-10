# Companion

AI companion chatbot with terminal interface, long-term memory, and web search capabilities.

## � Project Status

**Phase 1: Development Infrastructure** - ✅ **COMPLETE**

- All development tooling configured and verified
- TypeScript, ESLint, Prettier, Vitest fully operational
- Test framework with 6 passing tests
- Security enhancements implemented

**Phase 2: Core Infrastructure** - 🔄 **IN PROGRESS**

- CLI entry point and command parsing
- Data models and service layer foundation
- Basic AI integration setup

## �🚀 Quick Start

```bash
# Install dependencies
pnpm install

# Run in development mode
pnpm dev

# Build for production
pnpm build && pnpm start

# Run with demo mode
pnpm dev --demo

# Run with Gemini backend
COMPANION_GEMINI_API_KEY=your_key pnpm dev --model-backend gemini
```

## 🛠️ Development

```bash
# Type checking
pnpm typecheck

# Linting & Type Checking
pnpm lint              # Run type check and auto-fix linting issues
pnpm lint:fix          # Auto-fix linting issues only
pnpm lint:check        # Check linting issues without fixing
pnpm typecheck         # Run TypeScript type checking
pnpm typecheck:safe    # Run type checking (safe for empty directories)

# Testing
pnpm test              # Run all tests (single run)
pnpm test:watch        # Run tests in watch mode
pnpm test:ui           # Run tests with UI interface
pnpm test:coverage     # Run with coverage report
pnpm test:e2e          # Run E2E tests
pnpm test:ux           # Run UX validation tests
pnpm coverage:check    # Enforce 90% coverage threshold
```

## 📁 Project Structure

```
src/
├── cli/         # CLI entry point and command handling
├── models/      # Data model classes (UserProfile, MemoryEntry, etc.)
├── services/    # Business logic services (storage, search, model backends)
└── lib/         # Shared utilities and helpers

tests/
├── unit/        # Unit tests for individual modules
├── integration/ # Cross-module and external service tests
├── e2e/         # End-to-end UX tests with scripted scenarios
└── http/        # HTTP API tests (.http files) if APIs are implemented
```

## 🎯 Features

- **Terminal Interface**: Clean CLI with thinking animations and color support
- **Demo Mode**: Deterministic responses for UX testing (`--demo`)
- **Model Backends**: Ollama (default) or Gemini API (`--model-backend`)
- **Long-term Memory**: Local JSON storage with CRUD operations
- **Web Search**: Internet search with source citations
- **Offline Mode**: Graceful degradation when network unavailable

## 🔧 Configuration

- `COMPANION_MODEL_BACKEND`: ollama | gemini (default: ollama)
- `COMPANION_GEMINI_API_KEY`: Required when using Gemini backend
- `COMPANION_DEMO`: Enable demo mode (default: false)

## 📋 Implementation Status

- [x] **Phase 1: Setup** - Project initialization and tooling
- [ ] **Phase 2: Foundation** - Core infrastructure and CLI entry
- [ ] **Phase 3: Terminal UX** - Demo mode and thinking animations
- [ ] **Phase 4: Conversational Q&A** - Core chat functionality
- [ ] **Phase 5: Memory Management** - CLI commands for memory CRUD
- [ ] **Phase 6: Diagnostics** - Offline behavior and system info
- [ ] **Phase 7: Integration** - Constitution compliance and polish
- [ ] **Phase 8: Polish** - Documentation and final validation

## 🧪 Testing Strategy

The project uses a comprehensive testing approach:

- **Unit Tests**: Individual module testing with Vitest
- **Integration Tests**: Cross-module interaction testing
- **E2E Tests**: Complete user flow validation with scripted scenarios
- **UX Tests**: Terminal animation and accessibility testing
- **Coverage Gate**: 90% minimum coverage enforced in CI

## 📄 License

MIT
