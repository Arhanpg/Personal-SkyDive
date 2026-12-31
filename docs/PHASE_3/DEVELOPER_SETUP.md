# Phase 3 — Windows native developer setup

## Platform prerequisites

Tauri's Windows target uses the Microsoft WebView2 runtime and the MSVC C++ toolchain.

- Windows 10 version 1803+ or Windows 11.
- Microsoft Edge WebView2 Runtime.
- Visual Studio Build Tools / Visual Studio with **Desktop development with C++**.
- Rust 1.101.0 with the MSVC target.
- Node.js 26.13.0 and pnpm 12.31.0.

Official setup references:
- [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/)
- [Tauri Vite development](https://v2.tauri.app/start/frontend/vite/)
- [Tauri Windows distribution](https://v2.tauri.app/distribute/windows-installer/)

## First checkout

From the repository root:

```powershell
pnpm install --frozen-lockfile
cargo check --workspace --locked
```

## Browser development

The shared desktop UI can still be run in a browser:

```powershell
pnpm desktop:dev
```

In browser preview, the native bridge reports `browser_preview` and never invokes Tauri IPC.

## Native development

Run the desktop package's Tauri CLI:

```powershell
pnpm desktop:native:dev
```

The Tauri CLI runs `beforeDevCommand` (`pnpm dev`) and connects the native window to `http://localhost:4173`.

To compile the release executable without generating MSI/NSIS installers:

```powershell
pnpm desktop:native:build
```

## Troubleshooting

- **WebView2 missing:** install/update the Microsoft Edge WebView2 Runtime, then rerun the app.
- **MSVC linker missing:** modify Visual Studio Build Tools and install the Desktop development with C++ workload.
- **Rust toolchain mismatch:** run `rustup toolchain install 1.101.0 --component rustfmt --component clippy`.
- **Stale frontend:** run `pnpm install --frozen-lockfile`, then run the native dev command from the repository root.
- **Permission denied for diagnostics:** confirm the generated `allow-get-runtime-diagnostics` permission is referenced by the `main` capability; do not widen the capability to `core:default`.

## Important limitations

This Phase 3 shell does not request screen recording, accessibility/UI Automation or microphone permissions. It also does not capture a screen, enumerate windows, inject input, connect a browser or initialize a database. The tray Quit action is the only explicit exit path because window close is intentionally treated as hide-to-tray.
