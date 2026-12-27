# Project audit — Opensky

- Upstream: https://github.com/saadkamal/opensky
- Version/source snapshot: ZIP/package.json version 0.9.16.
- License in uploaded archive: **MIT**
- Total files: **671**
- Files with static audit comment headers: **347**
- Function/method declarations detected: **2,261**
- Class/type declarations detected: **146**

## What the project implements

Electron desktop agent for macOS, Windows and Linux. It accepts typed or spoken natural-language tasks, interprets the current desktop, opens apps, points to controls, clicks, scrolls and types across windows. It supports hosted providers and documented on-device speech/vision/model modes, local deterministic commands, browser interactions, approval prompts and saved workflows.

### Core features described by the uploaded source README and manifests

- Natural-language tasks by voice or text
- Cross-window app launching and navigation
- Screen-aware control targeting, labels, pointer highlights and click/type/scroll actions
- Local commands and saved/replayed workflows
- Browser task helpers
- Hosted provider connections and self-hosted/OpenAI-compatible endpoints
- Local speech recognition and local vision/LLM options
- Risk-based confirmations, Stop/Escape, and user takeover behavior
- Windows x64 installer documented by upstream

## Entry points and execution flow

Electron main process: app/main.js; command-line tool: bin/opensky-cli.js; startup script: scripts/start.js.

npm install; npm run servers (downloads/configures speech, local LLM and Windows helper components); npm start. Tests: npm test. Packaging: npm run dist.

### Project directory map

- `docs/` — 169 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `app/` — 126 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `test/` — 117 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `design/` — 116 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `scripts/` — 73 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `demo/` — 29 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `[root files]/` — 19 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `.github/` — 14 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `packaging/` — 4 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `assets/` — 3 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `bin/` — 1 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.

## Implementation inventory

- Top extensions: `.js` (285), `.jpg` (125), `.md` (105), `.png` (23), `.jsonl` (21), `.json` (15), `.html` (13), `.css` (12), `.yml` (11), `.py` (11), `.svg` (9), `[no extension]` (8), `.mp4` (5), `.vtt` (5), `.sh` (4)
- Comments were added to 347 readable source/configuration files. Each header records its relative path, inferred responsibility, detected declarations, detected imports and likely execution context.
- `FILE_AUDIT.md` lists every archive file, its size/type, inferred role, functions/classes, imports and whether a header comment was added.
- `FILE_AUDIT.csv` contains the same audit catalogue in machine-readable form.
- `FUNCTION_AUDIT.csv` lists every detected function/class/type declaration. For Python, it also includes parameter names, first-line docstrings, direct call names and counts of `await`, `return` and `raise` statements.

## Important limitations and risks

README documents Windows x64 release installers and local mode. Provider/audio/screen privacy varies by mode; inspect SECURITY.md and settings before enabling microphone or screen sharing.
- This is a static source review based on the uploaded ZIP, not a runtime test. No third-party code was executed during this audit.
- Symbol extraction is language-aware for Python (AST), and declaration/import scanning for JavaScript/TypeScript, Rust, C-family, Java/Kotlin/Swift, Go and scripts. Dynamic dispatch, reflection, generated bindings and runtime registration may not be fully represented.
- Added source comments are audit navigation notes; the sidecar audit catalogue contains the full static declaration/import inventory. They do not constitute verified line-by-line explanations of every algorithm.
- Binary media, bundled executables/archives, JSON/JSONL data, lockfiles and generated/vendored directories are catalogued but not modified.

## License and provenance

Keep the original upstream LICENSE file and every existing copyright/attribution notice. The top-level Personal-SkyDive repository license must not replace the terms of this project.

