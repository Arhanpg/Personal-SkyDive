# Project audit — Jiwa

- Upstream: https://github.com/AryaBandhu/jiwa
- Version/source snapshot: package.json version 0.9.5.
- License in uploaded archive: **MIT with upstream attribution**
- Total files: **389**
- Files with static audit comment headers: **337**
- Function/method declarations detected: **1,661**
- Class/type declarations detected: **105**

## What the project implements

Electron voice assistant for Windows and macOS, with Hindi, English and Hinglish commands. It supports browsing, pointing/clicking, note-taking, window arrangement, background actions, screenshots and a confirmation workflow for Gmail drafts, with provider selection and local wake-word recognition.

### Core features described by the uploaded source README and manifests

- Hindi, English and Hinglish voice commands on Windows and macOS
- Browser navigation, tabs, scrolling, point/highlight and click
- Notepad notes and multi-window layout management
- Background window actions and screenshot capture
- Longer task planning modes (Auto/Fast/Plan)
- Gmail draft review/confirmation workflow documented
- Wake phrase recognition locally on Windows; optional cloud STT/model provider paths
- Keys stored using OS secure storage; approval settings and Escape stop behavior described
- Whisper/llama local server utilities and ML benchmark scripts present

## Entry points and execution flow

Electron main process: app/main.js; startup: scripts/start.js; optional ML benchmark: ml/benchmark.js; local server setup commands are in package.json.

Node/Electron project. npm start launches the desktop app; npm test runs Node tests (with reference-data pretest); npm run servers downloads/configures Whisper and llama services; npm run dist packages app.

### Project directory map

- `app/` — 164 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `test/` — 109 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `scripts/` — 65 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `media/` — 12 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `ml/` — 11 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `[root files]/` — 10 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `releases/` — 9 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `assets/` — 5 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `.github/` — 2 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `docs/` — 1 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `packaging/` — 1 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.

## Implementation inventory

- Top extensions: `.js` (302), `.md` (16), `.png` (14), `.css` (11), `.html` (10), `.ps1` (7), `.json` (7), `.py` (5), `.jpg` (5), `[no extension]` (4), `.svg` (3), `.yml` (1), `.gif` (1), `.txt` (1), `.plist` (1)
- Comments were added to 337 readable source/configuration files. Each header records its relative path, inferred responsibility, detected declarations, detected imports and likely execution context.
- `FILE_AUDIT.md` lists every archive file, its size/type, inferred role, functions/classes, imports and whether a header comment was added.
- `FILE_AUDIT.csv` contains the same audit catalogue in machine-readable form.
- `FUNCTION_AUDIT.csv` lists every detected function/class/type declaration. For Python, it also includes parameter names, first-line docstrings, direct call names and counts of `await`, `return` and `raise` statements.

## Important limitations and risks

The LICENSE includes both Jiwa and Saad Kamal/Opensky attribution; retain all attribution. The README says screen/audio may be sent to the selected provider during a session; do not assume fully offline behavior just because local wake-word or model utilities exist.
- This is a static source review based on the uploaded ZIP, not a runtime test. No third-party code was executed during this audit.
- Symbol extraction is language-aware for Python (AST), and declaration/import scanning for JavaScript/TypeScript, Rust, C-family, Java/Kotlin/Swift, Go and scripts. Dynamic dispatch, reflection, generated bindings and runtime registration may not be fully represented.
- Added source comments are audit navigation notes; the sidecar audit catalogue contains the full static declaration/import inventory. They do not constitute verified line-by-line explanations of every algorithm.
- Binary media, bundled executables/archives, JSON/JSONL data, lockfiles and generated/vendored directories are catalogued but not modified.

## License and provenance

Keep the original upstream LICENSE file and every existing copyright/attribution notice. The top-level Personal-SkyDive repository license must not replace the terms of this project.

**Attribution note:** The uploaded MIT license includes both Jiwa authorship attribution and Saad Kamal/Opensky contributor attribution. Preserve both.
