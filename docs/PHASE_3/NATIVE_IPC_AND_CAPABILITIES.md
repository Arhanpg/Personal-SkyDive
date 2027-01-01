# Phase 3 — native IPC and capability boundary

## Native command inventory

| Command | Frontend permission | Data returned | Side effects |
|---|---|---|---|
| `get_runtime_diagnostics` | `allow-get-runtime-diagnostics` | Product version, OS family, CPU architecture, permission/adaptor readiness markers | None |

There are no Tauri commands for capture, window enumeration, UI Automation, filesystem, process launch, microphone, mouse/keyboard injection, clipboard, browser, network requests or credentials. A separate Windows-only Rust credential-vault primitive exists in `src/obscura_credentials.rs`; it is not registered as a Tauri command, returns no token to the webview, and is not yet connected to a browser process manager.

## ACL generation

`src-tauri/build.rs` uses `tauri_build::AppManifest::commands` to generate the app ACL from an explicit allowlist containing only `get_runtime_diagnostics`. The main window capability references the generated `allow-get-runtime-diagnostics` permission.

The Tauri configuration explicitly enables the `main` capability. No plugin capability, wildcard permission, `core:default`, filesystem permission, shell permission or process permission is added. `withGlobalTauri` is false.

When adding a future Rust command:
1. Write its contract and threat model first.
2. Classify read/write/network/execution effects and sensitivity.
3. Add the command name to the build manifest only if approved.
4. Add a distinct narrow permission and capability if the frontend needs it.
5. Add positive and negative IPC tests, including denied invocation.
6. Never group future high-privilege commands into the diagnostics capability.

## Diagnostics schema

The Rust response uses camelCase JSON field names and snake_case readiness values. The TypeScript bridge validates the complete required shape before passing it to the shared UI. Unknown or malformed payloads become a fixed `runtime_diagnostics_unavailable` state; raw IPC exceptions are not shown or exported.

Readiness value meanings:

**Permission broker outcomes** (screen capture, accessibility/UIA and microphone):
- `not_queried`: no OS permission API has been called. This is the only value emitted by the current Phase 3 shell.
- `ready`: an explicit platform probe confirms access is available.
- `needs_permission`: a supported permission can be requested after user consent.
- `denied`: the user or platform denied access.
- `restricted`: access is blocked by OS, device or organization policy.
- `unsupported`: the capability or permission model is not supported on this platform.
- `runtime_failure`: the platform permission probe failed; it is not treated as permission granted.

**Adapter/subsystem readiness**:
- `not_implemented`: the adapter does not exist in this build.
- `not_initialized`: a subsystem such as the local store or native core network client has not been started.

The Device setup screen shows these outcomes without converting unknown/not-queried states into grants. No current Phase 3 command requests permission or launches a permission prompt.

## Browser preview behavior

The shared UI is also served by Vite and the web PWA. `readNativeRuntime()` returns `browser_preview` when `isTauri()` is false and does not call `invoke()`. The browser surface cannot acquire a native capability by changing a query parameter or rendering a different screen.

## Lifecycle and tray

The Rust layer owns the tray menu:
- **Open Personal-SkyDive** restores, shows and focuses the main window.
- A left-button tray click restores the main window.
- Closing the window prevents destruction and hides it to the tray.
- **Quit** exits the native process explicitly.

The frontend does not create or mutate the tray, register a global shortcut, hide the process or request an OS capability. Emergency Stop and native input release remain later-phase requirements.
