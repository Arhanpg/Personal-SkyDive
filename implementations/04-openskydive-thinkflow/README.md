# openSkydive — ThinkFlowLab

- Upstream: https://github.com/ThinkFlowLab/openSkydive
- Uploaded snapshot: v0.3.2 · Apache-2.0
- Uploaded archive: `openSkydive-main.zip` · 1,017 files
- Audit: 805 source/config files annotated; 14,689 function/method and 1,268 class/type declarations detected.

## Core features

- Voice and text desktop instructions.
- Tauri/Rust desktop shell, TypeScript UI and Python bridge/backend.
- Screenshot and accessibility-tree targeting.
- Multi-step workflows and mid-task course correction.
- Act, Background, Guide and private/single-app modes described upstream.
- Pause/Stop/Escape and physical input takeover.
- Risk confirmations for consequential actions.
- Hosted providers, local Ollama/LM Studio and MCP clients.
- Windows x64 installer documented by upstream.

## Execution map

Tauri shell: `src-tauri/`; frontend: `src/`; Python bridge: `bridge/`. Root npm scripts handle frontend development/build/tests; Python bridge entrypoints are described in `bridge/pyproject.toml`; packaging uses `src-tauri/Cargo.toml`. Read `docs/building.md` and upstream setup notes before installing.

## Audit

The companion ZIP includes project/file/function audit catalogues and source comment headers. The 1,017-file count is from the uploaded ZIP, not the earlier online branch tree.

**Status:** source ZIP prepared; source tree not yet committed to GitHub.
