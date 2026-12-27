# Project audit — Opendive (BOT-HARI-01)

- Upstream: https://github.com/BOT-HARI-01/opendive
- Version/source snapshot: package.json version 0.4.0.
- License in uploaded archive: **MIT**
- Total files: **234**
- Files with static audit comment headers: **189**
- Function/method declarations detected: **1,176**
- Class/type declarations detected: **159**

## What the project implements

TypeScript/Node/Electron real-time voice-and-screen agent, with a Kotlin Android mobile component. The desktop app streams changed screen frames and live voice to selected providers or local services, and executes desktop actions through native portal/platform adapters with a visible status beacon and control modes.

### Core features described by the uploaded source README and manifests

- Real-time voice and screen desktop agent
- Gemini Live, OpenAI Realtime, OpenRouter and local Whisper/provider paths documented
- Screen frame-change capture and live command lines
- Dry-run, Guide, Background and Drive control modes
- System tools for files, terminals, settings, windows, apps and clipboard described
- Dynamic-island/floating control bar and visible cursor beacon
- Local Qwen3-VL-4B runtime/llama.cpp path documented
- CLI and doctor commands; dedicated tests for targeting, kill-switch, model/voice/control and Windows bridge
- Kotlin/Gradle mobile companion code is present in the archive

## Entry points and execution flow

Electron main process built to dist/src/electron/main.js from src/electron/main.ts; CLI built from src/cli.ts. npm run build uses TypeScript then scripts/postbuild.mjs; npm start builds then runs scripts/start.mjs. Android source is under mobile/.

Node >=20. npm run build; npm start. Tests: npm test (builds before running test suite). Doctor: npm run doctor. Windows packaging: npm run dist:win.

### Project directory map

- `src/` — 75 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `mobile/` — 66 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `test/` — 31 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `docs/` — 14 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `site/` — 14 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `[root files]/` — 12 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `.github/` — 9 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `scripts/` — 9 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `native/` — 3 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `build/` — 1 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.

## Implementation inventory

- Top extensions: `.ts` (91), `.kt` (41), `.md` (19), `.xml` (13), `.js` (8), `.yml` (7), `.mjs` (7), `.css` (6), `.html` (6), `[no extension]` (5), `.jpg` (4), `.mp4` (4), `.kts` (4), `.json` (4), `.sh` (3)
- Comments were added to 189 readable source/configuration files. Each header records its relative path, inferred responsibility, detected declarations, detected imports and likely execution context.
- `FILE_AUDIT.md` lists every archive file, its size/type, inferred role, functions/classes, imports and whether a header comment was added.
- `FILE_AUDIT.csv` contains the same audit catalogue in machine-readable form.
- `FUNCTION_AUDIT.csv` lists every detected function/class/type declaration. For Python, it also includes parameter names, first-line docstrings, direct call names and counts of `await`, `return` and `raise` statements.

## Important limitations and risks

Crucial: README says GNOME Wayland on Ubuntu 24.04 is the validated backend; macOS and Windows builds are experimental. Do not classify as a proven Windows implementation. Screen/microphone may be sent to the selected cloud provider; inspect What leaves your computer and Safety sections.
- This is a static source review based on the uploaded ZIP, not a runtime test. No third-party code was executed during this audit.
- Symbol extraction is language-aware for Python (AST), and declaration/import scanning for JavaScript/TypeScript, Rust, C-family, Java/Kotlin/Swift, Go and scripts. Dynamic dispatch, reflection, generated bindings and runtime registration may not be fully represented.
- Added source comments are audit navigation notes; the sidecar audit catalogue contains the full static declaration/import inventory. They do not constitute verified line-by-line explanations of every algorithm.
- Binary media, bundled executables/archives, JSON/JSONL data, lockfiles and generated/vendored directories are catalogued but not modified.

## License and provenance

Keep the original upstream LICENSE file and every existing copyright/attribution notice. The top-level Personal-SkyDive repository license must not replace the terms of this project.

