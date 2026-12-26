# Detailed source review — Open Skydive (Valen Team)

**Snapshot:** `open-skydive-main.zip`  
**Upstream identity:** `Valen-Team/open-skydive`  
**Version:** 0.6.5  
**License in archive:** Apache-2.0  
**File count:** 461

## Review status

The archive was extracted into its own `implementations/02-open-skydive-valen/source/` directory. Every archive path is represented in the file catalogue. This review records direct inspection of the package manifest, README/privacy and MCP setup instructions, Electron entry/security configuration, desktop action layer, MCP tool definitions/dispatch, image-file handling, bridge authentication/discovery and diagnostics tool.

This is **not yet a semantic, line-by-line explanation of all 461 files**. The comment headers on 338 readable source/configuration files are static navigation notes, not proof that every function has been manually understood. Binary media, documents, examples, lock/data files and generated material are catalogued rather than rewritten. No app, test, build, voice-install helper or GitHub workflow was executed.

## Directory-level contents

| Directory | Files | What it contains |
|---|---:|---|
| `desktop/` | 98 | Electron main app, OS accessibility/input drivers, capture, voice/speech, model providers, task planning, approval/control, local bridge and MCP implementation |
| `tests/` | 132 | Node test suite for control, action, bridge/MCP, OCR, providers, speech, platform drivers, permissions, updater, window policy and recovery |
| `docs/` | 108 | Setup/testing/packaging/privacy/performance/MCP docs, benchmarks, examples, media, release notes and design/source notes |
| `tools/` | 59 | Diagnostics, installer/voice/demo/benchmark/build and verification utilities |
| `ui/` | 27 | Renderer interface and related UI assets |
| `src/` | 17 | Shared action/planning/viewport/local command logic |
| Root files | 7 | Package metadata, lockfile, bilingual README, environment example, license and ignore settings |
| `assets/` | 7 | Logo and icon formats plus PDF asset |
| `.github/` | 2 | Upstream CI/installer workflow definitions |
| `scripts/` | 2 | Repository helper scripts |
| `skills/` | 1 | Open Skydive agent setup skill |
| `Casks/` | 1 | Homebrew Cask packaging definition |

## Execution map

- **Desktop entry:** `package.json` identifies `desktop/start.mjs` as the Electron main entry. `desktop/start.mjs` selects between normal desktop startup and MCP mode before importing the main desktop module.
- **Desktop app:** `desktop/main.mjs` owns the Electron windows, microphone/speech lifecycle, renderer IPC, provider/decision coordination, action-control state and tray/window lifecycle.
- **MCP entry:** `desktop/mcp.mjs` implements the stdio MCP server and command-line status/config modes. The advertised tools are observe, locate, decide, annotate, act, verify and stop.
- **Action implementation:** `desktop/control.mjs` creates and normalizes native, dry-run and guide-only drivers. Shared action/planning/viewport code lives under `src/`.
- **Bridge:** `desktop/bridge.mjs` manages the local authenticated HTTP bridge and its discovery file; the MCP client talks to a loopback address.
- **Diagnostics:** `tools/doctor.mjs` loads configuration and reports platform readiness. Its `--json` output is a status summary; the command was not executed.

## Directly inspected implementation details

1. Electron renderer preferences in `desktop/main.mjs` explicitly set `sandbox: true`, `contextIsolation: true`, `nodeIntegration: false` and `webSecurity: true`. The app denies popup creation, navigation and webview attachment. The main control IPC handler checks the sending renderer with its `valid(e)` guard before handling privileged control operations.
2. `desktop/start.mjs` chooses MCP mode before importing `desktop/main.mjs`, avoiding normal desktop startup and its single-instance lock for stdio MCP operation.
3. The MCP surface exposes seven top-level tools: `skydive_observe`, `skydive_locate`, `skydive_decide`, `skydive_annotate`, `skydive_act`, `skydive_verify` and `skydive_stop`. The action tool is dry-run by default; live action requires an explicit `live: true` request and the connected desktop bridge, and is described as approval/takeover gated.
4. `readImageFile()` validates the extension, rejects symlinked directory traversal and symlink/non-regular target files, rejects empty files and caps images at 10 MiB. `splitDataUrl()` validates accepted image MIME types and base64 structure and applies the same size ceiling.
5. The standalone native capture helper has OS-specific capture paths. The README explicitly warns that a server without a desktop bridge can capture the full primary display. Bridge-only mode exists to require the desktop's shared region rather than falling back to unrestricted standalone capture.
6. `createBridgeClient()` accepts only HTTP(S) loopback hosts, requires a bearer token when enabled, rejects redirects and uses timeouts plus abort propagation. `desktop/bridge.mjs` generates random bridge tokens, compares token digests with timing-safe equality, binds the bridge to loopback only, and protects discovery files with per-user filesystem permissions/Windows ACL checks.
7. Hosted Valen-Decision is the default unless the endpoint is configured locally. The README says hosted vision can receive selected screenshots, instructions, action history and transcript excerpts. Dual decision mode also sends screen/transcript context to the hosted Valen service by default. Live voice paths send mic audio to the selected provider.
8. `desktop/control.mjs` models full, pointer-only, guide-only, dry-run and unavailable capability states. Dry-run and guide-only drivers explicitly refuse real pointer/keyboard injection.
9. The Windows installer is described as unsigned; users should verify its release checksum and expect the OS SmartScreen warning.
10. The `doctor` utility is a setup/readiness report, not proof that all runtime actions work. The suite contains 132 test files, but none were executed during this review.

## Runtime/privacy and operational cautions

- Do not enable MCP observe before checking the reported permission/scope. Without a configured bridge, standalone observe can capture the whole primary display.
- Treat a bridge discovery token as a local credential. The README notes that same-user processes may read the token when auto-discovery is enabled.
- Keep `skydive_act` in dry-run/guide-only mode until a live session is explicitly needed and the action target, shared screen region and approval behavior are verified.
- Hosted model and live-voice features can transmit screen/audio/text to third parties. Local inference reduces but does not automatically eliminate all remote communication; examine the selected endpoint and feature mode.
- Upstream GitHub Actions YAML is stored under the imported `source/.github/workflows/` directory. Those files are nested within the implementation snapshot, not workflows at the Personal-SkyDive repository root. No workflow was invoked.

## Verification not performed

No `npm ci`, `npm test`, `npm run doctor`, Electron launch, MCP server start, screenshot/capture, microphone test, installer build, live action or workflow was run.

## Remaining review work

Continue with individual-file semantic review of all files in `desktop/`, `src/`, `ui/`, `tools/`, `tests/`, `docs/`, assets, examples, packaging and root metadata. Inspect media/binary/doc examples according to their actual format, and distinguish descriptive claims from runtime verification.

## File catalogue

See the accompanying `FILE_AUDIT.md`, `FILE_AUDIT.csv` and `FUNCTION_AUDIT.csv` in the audit bundle for the 461 archive paths, file sizes/types, hashes, declarations, imports and annotation decisions.
