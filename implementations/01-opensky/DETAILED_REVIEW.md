# Detailed source review — Opensky

**Snapshot:** `opensky-main.zip`  
**Upstream identity:** `saadkamal/opensky`  
**Version:** 0.9.16  
**License in archive:** MIT  
**File count:** 671  
**Snapshot size before audit annotations:** 62,826,190 bytes

## Review status

The archive was extracted into its own `implementations/01-opensky/source/` directory. Every archive path is represented in the file catalogue. This review records direct inspection of the application entry points, desktop-control path, IPC/preload boundary, approval flow, CLI path, permission handling, package scripts, project documentation and test layout.

This is **not yet a semantic, line-by-line explanation of all 671 files**. The existing comment headers on 347 readable source/configuration files are static navigation notes, not proof that every function has been manually understood. Binary/media/data/lock files are catalogued, not rewritten. No app, test, build, download helper or GitHub workflow was executed.

## Directory-level contents

| Directory | Files | What it contains |
|---|---:|---|
| `app/` | 126 | Electron main process, renderer/preload, voice and provider clients, local vision, browser helpers, platform input drivers, screen targeting, approvals and workflow support |
| `docs/` | 169 | Setup, privacy, platform guides, CLI/browser/local-mode docs, benchmarks and benchmark data, language guides, demos, wallpapers, screenshots and website assets |
| `test/` | 117 | Node test suite and fixtures for approvals, actions, browser, CLI, providers, voice, platform drivers, permissions, workflows, updates and UI behavior |
| `design/` | 116 | Screen/flow/component specifications, design tokens, prototypes and screenshot references |
| `scripts/` | 73 | Startup/build helpers, local model and speech downloads, Windows helper compilation, checks, smoke/benchmark/demo/reporting utilities |
| `demo/` | 29 | Demonstration material |
| `.github/` | 14 | Upstream issue/PR templates, repository guidance, Dependabot and upstream CI/release workflow YAML |
| Root files | 19 | Package metadata, README, license, contribution/security/product/governance and project guidance |
| `packaging/` | 4 | Platform packaging configuration |
| `assets/` | 3 | App icons/assets |
| `bin/` | 1 | CLI entry point |

## Execution map

- **Desktop entry:** `package.json` sets `app/main.js`; `npm start` runs `scripts/start.js`, which builds the Windows UI Automation helper when on Windows and then starts Electron.
- **CLI entry:** `bin/opensky-cli.js` delegates to `app/headless/cli.js`. The CLI shares provider selection, command parsing, screen capture, action validation, approval and stop/takeover logic with the desktop implementation.
- **Main control plane:** `app/main.js` coordinates app startup, platform driver selection, configuration/provider setup, renderer windows, IPC, screen capture, microphone/audio lifecycle, desktop actions, workflows, update behavior and shutdown.
- **Desktop action path:** `app/commands.js` parses built-in commands and validates model action plans; `app/headless/runner.js` performs validated actions through the selected driver and checks cancellation, pointer movement, target/focus and takeover around input events.
- **Approval path:** `app/controls/review.js` prepares action review and screenshot/region comparisons; the app and CLI gate actions that require confirmation.
- **Provider/local inference path:** `app/providers.js` manages provider configuration and environment selection; provider-specific files implement hosted model connections. Speech, local vision and local model helpers are separate modules.
- **Platform path:** Linux modules cover X11, GNOME/Wayland and Hyprland-related control/capture; Windows uses native input and a C# UI Automation helper; macOS has separate control/forwarding paths.

## Directly inspected implementation details

1. `app/preload.js` exposes a narrow `sky` bridge through `contextBridge` and allow-lists IPC channel names rather than exposing raw `ipcRenderer`.
2. The window factory in `app/main.js` enables Electron `sandbox` and `contextIsolation`, loads local HTML, denies new windows and blocks renderer navigation.
3. Main-process handlers check renderer identity on important paths including resize, voice, command and next-step handling. The stop path has a sender-specific microphone case; some event handlers such as hide/audio do not apply the same explicit sender check. This is a defense-in-depth review item, not a demonstrated exploit: the current app windows load local content and navigation is blocked. Consider validating sender identity and payload size/type consistently on every renderer-originated channel.
4. `app/permissions.js` maps microphone, screen-capture and accessibility permissions by operating system. On macOS, the legacy-permission reset helper restricts `tccutil` to the app bundle identifier to avoid a system-wide reset.
5. `app/commands.js` recognizes local commands and app/folder aliases, normalizes key chords and validates model action batches before execution.
6. `app/headless/runner.js` rejects unsupported batches before acting, checks abort state before/after input, rechecks pointer movement and typing takeover, pins the Windows foreground target for keyboard actions, and re-validates positioned clicks/scrolls.
7. `app/headless/cli.js` implements one-shot and interactive CLI operation, provider selection, status/event reporting, terminal approval and Ctrl+C cancellation/cleanup.
8. `scripts/windows-helper.js` compiles `app/controls/windows-helper.cs` with the Windows .NET Framework C# compiler and UI Automation references. `scripts/start.js` invokes that build helper before starting Electron on Windows.
9. The package `servers` script invokes Whisper, llama and Windows-helper setup scripts. These can download or compile supporting components; they were not run.

## Runtime/privacy and operational cautions

- The README documents macOS, Windows and Linux; the exact control and voice capabilities vary by OS/session and installed helper programs.
- In local mode, local speech/vision/model components can reduce data leaving the machine. Hosted providers can receive task text and screen data; direct/live voice mode may send microphone audio to the chosen provider. The README directs users to Settings → Voice and `SECURITY.md` to check the active data path.
- Screen capture and input injection are high-impact capabilities. Keep approval behavior enabled, inspect the selected provider and screen-sharing scope, and test in a disposable desktop before relying on automation.
- Updates are checked by the application at runtime; the README describes a daily background check and quit-time installation. This import review did not run the app or its updater.
- The archive contains upstream GitHub Actions YAML under `source/.github/workflows/`. Those paths are nested below the Personal-SkyDive implementation directory, not at the Personal-SkyDive repository root. No workflow was invoked.

## Verification not performed

No `npm install`, `npm run servers`, `npm test`, `npm run check`, packaging, app launch, live provider test, microphone/screen test or workflow was run. The presence of test files and package scripts is not a passing test result.

## Remaining review work

Continue with individual-file semantic review of all files in `app/`, `scripts/`, `test/`, `docs/`, `design/`, packaging/assets and root metadata. Inspect binary assets by type/metadata and visually where useful. Reconcile any comments that are only static navigation notes before calling the source fully manually audited.

## File catalogue

See the accompanying `FILE_AUDIT.md`, `FILE_AUDIT.csv` and `FUNCTION_AUDIT.csv` in the audit bundle for the 671 archive paths, file sizes/types, hashes, declarations, imports and annotation decisions.
