# Open Skydive — Valen Team

- Upstream: https://github.com/Valen-Team/open-skydive
- Uploaded snapshot: v0.6.5 · Apache-2.0
- Uploaded archive: `open-skydive-main.zip` · 461 files
- Audit: 338 source/config files annotated; 3,032 function/method and 85 class/type declarations detected.

## Core features

- Spoken and typed instructions for multi-app desktop tasks.
- Screen understanding, annotations, pointer guidance and form filling.
- Local deterministic commands and offline speech recognition.
- Optional local vision model and hosted OpenAI/Gemini-compatible providers.
- Screen/window or region scoping features described in upstream docs.
- Ask-always/per-action approvals, Escape interruption and takeover.
- MCP server for Claude Code, Codex, Cursor and compatible clients.
- Windows x64 installer documented; upstream marks the Windows installer unsigned.

## Execution map

Electron entrypoint: `desktop/start.mjs`; MCP server: `desktop/mcp.mjs`; diagnostic tool: `tools/doctor.mjs`. Node.js 22.12+ is documented for source builds. Check upstream `README.md`, `docs/install.md`, `docs/getting-started.md`, and `docs/mcp.md`.

## Audit

The companion source ZIP contains `PROJECT_AUDIT.md`, `FILE_AUDIT.md`, `FILE_AUDIT.csv`, and `FUNCTION_AUDIT.csv`, plus module-level source comments. It has not been built or run here.

**Status:** source ZIP prepared; source tree not yet committed to GitHub.
