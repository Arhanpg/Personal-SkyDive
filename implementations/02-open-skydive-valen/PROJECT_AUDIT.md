# Project audit — Open Skydive (Valen Team)

- Upstream: https://github.com/Valen-Team/open-skydive
- Version/source snapshot: ZIP/package.json version 0.6.5.
- License in uploaded archive: **Apache-2.0**
- Total files: **461**
- Files with static audit comment headers: **338**
- Function/method declarations detected: **3,032**
- Class/type declarations detected: **85**

## What the project implements

Electron desktop assistant for macOS, Windows and Linux that follows spoken or typed instructions, interprets screen content, points to UI controls, fills forms and coordinates work across apps. It provides local commands, offline speech recognition, optional local vision, hosted vision/live voice providers, per-action approval and an MCP server.

### Core features described by the uploaded source README and manifests

- Spoken and typed task instructions
- Screen understanding, on-screen annotations and pointer guidance
- Cross-application task execution and form filling
- Local commands and offline speech recognition
- Optional local vision model; hosted model providers including OpenAI/Gemini and other compatible providers
- Explicit Ask-always and approval control modes; Escape interruption
- Region/window scoped screen capture options described by upstream
- MCP server for Claude Code, Codex, Cursor and other clients
- Windows x64 installer documented; Windows SmartScreen warning expected because installer is unsigned

## Entry points and execution flow

Electron entrypoint: desktop/start.mjs (package main); MCP server: desktop/mcp.mjs; diagnostics: tools/doctor.mjs.

Requires Node.js >=22.12.0. npm start launches desktop app; npm test runs tests/*.test.mjs; npm run doctor performs setup checks; npm run mcp starts MCP server.

### Project directory map

- `tests/` — 132 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `docs/` — 108 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `desktop/` — 98 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `tools/` — 59 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `ui/` — 27 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `src/` — 17 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `[root files]/` — 7 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `assets/` — 7 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `.github/` — 2 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `scripts/` — 2 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `skills/` — 1 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `Casks/` — 1 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.

## Implementation inventory

- Top extensions: `.mjs` (307), `.mp4` (23), `.gif` (20), `.md` (20), `.json` (20), `.html` (14), `.jpg` (12), `.png` (5), `.svg` (4), `.excalidraw` (4), `.js` (4), `.cjs` (3), `.txt` (3), `.css` (3), `.yml` (2)
- Comments were added to 338 readable source/configuration files. Each header records its relative path, inferred responsibility, detected declarations, detected imports and likely execution context.
- `FILE_AUDIT.md` lists every archive file, its size/type, inferred role, functions/classes, imports and whether a header comment was added.
- `FILE_AUDIT.csv` contains the same audit catalogue in machine-readable form.
- `FUNCTION_AUDIT.csv` lists every detected function/class/type declaration. For Python, it also includes parameter names, first-line docstrings, direct call names and counts of `await`, `return` and `raise` statements.

## Important limitations and risks

Windows x64 installer is unsigned per README; verify release checksum. Cloud voice/screen providers may receive microphone audio, screenshots and transcripts. Read docs/models and privacy sections.
- This is a static source review based on the uploaded ZIP, not a runtime test. No third-party code was executed during this audit.
- Symbol extraction is language-aware for Python (AST), and declaration/import scanning for JavaScript/TypeScript, Rust, C-family, Java/Kotlin/Swift, Go and scripts. Dynamic dispatch, reflection, generated bindings and runtime registration may not be fully represented.
- Added source comments are audit navigation notes; the sidecar audit catalogue contains the full static declaration/import inventory. They do not constitute verified line-by-line explanations of every algorithm.
- Binary media, bundled executables/archives, JSON/JSONL data, lockfiles and generated/vendored directories are catalogued but not modified.

## License and provenance

Keep the original upstream LICENSE file and every existing copyright/attribution notice. The top-level Personal-SkyDive repository license must not replace the terms of this project.

