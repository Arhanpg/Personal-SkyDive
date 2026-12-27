# Project audit — openSkydive (ThinkFlowLab)

- Upstream: https://github.com/ThinkFlowLab/openSkydive
- Version/source snapshot: Root package.json 0.3.2; bridge is independently packaged as openskydive-bridge 0.3.2.
- License in uploaded archive: **Apache-2.0**
- Total files: **1017**
- Files with static audit comment headers: **805**
- Function/method declarations detected: **14,689**
- Class/type declarations detected: **1,268**

## What the project implements

Cross-platform desktop agent using a Tauri/Rust shell, TypeScript UI and Python bridge/backend components. It uses screenshot and accessibility information to plan and execute desktop tasks through multiple agent architectures, supports voice/text, local and hosted models, MCP clients, privacy-scoped modes and risk confirmations.

### Core features described by the uploaded source README and manifests

- Windows x64 desktop installer documented; macOS and Linux builds also described
- Voice and text task input
- Screen capture plus accessibility-tree targeting
- Long multi-step workflows and mid-task course correction
- Act, Background, Guide and private/single-app modes documented
- Pause/Stop/Escape and physical mouse/keyboard takeover behavior
- Risk confirmation before sending, deleting or paying
- Model choices include hosted providers and local Ollama/LM Studio
- MCP bridge for Claude Code, Codex, Cursor and compatible agents

## Entry points and execution flow

Tauri desktop shell under src-tauri; frontend under src; Python bridge under bridge (bridge/pyproject.toml exposes CLI scripts); root package.json provides Vite, TypeScript, Vitest and Tauri commands.

Inspect README and docs/building.md. Root npm run dev/build/test/typecheck controls frontend; Python bridge setup is defined in bridge/pyproject.toml; Tauri packaging uses the Rust manifest in src-tauri/Cargo.toml. Windows runtime requirements are listed in the README/setup guide.

### Project directory map

- `bridge/` — 419 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `qa/` — 138 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `scripts/` — 113 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `tests/` — 90 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `src-tauri/` — 89 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `src/` — 68 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `assets/` — 23 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `docs/` — 22 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `[root files]/` — 16 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `public/` — 15 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `.github/` — 12 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `brand/` — 10 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `protocol/` — 2 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.

## Implementation inventory

- Top extensions: `.py` (509), `.ts` (155), `.rs` (57), `.patch` (41), `.md` (39), `.png` (31), `.sh` (26), `.json` (22), `.txt` (20), `.html` (18), `.svg` (17), `.mjs` (12), `.gif` (11), `.yml` (9), `[no extension]` (8)
- Comments were added to 805 readable source/configuration files. Each header records its relative path, inferred responsibility, detected declarations, detected imports and likely execution context.
- `FILE_AUDIT.md` lists every archive file, its size/type, inferred role, functions/classes, imports and whether a header comment was added.
- `FILE_AUDIT.csv` contains the same audit catalogue in machine-readable form.
- `FUNCTION_AUDIT.csv` lists every detected function/class/type declaration. For Python, it also includes parameter names, first-line docstrings, direct call names and counts of `await`, `return` and `raise` statements.

## Important limitations and risks

README installer notes Windows support but also warns that some builds are unsigned. Python bridge and Rust/Tauri build are separate layers. Verify exact model routing and approval mode; local model mode does not automatically guarantee every speech/telemetry path is offline.
- This is a static source review based on the uploaded ZIP, not a runtime test. No third-party code was executed during this audit.
- Symbol extraction is language-aware for Python (AST), and declaration/import scanning for JavaScript/TypeScript, Rust, C-family, Java/Kotlin/Swift, Go and scripts. Dynamic dispatch, reflection, generated bindings and runtime registration may not be fully represented.
- Added source comments are audit navigation notes; the sidecar audit catalogue contains the full static declaration/import inventory. They do not constitute verified line-by-line explanations of every algorithm.
- Binary media, bundled executables/archives, JSON/JSONL data, lockfiles and generated/vendored directories are catalogued but not modified.

## License and provenance

Keep the original upstream LICENSE file and every existing copyright/attribution notice. The top-level Personal-SkyDive repository license must not replace the terms of this project.

