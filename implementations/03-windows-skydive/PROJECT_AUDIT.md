# Project audit — Windows Skydive

- Upstream: https://github.com/DollarAkshay/Windows-Skydive
- Version/source snapshot: ZIP root Cargo.toml version 0.2.3.
- License in uploaded archive: **MIT**
- Total files: **64**
- Files with static audit comment headers: **32**
- Function/method declarations detected: **216**
- Class/type declarations detected: **30**

## What the project implements

Windows-specific Rust/Tauri desktop control and MCP server. It exposes Windows Human Computer Use/accessibility capabilities to external AI agents over HTTP, including accessibility/UIA inspection, screenshots, mouse and keyboard input, desktop state, logging and visible activity/stop controls.

### Core features described by the uploaded source README and manifests

- Windows-native desktop integration
- Accessibility/UI Automation control and element discovery
- Screenshot capture and desktop observation
- Mouse and keyboard actions surfaced as MCP tools
- HTTP MCP server intended for connected AI agents over LAN/VPN
- Activity indicators and logs; explicit watch/stop interaction
- Optional browser/Chromium integration described in project docs

## Entry points and execution flow

Rust workspace root Cargo.toml and desktop/Cargo.toml; Windows desktop GUI in desktop crate; service/desktop core in src and desktop folders.

Inspect README.md and @docs/development.md first. Build from Windows x64 with Rust toolchain via cargo build; run the documented desktop/GUI target after reviewing permissions and network binding. Do not expose MCP HTTP service to an untrusted network.

### Project directory map

- `@docs/` — 15 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `[root files]/` — 11 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `extension/` — 11 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `desktop/` — 10 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `src/` — 9 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `tests/` — 3 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `ui/` — 3 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `bin/` — 1 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `.github/` — 1 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.

## Implementation inventory

- Top extensions: `.rs` (16), `.md` (11), `.png` (9), `.js` (4), `[no extension]` (3), `.html` (3), `.svg` (2), `.ps1` (2), `.toml` (2), `.ico` (2), `.json` (2), `.css` (2), `.yml` (1), `.gif` (1), `.zip` (1)
- Comments were added to 32 readable source/configuration files. Each header records its relative path, inferred responsibility, detected declarations, detected imports and likely execution context.
- `FILE_AUDIT.md` lists every archive file, its size/type, inferred role, functions/classes, imports and whether a header comment was added.
- `FILE_AUDIT.csv` contains the same audit catalogue in machine-readable form.
- `FUNCTION_AUDIT.csv` lists every detected function/class/type declaration. For Python, it also includes parameter names, first-line docstrings, direct call names and counts of `await`, `return` and `raise` statements.

## Important limitations and risks

This is a Windows control/MCP component, not a full standalone voice/model assistant. Its bundled bin/hcu.zip is a large binary dependency; inspect its provenance and network/listener defaults before use.
- This is a static source review based on the uploaded ZIP, not a runtime test. No third-party code was executed during this audit.
- Symbol extraction is language-aware for Python (AST), and declaration/import scanning for JavaScript/TypeScript, Rust, C-family, Java/Kotlin/Swift, Go and scripts. Dynamic dispatch, reflection, generated bindings and runtime registration may not be fully represented.
- Added source comments are audit navigation notes; the sidecar audit catalogue contains the full static declaration/import inventory. They do not constitute verified line-by-line explanations of every algorithm.
- Binary media, bundled executables/archives, JSON/JSONL data, lockfiles and generated/vendored directories are catalogued but not modified.

## License and provenance

Keep the original upstream LICENSE file and every existing copyright/attribution notice. The top-level Personal-SkyDive repository license must not replace the terms of this project.

