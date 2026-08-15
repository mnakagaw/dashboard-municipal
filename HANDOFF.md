# PC handoff — 2026-08-15

This branch captures the current municipal/territorial dashboard refinements.

## Current state

- Map rendering, selection controls, education display, export rendering, data helpers, and municipal loading logic contain local improvements.
- The legacy narrative endpoint now reads `OPENAI_API_KEY` from the server environment; no API key belongs in Git.
- Continue from branch `agent/pc-handoff-2026-08-15`.

## Restore

```bash
git clone https://github.com/mnakagaw/dashboard-municipal.git
cd dashboard-municipal
git switch agent/pc-handoff-2026-08-15
npm ci
npm test
```

