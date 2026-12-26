# File-level code audit — Opensky (batch 30, preload bridge API)

**Files covered:** `app/preload.js` and `app/bar-preload.js` (two files).

The preload files were annotated with comments at their `contextBridge` exposures and at each literal `ipcRenderer` request/event call. The main-process channel inventory from Batch 27 was compared with the current literal preload calls. The general preload source's individual uploaded-ZIP blob hash was not reverified in this pass; the bar preload is also part of the earlier upstream-snapshot caveat from Batch 24.

## Exposed APIs

### preload.js

- Exposed bridge names: `sky`.
- IPC calls: 0.
- Source comments inserted: 1.
- Literal channels:
  - none detected


## Main-process channel comparison

The current main process contains 11 literal `ipcMain.handle/on/once` registrations.

| Preload | Method | Channel | Matching main registration |
|---|---|---|---|


Literal match is useful but not a full proof: registrations can be dynamic, implemented by a separate module or use a main-to-renderer send rather than a handler. A missing literal match should be traced, not automatically removed.

## Security review

1. The renderer receives an explicitly named API, not unrestricted `ipcRenderer`.
2. Preload comments are documentation only; they do not sanitize the data. Main-process code remains responsible for validating sender, payload, current request and permissions.
3. Event subscriptions need exact listener references and cleanup; broad `removeAllListeners` can accidentally remove another module's event handler.
4. Privileged operations should not be reachable through generic channel name forwarding.
5. The main-process channel set and two renderer preloads may differ: the floating bar is a separate BrowserWindow with its own small bridge; do not expose every desktop channel to it.

## Verification

- Both JavaScript preload files passed syntax parsing separately.
- The bridge method/channel map is statically extracted from literal call sites.
- No Electron window, IPC event, native operation or provider request was executed.
- Provenance note: app/preload.js was present in the implementation tree but its individual ZIP blob identity was not reverified in this pass; bar-preload.js source came from the upstream snapshot and was not independently ZIP-hash-verified.
