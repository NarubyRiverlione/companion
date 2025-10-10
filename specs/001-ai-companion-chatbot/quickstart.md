# quickstart.md

This quickstart outlines how to run the AI companion in demo mode for UI
validation and in normal mode with Ollama as the default backend.

Prerequisites:

- Node.js (LTS)
- pnpm

Demo mode (no backends required):

1. Install dependencies: `pnpm install`
2. Start in demo mode: `pnpm start -- --demo`
3. Interact in the terminal. The assistant will show a 'thinking' animation and
   then print a deterministic dummy response for UI validation.

Normal mode (Ollama default):

1. Ensure Ollama is installed locally and accessible.
2. Start: `pnpm start`

Gemini mode (requires credentials):

1. Set `COMPANION_GEMINI_API_KEY` in the environment.
2. Start with Gemini: `COMPANION_MODEL_BACKEND=gemini pnpm start -- --model-backend gemini`
