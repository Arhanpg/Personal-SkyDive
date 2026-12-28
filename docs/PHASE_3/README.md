# Phase 3 — native desktop shell and readiness bridge

**Status:** Initial native shell built successfully in Windows CI; manual Windows device acceptance remains pending.  
**Depends on:** Phase 2 shared UI and contracts.  
**Branch:** `phase3/native-desktop-shell` (stacked on `phase2/ux-system-interaction-prototype`).  
**Mainline integration:** [PR #15 — Phase 3 native Windows desktop shell integration](https://github.com/Arhanpg/Personal-SkyDive/pull/15) — open, not merged. PR #13 (Phase 2) and PR #14 (initial stacked Phase 3 implementation) have been merged into their recorded bases.

**Verified CI on commit `7d1b611afe9b8ba2f3446830d3e278fe7923831170fb5b7fd026299bb0f908ff`:** [Phase 3 Windows native run #24](https://github.com/Arhanpg/Personal-SkyDive/actions/runs/52382731576) passed the Tauri executable build, Rust formatting/tests/Clippy, security boundary and frontend builds. [Phase 1 contract matrix #75](https://github.com/Arhanpg/Personal-SkyDive/actions/runs/52382731553), [Phase 2 UI/browser #95](https://github.com/Arhanpg/Personal-SkyDive/actions/runs/52382731564) and [Phase 0 docs #56](https://github.com/Arhanpg/Personal-SkyDive/actions/runs/52382731574) also passed. Generated lockfiles are committed on the Phase 3 branch.
**Target:** Windows 10 1803+ / Windows 11, using the system WebView2 runtime.

## Goal

Move the desktop UI from a browser-only Vite shell into a native Tauri 2 application while keeping Rust as the authority for process lifecycle and native capability boundaries. The first native bridge is deliberately read-only: it tells the UI whether the Tauri shell is present and returns a small diagnostics snapshot.

## Delivered in this implementation slice

- Tauri 2.13.1 native application crate at `apps/desktop/src-tauri/`.
- Rust-owned startup, tray menu, restore/show/focus and explicit Quit lifecycle.
- Closing the main window hides it to the tray; the tray menu is the explicit application exit.
- Strict Content Security Policy, no global Tauri object and a single explicit window capability.
- A generated allow permission for exactly one command: `get_runtime_diagnostics`.
- Typed frontend bridge using `isTauri()` and `invoke()`, with runtime payload validation and sanitized error handling.
- Diagnostics UI reflects the Rust snapshot. Browser preview never calls native IPC.
- Windows GitHub Actions build/test gate with a release executable artifact; Node and Cargo lockfiles are generated and committed after the native gate passes.

## Trust and capability boundary

The command returns only product version, OS family, CPU architecture and explicit readiness markers. It does not return process names, window titles, file paths, device identifiers, screen pixels, clipboard contents, credentials or user data.

At this stage:
- Screen capture permission: `not_queried`.
- Accessibility/UI Automation permission: `not_queried`.
- Microphone permission: `not_queried`.
- Screen capture, accessibility, input, microphone and browser adapters: `not_implemented`.
- Local database: `not_initialized`.
- Native core network client: `not_initialized`.

No OS permission API is called, no permission dialog is opened and no capture, UI Automation, microphone, browser or input operation is available. A `not_queried` state must never be rendered as “granted”.

## Run on Windows

Prerequisites:
1. Windows 10 version 1803 or later, or Windows 11.
2. Microsoft Edge WebView2 Runtime.
3. Microsoft C++ Build Tools with the **Desktop development with C++** workload.
4. Node.js 26.13.0, pnpm 12.31.0 and Rust 1.101.0.

Install the workspace dependencies:

```powershell
pnpm install
```

Run the native desktop shell:

```powershell
pnpm desktop:native:dev
```

Build the Windows executable without creating an installer:

```powershell
pnpm desktop:native:build
```

The executable is produced at the Rust workspace target directory. Installer packaging, code signing, update distribution and release channels are not part of this initial Phase 3 slice.

## CI and evidence

The `Phase 3 native Windows shell` workflow:
- validates the existing shared contracts, toolchain pins and frontend;
- runs Rust formatting, tests and Clippy;
- builds the Tauri release executable with `--no-bundle`;
- uploads the executable and lockfile evidence;
- commits generated `Cargo.lock` / `pnpm-lock.yaml` after successful validation (both are present on the Phase 3 branch).

The previous Phase 2 CI remains applicable for the browser-rendered UI. A successful Tauri build proves compilation/linking; it does not replace manual testing of tray lifecycle, close-to-tray behavior, WebView2 compatibility, permission policy or Windows startup/exit paths.

## Documents

- [Native IPC and capability boundary](NATIVE_IPC_AND_CAPABILITIES.md)
- [Windows developer setup](DEVELOPER_SETUP.md)
- [Native shell test strategy](TEST_STRATEGY.md)
- [Phase 3 exit criteria](EXIT_CRITERIA.md)
