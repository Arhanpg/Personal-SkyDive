# ZeroDrag

- Upstream: https://github.com/GeekLuffy/ZeroDrag
- Uploaded snapshot: README release label v1.4.1 · MIT
- Uploaded archive: `ZeroDrag-main(1).zip` · 145 files
- Audit: 82 source/config files annotated; 1,173 function/method and 184 class/type declarations detected.

## Core features

- Native Rust desktop agent targeting Windows 11 and Linux x86_64.
- Push-to-talk or continuous voice with VAD and background speech recognition.
- Fast-path commands for apps, windows, media, screenshots and browser operations.
- Drive, Dry-Run and Guide execution modes.
- Request Review, Auto and Turbo approval levels described upstream.
- Accessibility/UI Automation and semantic element targeting.
- Background/private capture modes and excluded-app controls.
- Saved routines, per-app notes, custom aliases and usage/cost ledger.
- Model routing, local Ollama option, MCP server mode and sensitive-data/password redaction.

## Execution map

Rust workspace in root `Cargo.toml`; crates include `zerodrag-core`, `zerodrag-llm`, `zerodrag-win`, `zerodrag-ui`, `zerodrag-app` and test fixtures. Inspect upstream `README.md`, `ARCHITECTURE.md` and `SECURITY.md` before building.

## Platform qualification

The uploaded README targets Windows 11 and Linux x86_64. Do not assume Windows 10 support. The companion ZIP contains file/function inventories and source comment headers; no runtime test was performed.

**Status:** source ZIP prepared; source tree not yet committed to GitHub.
