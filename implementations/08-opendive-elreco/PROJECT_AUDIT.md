# Project audit — OpenDive (elreco)

- Upstream: https://github.com/elreco/opendive
- Version/source snapshot: package.json version 1.11.6.
- License in uploaded archive: **MIT text with Opensky copyright notice**
- Total files: **592**
- Files with static audit comment headers: **312**
- Function/method declarations detected: **1,302**
- Class/type declarations detected: **103**

## What the project implements

Electron desktop agent for Windows, macOS and Linux that reads the active window, targets controls, clicks, switches apps and types responses from voice or text. It combines local deterministic commands with AI-driven multi-step tasks and documents ChatGPT/Codex, Gemini Live, Ollama and Whisper options.

### Core features described by the uploaded source README and manifests

- Windows/macOS/Linux desktop app; Microsoft Store link in README
- Voice or text task input; local deterministic commands
- Screen/window inspection and control targeting
- Click, type, scrolling, app switching and cross-app task workflows
- ChatGPT/Codex and Gemini Live model routes
- Ollama and Whisper offline mode documented
- MCP integration and browser/Cua Driver support
- Approval/verification flows and test commands for agent, browser, driver, MCP and window tasks

## Entry points and execution flow

Electron main process: app/main.js; CLI bin/opendive.cjs; start orchestration: scripts/start.js; Cua driver package helper: scripts/cua-package.js.

Node/Electron project. npm start runs scripts/start.js; npm test uses Node test runner; npm run check runs Prettier plus tests; npm run dist packages the desktop app.

### Project directory map

- `docs/` — 234 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `app/` — 112 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `test/` — 100 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `scripts/` — 51 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `demo/` — 34 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `.github/` — 19 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `packaging/` — 15 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `[root files]/` — 12 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `site/` — 9 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `assets/` — 5 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `bin/` — 1 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.

## Implementation inventory

- Top extensions: `.js` (230), `.md` (117), `.png` (40), `.html` (27), `.svg` (24), `.json` (23), `.jsonl` (21), `.css` (20), `.jpg` (16), `.yml` (11), `.vtt` (9), `.py` (8), `[no extension]` (7), `.cjs` (7), `.mp4` (7)
- Comments were added to 312 readable source/configuration files. Each header records its relative path, inferred responsibility, detected declarations, detected imports and likely execution context.
- `FILE_AUDIT.md` lists every archive file, its size/type, inferred role, functions/classes, imports and whether a header comment was added.
- `FILE_AUDIT.csv` contains the same audit catalogue in machine-readable form.
- `FUNCTION_AUDIT.csv` lists every detected function/class/type declaration. For Python, it also includes parameter names, first-line docstrings, direct call names and counts of `await`, `return` and `raise` statements.

## Important limitations and risks

The README identifies cross-platform Windows support and a Microsoft Store package. The ZIP's LICENSE text says copyright belongs to Saad Kamal and Opensky contributors while package metadata describes elreco/OpenDive; treat provenance as unresolved and preserve the exact LICENSE without relabeling it.
- This is a static source review based on the uploaded ZIP, not a runtime test. No third-party code was executed during this audit.
- Symbol extraction is language-aware for Python (AST), and declaration/import scanning for JavaScript/TypeScript, Rust, C-family, Java/Kotlin/Swift, Go and scripts. Dynamic dispatch, reflection, generated bindings and runtime registration may not be fully represented.
- Added source comments are audit navigation notes; the sidecar audit catalogue contains the full static declaration/import inventory. They do not constitute verified line-by-line explanations of every algorithm.
- Binary media, bundled executables/archives, JSON/JSONL data, lockfiles and generated/vendored directories are catalogued but not modified.

## License and provenance

Keep the original upstream LICENSE file and every existing copyright/attribution notice. The top-level Personal-SkyDive repository license must not replace the terms of this project.

**Provenance warning:** The uploaded LICENSE text names Saad Kamal and Opensky contributors, even though this archive's README/package metadata identifies the project as OpenDive by elreco. This discrepancy is preserved and flagged for human/legal review; do not remove or rewrite the notice.
