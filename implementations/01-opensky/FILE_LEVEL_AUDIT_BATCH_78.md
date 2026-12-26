# File-level code audit — Opensky (batch 78, Settings, setup lifecycle and updates)

**Files reviewed:** `app/settings.js`, `app/setup-window.js`, `app/setup.js` and `app/updates.js`. The renderer code, main-process window manager, async state transitions and related regression suites were inspected.

## ZIP provenance

All four source bodies match the original archive byte counts and SHA-256 manifest values and the matching upstream Git blobs at `saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e`.

| File | Original bytes | SHA-256 |
|---|---:|---|
| `app/settings.js` | 30,231 | `040d87f1596eea97dab4dd8ebe1e767e3ba3e88b0c9870f96c57320948f0188e` |
| `app/setup-window.js` | 11,870 | `3d5b6826a5a6230efe7625c076c1e05617abdbd88c1031ba8c5653a766e6fd35` |
| `app/setup.js` | 46,597 | `86fbf4874c49c72d0f9d9ed1d3d8222abe474887c49c3947ad744dfc310120f4` |
| `app/updates.js` | 11,451 | `d91cd208f8d57171f6016e318204f9a617db9553afcc248fe463931c569f50f4` |

The imported source bodies are exact ZIP/upstream matches; only fixed non-executable audit headers were added.

## 1. `app/settings.js` — Settings renderer

**Declarations:** page builders and settings helpers for model/connection selection, voice, permissions, access checks, shortcuts, preferences, screen sharing, updates and navigation.

- Renders settings as one page at a time, applying changes immediately through named `sky.invoke` operations. The main process remains responsible for the authoritative settings validator.
- Provider/model selection preserves the current provider until a replacement connection succeeds. Model lists are filtered and limited to 60 visible results in the UI.
- Access tests carry a navigation token so a late test result does not navigate a user who has already left the page. Shortcut recording has explicit begin/cancel/change and restores the old shortcut when the page closes.
- The instruction textarea is limited to 3,000 characters and is not closed while unsaved content differs from the stored preference. Access pages similarly prevent accidental dismissal while permissions are being changed.

**Findings**
1. **Low — asynchronous model results can complete after page navigation.** The model page closes over its detached list/input nodes and updates them when `sky.invoke("models")` resolves. This does not replace current visible UI, and the work is local, but a navigation token or cancellation would avoid doing work for a page no longer shown.
2. **Positive — settings are not trusted as the security boundary.** The renderer gives named operations and constrained values; `app/options.js`, the main process and provider-save code enforce the actual allowlist/secrets policy.

## 2. `app/setup-window.js` — main-process setup window manager

**Declarations:** `whenDrawn` and `Setup` window/IPC/lifecycle methods.

- Owns the setup window, macOS permission helper and practice coach. It checks the sender against an owned window's main-frame WebContents before handling setup IPC.
- Each created BrowserWindow is sandboxed, context-isolated, non-resizable by default and denies navigation/window-open. The setup flow is constrained to an explicit allowed-step list when opened from the main process.
- `whenDrawn()` handles both normal ready-to-show and a delayed first-paint fallback; it removes listeners/timers when the window closes or has displayed.
- The microphone practice trial uses the local Speech recognizer and aborts when setup leaves the voice step. The permission helper reports permission state to the owned page but does not grant it itself.
- The coach panel is limited to 120–320 pixels in height and is tied to the setup practice step.

**Finding — Low reliability:** `create()` calls `win.loadFile(...)` without observing the returned promise. If a local setup HTML file is missing/unreadable or navigation fails, the window can remain hidden and the rejection can go unhandled. Attach a catch path that closes the failed window and returns a safe setup error.

## 3. `app/setup.js` — first-run, provider and local-model UI

**Declarations:** setup screen router, screen-specific renderers, async key/server/model connection actions, microphone/access/shortcut handlers, practice coach and setup IPC receiver.

- A monotonically increasing visit token invalidates stale work when the user changes pages. ChatGPT connector installation and account/model discovery cannot switch the active provider until the user explicitly presses “Use ChatGPT”.
- Local model setup tracks memory/storage, partial download progress, cancellation, resume, verification and later connection. It allows setup to continue during a download without treating an in-progress model as ready.
- API keys are hidden after entry, sent through a named `connect` operation and cleared after a successful connection. Custom-server inputs are tested before saving and any deferred model capability test is repeated for the chosen model.
- Permission states are checked on the active OS. On Linux the microphone is not enabled until the person chooses it; on macOS the helper window supports the System Settings drag flow.
- Practice/coach progress and ready-state actions remain in the setup UI. The main process still owns microphone capture, permissions, model installation and desktop execution.

**Findings**
1. **Low — initial setup IPC has no rejection handler.** The final `Promise.all([settings, setup:begin]).then(...)` has no `.catch()`. If either IPC call rejects during startup or window teardown, setup can remain blank with an unhandled rejection. Add a fixed startup-error screen or a safe close/retry path.
2. **Low — some one-off async event handlers do not catch settings refresh errors.** The `granted` event and the setup window focus handler call `sky.invoke("settings")` without a catch. They are expected to be main-process local calls; nevertheless, a rejected IPC should not leave an unhandled rejection.
3. **Positive — stale connection/key/model completions are checked against the current visit token before changing the screen or provider.** Keep these guards around every future asynchronous setup operation.

## 4. `app/updates.js` — release/update lifecycle

**Declarations:** semantic version comparator, `findUpdate`, `verifyManifest`, `installsItself` and class `Updates`.

- Release discovery excludes drafts and prereleases, rejects malformed semantic versions, disallows downgrades, and selects an exact asset matching the platform/architecture. It does not trust a URL supplied by the renderer.
- Manifest verification requires the selected version and expected filename and checks the SHA-512 text format before electron-updater is used.
- Automatic checks start only when the saved setting is enabled and the app is packaged. The daily check is quiet and leaves an offer; manual check confirms download and restart separately.
- Updates cannot install while a task is active. Download and restart are separately confirmed; an updater error invalidates a pending ready state before a dialog can trigger restart.
- Non-self-updating installations are directed to the release page rather than being forced through an in-app replacement.

**Finding — Low hardening:** `latest()` requests a maximum 30-release GitHub page, so the remote response is bounded by the API query parameter in normal operation, but the response is parsed with `response.json()` without a local byte ceiling. A size cap at the metadata boundary would make the parser more robust against a proxy/malformed response.

## Verification

- ZIP manifest SHA-256/byte-count and exact upstream Git blob checks passed for all four source bodies.
- `node --check` passed for all four modules.
- Focused tests passed **92/92** across `test/setup-window.test.js`, `test/onboarding.test.js`, `test/updates.test.js` and `test/setup.test.js`.
- Initial run had one test-harness failure because `docs/local.md` had not been copied into the temporary extraction. The missing file was extracted from the supplied ZIP into the test tree; rerun passed all 92 tests.
- Tests exercise simulated onboarding/UI IPC, fake model states, shortcut registration and mocked updater responses. No real microphone, native permission changes, connector download or self-update was performed.

## Batch conclusion

Four exact source modules were imported. The main reliability improvements are a setup startup/HTML-load rejection path and defensive handling for one-off IPC refresh failures. Provider switching, local model progress and update installation already carry strong stale-operation and user-confirmation checks.
