# Windows Skydive

- Upstream: https://github.com/DollarAkshay/Windows-Skydive
- Uploaded snapshot: v0.2.3 · MIT
- Uploaded archive: `Windows-Skydive-master.zip` · 64 files
- Audit: 32 source/config files annotated; 216 function/method and 30 class/type declarations detected.

## Core features

- Windows-native Rust/Tauri desktop integration.
- Windows accessibility and UI Automation element discovery.
- Screenshot capture and desktop observation.
- Mouse and keyboard actions exposed as tools for external AI agents.
- HTTP MCP service designed for connected agents over a LAN/VPN.
- Desktop activity indicators, logging and visible stop controls.
- Optional browser/Chromium integration documented upstream.

## Execution map

Rust workspace: root `Cargo.toml`; desktop UI in the `desktop` crate; control/service code under `src/` and `desktop/`. Inspect upstream `README.md` and `@docs/development.md`, then use the documented Cargo build/run target on Windows.

## Scope and safety

This is primarily a Windows desktop-control/MCP building block, not a self-contained voice-and-model assistant. Treat the HTTP control surface as sensitive: inspect binding/authentication before enabling it and do not expose it to an untrusted network. The ZIP contains a nested `bin/hcu.zip` with Windows executables and a DLL; these binaries were not executed.

## Audit

The companion ZIP contains the file/function inventories and module-level comments. No build or runtime test has been performed.

**Status:** source ZIP prepared; source tree not yet committed to GitHub.
