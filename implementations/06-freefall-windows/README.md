# Freefall for Windows

- Upstream: https://github.com/voyager67/freefall-windows
- Uploaded snapshot: v0.5.0-beta.1 · MIT
- Uploaded archive: `freefall-windows-main(1).zip` · 468 files
- Audit: 414 source/config files annotated; 5,721 function/method and 484 class/type declarations detected.

## Core features

- Windows 10/11 desktop shell built with Rust/Tauri and a Python agent brain.
- Hands-free voice activity detection and speech-to-text provider routing.
- Fast local Windows/browser/editing/media commands.
- UI Automation, screen capture and mouse/keyboard input.
- Multi-step task queue, task decomposition and scratchpad.
- Floating listening/acting status pill and Stop control.
- Dry-run, Guide, Background and Drive modes documented upstream.
- Physical mouse/keyboard takeover and Escape emergency stop.
- Local Ollama option and cloud model providers.

## Execution map

Python package entrypoint: `freefall.cli:main`; Windows shell: `clients/windows-app/src-tauri/`; shared client/protocol code under `clients/`. The upstream README documents Python 3.11+, Rust 1.85+ MSVC and Visual Studio C++ Build Tools for source builds.

## Provenance and audit

This is described upstream as a community edition derived from `walidboulanouar/freefall`; preserve parent-project attribution. Companion ZIP contains the source audit catalogues and module-level comments. No binaries were executed.

**Status:** source ZIP prepared; source tree not yet committed to GitHub.
