# Project audit — localdive

- Upstream: https://github.com/EschatiaLabs/localdive
- Version/source snapshot: pyproject.toml version 0.2.5.
- License in uploaded archive: **Apache-2.0**
- Total files: **361**
- Files with static audit comment headers: **237**
- Function/method declarations detected: **4,280**
- Class/type declarations detected: **460**

## What the project implements

Python local-first desktop assistant for Windows, macOS and Linux. It combines local speech interaction, decision/action selection, screen understanding, cursor/annotation guidance and desktop input tools. Other AI agents can use local capabilities through MCP; an integration for Hermes Agent is included.

### Core features described by the uploaded source README and manifests

- Local-first voice interaction and on-screen transcript/replies
- Decision loop selects an action; optional brain model writes richer responses/text/speech
- Do mode: click, type, scroll, drag, open apps and keypresses
- Show-me mode: highlight/point and explain without clicking
- Local screen/input/voice tools exposed through MCP
- Hermes Agent integration
- Risky actions require confirmation unless explicitly overridden
- Dry-run mode; Stop/Escape/Ctrl+C interruption
- Windows/macOS/Linux support claimed in README

## Entry points and execution flow

Python package localdive; pyproject.toml console script: localdive = localdive.cli:main. A small npm wrapper is under npm/package.json.

Requires Python >=3.11. Install using the project README instructions; CLI entry is localdive. The npm wrapper exposes bin/localdive.js. Tests and optional models/engines are documented in README and docs.

### Project directory map

- `src/` — 120 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `tests/` — 100 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `docs/` — 60 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `integrations/` — 32 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `.github/` — 21 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `[root files]/` — 16 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `npm/` — 5 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `benchmarks/` — 4 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.
- `scripts/` — 3 files. Role inferred from directory and file names; consult FILE_AUDIT.md for path-by-path symbol/import inventory.

## Implementation inventory

- Top extensions: `.py` (203), `.md` (56), `.json` (28), `.yml` (19), `.png` (17), `.svg` (9), `[no extension]` (6), `.toml` (5), `.jsonl` (4), `.yaml` (4), `.html` (3), `.js` (2), `.cff` (1), `.webp` (1), `.ico` (1)
- Comments were added to 237 readable source/configuration files. Each header records its relative path, inferred responsibility, detected declarations, detected imports and likely execution context.
- `FILE_AUDIT.md` lists every archive file, its size/type, inferred role, functions/classes, imports and whether a header comment was added.
- `FILE_AUDIT.csv` contains the same audit catalogue in machine-readable form.
- `FUNCTION_AUDIT.csv` lists every detected function/class/type declaration. For Python, it also includes parameter names, first-line docstrings, direct call names and counts of `await`, `return` and `raise` statements.

## Important limitations and risks

Local-first does not by itself prove every model, speech, or optional integration is fully offline; verify provider selection, local endpoints and telemetry settings. Safety docs explicitly describe `--yolo`/`--allow-risky` overrides.
- This is a static source review based on the uploaded ZIP, not a runtime test. No third-party code was executed during this audit.
- Symbol extraction is language-aware for Python (AST), and declaration/import scanning for JavaScript/TypeScript, Rust, C-family, Java/Kotlin/Swift, Go and scripts. Dynamic dispatch, reflection, generated bindings and runtime registration may not be fully represented.
- Added source comments are audit navigation notes; the sidecar audit catalogue contains the full static declaration/import inventory. They do not constitute verified line-by-line explanations of every algorithm.
- Binary media, bundled executables/archives, JSON/JSONL data, lockfiles and generated/vendored directories are catalogued but not modified.

## License and provenance

Keep the original upstream LICENSE file and every existing copyright/attribution notice. The top-level Personal-SkyDive repository license must not replace the terms of this project.

