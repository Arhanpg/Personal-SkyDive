# Phase 3 — native shell test strategy

## Automated layers

| Layer | What it checks | CI runner |
|---|---|---|
| Existing contracts and JSON schemas | Phase 1 contract regressions | Ubuntu + Windows |
| Shared UI typecheck/build | Typed native-status display does not break desktop/web UI | Ubuntu + Windows |
| Rust formatting | Tauri and contract source formatting | Windows native job; contract job in both OS |
| Rust unit tests | Permission states remain not queried, adapters remain not implemented, diagnostic snapshot has only non-sensitive metadata | Windows |
| Clippy | Native Rust API and lint hygiene; warnings denied | Windows |
| Tauri release build | Config, ACL generation, build script, WebView host and native Rust linkage | Windows |
| Browser E2E | Browser preview remains unprivileged and Phase 2 UX remains unchanged | Existing Phase 2 workflow |

## Native runtime unit tests

The diagnostics module has tests asserting:
1. screen capture, accessibility and microphone permission statuses remain `not_queried`;
2. capture, UIA, input, microphone and browser adapters remain `not_implemented`;
3. local database and native core network client remain `not_initialized`;
4. snapshot content is limited to static application/platform metadata.

These are Rust unit tests; they do not emulate Windows permission dialogs or verify the actual tray UX.

## Latest verified CI evidence

Verified on commit `7d1b611afe9b8ba2f3446830d3e278fe7923831170fb5b7fd026299bb0f908ff` on December 29, 2026:

- [Phase 3 run #24](https://github.com/Arhanpg/Personal-SkyDive/actions/runs/52382731576): Windows contract/toolchain/security validation, UI typecheck, frontend build, Rust fmt, Rust workspace tests, Clippy with warnings denied, and native Tauri release executable build all passed. The executable and lockfile artifacts were uploaded; Cargo/pnpm lockfiles were committed to the Phase 3 branch.
- [Phase 1 run #75](https://github.com/Arhanpg/Personal-SkyDive/actions/runs/52382731553): all five Node/Rust/Java matrix jobs passed.
- [Phase 2 run #95](https://github.com/Arhanpg/Personal-SkyDive/actions/runs/52382731564): Linux/Windows frontend checks and 20/20 Chromium desktop/mobile tests passed, including axe WCAG A/AA.
- [Phase 0 run #56](https://github.com/Arhanpg/Personal-SkyDive/actions/runs/52382731574): documentation checks passed.

Artifacts: [Windows executable](https://github.com/Arhanpg/Personal-SkyDive/actions/runs/52382731576/artifacts/18087636143) · [Cargo and pnpm lockfiles](https://github.com/Arhanpg/Personal-SkyDive/actions/runs/52382731576/artifacts/18087681202).

## Manual Windows acceptance

Before Phase 3 sign-off, verify on a Windows 10 1803+ / Windows 11 test system:
- native window launches and renders the shared operator UI;
- tray icon appears and its menu opens;
- left-clicking tray restores/focuses the app;
- closing the window hides it while the process remains in the tray;
- tray Quit terminates the app;
- diagnostics command returns the expected read-only payload;
- browser preview does not expose/invoke the native command;
- no OS permission dialog is shown;
- no screen, microphone, UIA, keyboard/mouse or browser operation occurs.

## Security acceptance

- Only one custom command is in `AppManifest::commands`.
- Only `allow-get-runtime-diagnostics` is in the main capability.
- No plugin permissions, wildcard window capability, remote origins or filesystem/shell/process commands are enabled.
- CSP restricts the app to local resources and Tauri IPC.
- Raw IPC errors are sanitized and no sensitive user state is logged.
