# Project audit — ZeroDrag

- Upstream: https://github.com/GeekLuffy/ZeroDrag
- Version/source snapshot: README labels release v1.4.1; confirm Cargo package versions from manifests when building.
- License in uploaded archive: **MIT**
- Total files: **145**
- Files with static audit comment headers: **82**
- Function/method declarations detected: **1,173**
- Class/type declarations detected: **184**

## What the project implements

Native Rust voice-and-screen desktop agent for Windows 11 and Linux x86_64. A multi-crate workspace separates core planning/state, model routing, Windows/Linux automation, UI and application runtime. It documents accessibility-aware actions, overlays, voice, fast local commands, MCP, model fallback and privacy/safety controls.

### Core features described by the uploaded source README and manifests

- Native Rust implementation targeting Windows 11 and Linux x86_64
- Push-to-talk or continuous voice capture with VAD and background STT
- Fast-path commands for apps, windows, media, screenshots and browser operations
- Drive, Dry-Run and Guide control modes
- Request Review/Auto/Turbo approval levels described upstream
- Accessibility/UI Automation and semantic targeting; Windows screen capture via DXGI/WGC claims
- Background mode, private capture and excluded apps
- Saved routines, per-app notes, custom aliases, usage/cost ledger
- Fast/smart model routing and local Ollama option
- MCP server mode and sensitive-data/password redaction

## Entry points and execution flow

Rust workspace in Cargo.toml; crates: zerodrag-core, zerodrag-llm, zerodrag-win, zerodrag-ui, zerodrag-app and zerodrag-test-fixture. Runtime app crate is zerodrag-app; Windows backend is zerodrag-win.

README documents Windows 11 binary release and a source build using cargo build/run. Inspect ARCHITECTURE.md and SECURITY.md before execution. Linux support uses separate desktop/accessibility dependencies.

### Project directory map

- `crates/` — 70 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `site/` — 49 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `[root files]/` — 9 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `ui/` — 7 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `.github/` — 5 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `assets/` — 5 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.

## Implementation inventory

- Top extensions: `.rs` (50), `.svg` (21), `.jpg` (16), `.css` (9), `.toml` (8), `.md` (7), `.json` (7), `.png` (4), `.py` (4), `.js` (4), `.yml` (3), `[no extension]` (3), `.html` (3), `.txt` (2), `.gif` (1)
- Comments were added to 82 readable source/configuration files. Each header records its relative path, inferred responsibility, detected declarations, detected imports and likely execution context.
- `FILE_AUDIT.md` lists every archive file, its size/type, inferred role, functions/classes, imports and whether a header comment was added.
- `FILE_AUDIT.csv` contains the same audit catalogue in machine-readable form.
- `FUNCTION_AUDIT.csv` lists every detected function/class/type declaration. For Python, it also includes parameter names, first-line docstrings, direct call names and counts of `await`, `return` and `raise` statements.

## Important limitations and risks

Windows 11 is the stated Windows target; do not assume Windows 10 support. Validate the Rust build and permissions on the target laptop. README safety/provider claims need live testing.
- This is a static source review based on the uploaded ZIP, not a runtime test. No third-party code was executed during this audit.
- Symbol extraction is language-aware for Python (AST), and declaration/import scanning for JavaScript/TypeScript, Rust, C-family, Java/Kotlin/Swift, Go and scripts. Dynamic dispatch, reflection, generated bindings and runtime registration may not be fully represented.
- Added source comments are audit navigation notes; the sidecar audit catalogue contains the full static declaration/import inventory. They do not constitute verified line-by-line explanations of every algorithm.
- Binary media, bundled executables/archives, JSON/JSONL data, lockfiles and generated/vendored directories are catalogued but not modified.

## License and provenance

Keep the original upstream LICENSE file and every existing copyright/attribution notice. The top-level Personal-SkyDive repository license must not replace the terms of this project.

