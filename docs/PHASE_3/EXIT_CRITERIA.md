# Phase 3 — exit criteria

## Native shell foundation

- [x] Tauri 2 stable versions are pinned (Rust crate 2.13.1, build tooling 2.8.1, CLI 2.13.1, JS API 2.13.0).
- [x] Tauri crate is integrated into the Rust workspace.
- [x] Rust owns startup, window-close-to-tray and explicit quit lifecycle.
- [x] System tray has Open and Quit actions and a left-click restore path.
- [x] Tauri config uses a strict local-only CSP and disables the global Tauri object.
- [x] A single native command is registered and ACL generation is constrained to that command.
- [x] The desktop entrypoint uses a typed bridge and does not invoke native APIs in browser preview.
- [x] Diagnostics distinguish not queried, not implemented and not initialized states.
- [x] Permission, adapter and local storage state are not represented as granted/ready.
- [x] Rust diagnostics tests cover the no-false-grant invariants.

## Automated release gates

- [x] Workspace `Cargo.lock` and `pnpm-lock.yaml` regenerated, frozen-install validated and committed to the Phase 3 branch by CI.
- [x] Phase 3 Windows Rust fmt/tests/Clippy passed with warnings denied.
- [x] Phase 3 Tauri release executable built successfully on Windows and was uploaded as a CI artifact.
- [x] Phase 2 Linux/Windows UI typecheck/build and Chromium 20/20 + axe WCAG A/AA suite passed on the same PR head.
- [x] Phase 1 Node/Rust/Java contract matrix passed on Linux/Windows after the lockfiles were generated.

## Product-owner Windows acceptance

- [ ] Run native shell on a real Windows 10 1803+ / Windows 11 device.
- [ ] Verify tray restore, close-to-tray and explicit Quit manually.
- [ ] Confirm WebView2 rendering and native diagnostics command manually.
- [ ] Confirm no permission dialogs and no capture/input/network side effects.

## Explicitly deferred

- Permission requests and real permission probes — Phase 3 later milestone / platform-specific permission broker.
- Screen capture and UI Automation — Phase 4.
- Deterministic authorization and cryptographic action binding — Phase 5.
- Keyboard/mouse execution, native takeover and emergency Stop latency — Phase 6.
- Model/provider routing — Phase 7.
- Browser automation, microphone and actual voice — later roadmap phases.
- MSI/NSIS installers, signing, auto-updates and production release channels — release engineering after the native lifecycle and security review.

Automated engineering gates are green on the Phase 3 head. Mainline integration is in [PR #15](https://github.com/Arhanpg/Personal-SkyDive/pull/15). A passing CI build is not a substitute for manual Windows lifecycle, WebView2 and security acceptance.
