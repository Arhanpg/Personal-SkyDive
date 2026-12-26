# File-level code audit — Opensky (batch 82, setup UI, renderer helpers and cross-platform regression suites)

**Checkpoint scope:** 41 new unique source paths, added in 41 separate sequential commits to \`main\`. Twelve files are application HTML/CSS/JavaScript resources and the CLI bootstrap. Twenty-nine files are focused Node regression suites spanning the guard/approval flow, platform control adapters, headless operation, browser commands, renderer/preload boundaries, Windows handover and local services.

**Git range:** \`23f6c7e6fa3daa0ba5fb29acafee301be793297528af377022bb6ac401db3aad\` (Batch 81) to \`bc2961fc5516e99b278ce5836ae03dee268f1407115d671fe8e4bf58d25f680c\` (last source-file commit in Batch 82). GitHub's compare endpoint reports **41 commits ahead and 41 added files** in this range. No existing source path was changed.

## 1. Provenance, accounting and snapshot policy

All 41 raw file bodies were checked against the Opensky ZIP's \`FILE_AUDIT.csv\` \`original_bytes\` and \`sha256_before\` fields. The generated audit comment was removed before comparing the original body. **41/41 bodies matched**, totalling **621,070 original bytes**. The source snapshot was then retrieved from \`saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e\`; its body hash was compared to the same ZIP manifest before import. The only added bytes are non-executable file-level audit headers.

The 41 new paths split into:
- 12 application/UI/CLI assets: security review markup, helper/setup/overlay UI, CSS tokens and shared UI, setup preload, and the CLI launcher.
- 29 regression test files, imported as source snapshots under \`implementations/01-opensky/source/test/\`. They remain snapshots in this research repository; they are not copied into the repository root's runnable \`test/\` directory or wired into its CI.

This is a source import and file-level audit, not a production-code fix. No functional source statements were intentionally changed. The earlier imported source set remains intact.

### Snapshot exclusions that must stay visible

The following ZIP members were deliberately not imported from the upstream reference because their upstream bodies do not match the uploaded ZIP snapshot:
- \`app/i18n.js\`
- \`test/headless-cli.test.js\`
- \`test/pointer.test.js\`
- \`test/setup.test.js\`
- \`test/approval.test.js\`

These remain archive-specific provenance exceptions for later adjudication. Do not replace the ZIP originals with the mismatching upstream bodies, and do not treat this batch's test inventory as the complete Opensky test inventory. The HTML documents load \`i18n.js\`; its absence from this newly imported subset is a source-inventory dependency to resolve from the exact ZIP body, not evidence that the runtime has no localization module.

## 2. Application and CLI assets — individual review

### 2.1 \`app/controls/review.html\` — explicit action approval surface

Defines the approval panel's alert-dialog structure, with \`aria-labelledby\` and \`aria-describedby\`, a readable action title/details section, optional image preview and target ring, Stop control, Cancel and initially disabled Allow. The document's CSP is especially narrow: \`default-src 'none'\`, local/data preview images, local styles and local scripts only. It loads only the wave visualizer and review wave view. User-visible strings and preview state are populated by the already-imported review preload; the DOM uses text fields rather than a dynamic HTML template.

**Positive security property:** an action is not enabled by the initial markup; the review preload must decode and validate the preview/approval state before enabling the Allow control. The CSP removes remote fetch/script capability from this window. This file does not itself dispatch desktop input.

**Finding:** no material issue identified in the markup. Keep the review panel isolated from the general-purpose bar/setup bridges and keep the disabled-until-ready behavior.

### 2.2 \`app/helper.html\` — macOS permission helper

Provides a deliberately small helper surface: draggable Opensky tile, title/body text, a Not now button, and input/screen permission pips. CSP is \`default-src 'self'\`; all stylesheets, icon and scripts are local. Script order is localization, shared UI and then helper behavior. The existing \`helper.js\` assigns the tile's accessible name after the setup/settings call resolves and updates the text through \`textContent\`.

**Finding — Low accessibility hardening:** the icon is decorative (\`alt=""\`) and the tile receives its \`aria-label\` asynchronously. If initialization fails before the helper script finishes its setup call, the button can remain without an accessible name. A static fallback label in the markup, replaced by the translated label after startup, would improve the failure state. The normal initialized path is labelled.

### 2.3 \`app/label.css\` — pointer labels, target marks and reduced motion

Styles the numbered targets, labels, boxes/lines and pointer overlays. Marker labels clip their height/width and allow long text to wrap; animation is disabled under \`prefers-reduced-motion: reduce\`. It is presentation-only and has no imports, selectors that execute script, or remote resources.

**Finding:** no material security issue identified. Keep the geometry/data bounds in the producer (\`overlay.js\`) rather than relying on CSS clipping as the safety boundary.

### 2.4 \`app/menu.css\` — application menu

Defines the compact menu/header, app status indicator, rows, action buttons and explicit \`:focus-visible\` treatment. Focused menu items reveal their full secondary text and the keyboard-focused repair/fix control receives its own visible style. It contains no dynamic logic or remote styles.

**Finding:** no material issue identified. The explicit keyboard focus rules are important; preserve them when redesigning the menu.

### 2.5 \`app/overlay.html\` — transparent annotation overlay document

Loads only local tokens, marker styles, \`label.js\` and \`overlay.js\`. Its CSP is \`default-src 'self'\` but \`style-src\` includes \`'unsafe-inline'\` because the document contains a two-rule inline style block that removes body margin and hides overflow.

**Finding — Low CSP hardening:** move the static body margin/overflow rules into \`label.css\` (or a dedicated overlay stylesheet) and then remove \`'unsafe-inline'\` from this page's style policy. No dynamic inline CSS is needed for those two static body rules. The overlay script does set element.style properties for geometry, so validate any CSP change against the actual Electron renderer behavior before landing it.

### 2.6 \`app/setup-preload.js\` — restricted setup context bridge

Exposes only the \`sky\` object through \`contextBridge\`. Outbound \`send\` channels are allow-listed (\`step\`, \`close\`, \`minimize\`, \`coach\`, \`guide\`, \`height\`, \`drag\`, \`reveal\`, \`later\`). \`invoke\` is separately restricted to named setup/settings/account/connector/permission/key operations. It does not expose \`ipcRenderer\`, Electron events, Node or an arbitrary channel argument to the page.

**Finding — Low lifecycle hardening:** \`on(fn)\` registers a persistent setup listener and provides no unsubscribe function. The current helper/setup windows are short-lived and their renderer context is torn down with the BrowserWindow, which bounds the lifetime today. If this bridge is reused by a long-lived/re-mounted view, return a disposer or support a narrowly scoped listener removal. Main-process handlers must continue validating the payloads; a channel allowlist does not validate arguments.

### 2.7 \`app/setup.css\` — setup, helper and practice layouts

A presentation-only stylesheet for the setup wizard, permission helper, practice and transition states. It coordinates the shared design-token variables with responsive page/scroll regions, content panels, progress and control layout. Setup-specific CSS handles the visual motion and stage transitions; accessibility-related focus styling is present in the broader shared stylesheet. It has no script imports or privileged operations.

**Finding:** no code/security issue identified from the stylesheet. Review it together with \`setup.js\` and the design tokens when changing any dynamic step layout; it is a shared surface stylesheet, not an independent source of truth for state.

### 2.8 \`app/setup.html\` — setup wizard document

Creates the setup window root, animated sky canvas, scrim, movement/rail/view layers, Close button, and an off-screen \`role="status"\` live region. The page loads local tokens/UI/setup styles and a fixed sequence of local scripts: localization, AI/setup helpers, shared UI, waveform, sky, examples and setup controller. CSP defaults resources to \`'self'\`; \`style-src\` also permits inline styles.

The inline-style allowance is used by the existing setup code path: the shared UI helper accepts a style prop through \`node.style.cssText\`, and setup steps use dynamic inline position/width/transform values for progress/needle/roll presentation. This is not a reason to pass untrusted model text into the style helper.

**Finding — Medium importance, trust-boundary invariant:** the page's dynamic styling path is intentionally permissive. Keep values used with \`style.cssText\` or dynamic style properties numeric/locally computed and constrained to known UI geometry/progress. A future CSP tightening requires refactoring the dynamic style writer and checking every setup caller first; removing the directive without that inventory risks breaking the setup flow.

### 2.9 \`app/tokens.css\` — generated design tokens

Defines the shared palette, typography, spacing, radii, shadows, dimensions and motion variables. Its file comment records that it is generated from \`design/tokens.json\` by the design build command.

**Finding:** no material issue identified. Treat \`design/tokens.json\` as the editable source of truth and regenerate this stylesheet; avoid hand edits that will be overwritten.

### 2.10 \`app/ui.css\` — shared UI component styles

Defines the shared dark UI surface, controls, rows, buttons, input styles, focus rings, menu/panel states and motion. Supports \`prefers-reduced-transparency\` and \`prefers-contrast: more\` by switching to a solid surface, supplies global \`:focus-visible\` treatment, and disables/reduces animation when the user requests reduced motion.

**Finding:** no material issue identified. Check keyboard focus and the three system-preference fallbacks whenever shared controls or color variables change.

### 2.11 \`app/ui.js\` — shared DOM and control builders

Provides the shared SVG/icon builder, element helper \`h()\`, platform-name/class selection, button/round-button/row/text helper builders, toggles and one-of-many choices. \`h()\` assigns event handlers, sets ordinary attributes and appends DOM nodes/text; choice controls implement arrow-key navigation, temporarily show the optimistic selection and restore the old choice if the async save callback fails. The \`icon()\` helper writes SVG markup with \`innerHTML\`, but its callers draw from the local constant icon-path dictionary; it is not populated from provider text.

**Findings**
1. **Low/medium hardening — generic style sink:** the shared \`h()\` helper accepts a \`style\` prop and assigns it to \`node.style.cssText\`. Current setup/bar callers use fixed or locally computed UI values, but this is a broad style sink. Keep its callers on trusted templates/validated numeric values and never pass provider output, page text or arbitrary file content into this prop.
2. **Low hardening — SVG markup contract:** \`icon()\` uses \`innerHTML\` to create SVG from the local icon map. The current constant-only call path makes this bounded; do not expose \`icon(body)\` to untrusted text or general-purpose HTML/SVG strings.
3. **Positive:** text and detail helpers compose DOM/text nodes rather than interpreting arbitrary reply/label text as HTML. Async choice rollback avoids leaving the UI on a setting that failed to persist.

### 2.12 \`bin/opensky-cli.js\` — CLI executable bootstrap

The Node shebang launcher sets the default address-family attempt timeout to one second, extends Node's trusted certificate list through the existing \`trustSystem()\` helper, and invokes the headless CLI's \`main()\`. It writes no secret or provider payload to the terminal itself and explicitly exits with the code returned by the headless command.

**Finding — Low resilience hardening:** the final \`main().then(...)\` has no rejection handler. The \`main()\` function handles expected parse, provider-selection and session failures internally, but an unexpected rejected promise could become an unhandled rejection rather than a controlled CLI error/exit code. Add a top-level rejection handler that writes a sanitized failure message to stderr and exits nonzero; do not print credential-bearing raw errors.

## 3. Regression test inventory — 29 files

The following tests were imported byte-for-byte from the ZIP snapshot (plus non-executable audit headers). Test counts below are static \`test(...)\` declarations found in the file; the TAP run counts can differ where the runner creates nested/dynamic tests.

| Test file | Declared tests | Individual scope inspected |
|---|---:|---|
| \`test/control-guard.test.js\` | 51 | Action-cost and approval policy, private native identifiers, named/in-bounds controls, share toggles, fresh target checks, one-use review, no pointer retry and cancellation. |
| \`test/keyboard-approval.test.js\` | 56 | Linux/macOS/Windows focus handover, typing destination checks, Stop, focus retries, review persistence, X11 typing cancellation and user takeover. |
| \`test/windows-controls.test.js\` | 32 | Windows UIA enumeration, sensitive-label filtering, identity/readback, InvokePattern, bounds, cancellation, helper readiness and target replacement. |
| \`test/mac-controls.test.js\` | 18 | macOS AX element IDs, window/screen geometry, sensitive/hidden control filtering, action allowlist, traversal, timeout and focus checks. |
| \`test/linux-controls.test.js\` | 3 | Requires X11/session preconditions, checks the isolated Python helper contract and simulates a focused AT-SPI tree, target recheck and one-time button invocation. |
| \`test/headless-approve.test.js\` | 10 | Requires a real terminal, code-bound approval, refusal without a terminal and cancellation while waiting. |
| \`test/headless-capture.test.js\` | 10 | Capture scaling/crop bounds, X11/Hyprland capture command selection, Wayland refusal, output checks and cleanup. |
| \`test/headless-runner.test.js\` | 29 | Coordinate mapping, full-batch prevalidation, input takeover, waits, launch routing, dependent steps and abort handling. |
| \`test/target-check.test.js\` | 81 | Target identity and screen checks across unrelated motion, repeated frames, reused controls, review clicks, stale geometry, keyboard destination and Stop. |
| \`test/control-references.test.js\` | 17 | One-use control references, frame identity, scoped names, action-cost review, replacement controls and reference invalidation. |
| \`test/pointing-pool.test.js\` | 13 | OCR input validation, complete/unique labels, worker reuse, queue handling, cancellation, confidence filtering and bounded decode/worker behavior. |
| \`test/conversation.test.js\` | 5 | Explicit follow-up routing, prior exchange handling, fresh visual observations, no action dispatch from discussion and stale-response protection. |
| \`test/setup-window.test.js\` | 16 | Setup/provider choice readiness, delayed key checks, async selection/cancellation, setup progression and stale-result handling. |
| \`test/preload.test.js\` | 5 | Renderer bridge direction/allowlists, panel isolation, preview decode failure, trusted click and read-before-Allow gate. |
| \`test/bar-preview.test.js\` | 41 | Command-bar reply lifecycle, sheet dismissal, scroll sizing, workflow review editing, voice and progress state. |
| \`test/onboarding.test.js\` | 15 | Provider credentials/model selection, local voice opt-in, startup listening, secret separation and preference persistence. |
| \`test/browser.test.js\` | 6 | Explicit HTTPS-only navigation, credentials rejection, private session/storage isolation, Stop while opening and late-page prevention. |
| \`test/browser-commands.test.js\` | 7 | Browser command routing, bounded input, invalid request refusal, privacy-safe errors and compatibility with older commands. |
| \`test/input-guard.test.js\` | 20 | Windows gamepad/key distinction, pointer takeover, Unicode input sequencing, per-step validation and interruption. |
| \`test/capture-binding.test.js\` | 7 | Observation freshness, same-pixel but new capture invalidation, multi-click plan sequencing and correct partial-result reporting. |
| \`test/windows-handover.test.js\` | 98 | Large cross-platform handover matrix: voice/typed input state, latched keys, focus restoration, pointer movement, screen replacement and Stop. |
| \`test/windows-extended-keys.test.js\` | 11 | Windows taskbar filtering, previous-window selection, native input error handling, extended key mapping and multi-display clicks. |
| \`test/windows-readback.test.js\` | 3 | Fixed Windows typing fixture, takeover/Stop during typing, identity drift and lost focus. |
| \`test/windows-pixels.test.js\` | 3 | Pixel coordinate encoding across virtual-display origins, stale desktop rejection and DPI label/click alignment. |
| \`test/windows-apps.test.js\` | 13 | Known-app allowlist, path/argument/Store-ID rejection, Program Files discovery and refusal of namesake PATH executables. |
| \`test/linux-launch.test.js\` | 8 | AppImage handoff, launch-failure exit, regular-install isolation, X11 relaunch policy and compositor startup ordering. |
| \`test/paste.test.js\` | 12 | Clipboard format preservation/restoration, external clipboard replacement, failed write/read and Stop cancellation. |
| \`test/setup-voice.test.js\` | 6 | Microphone request lifecycle, stale visit cancellation, retry behavior and no carry-over from a cancelled voice trial. |
| \`test/local.test.js\` | 12 | Local Whisper health/error states, local vision metadata/model selection, Ollama discovery deadlines and setup cancellation. |

The declared tests repeatedly exercise important security contracts: do not trust model text as approval, do not expose native IDs/private labels, bind actions to a fresh window/control/frame, avoid fallback retries when activation is uncertain, and cancel work on Stop or takeover.

## 4. Verification results and limits

Node version: **22.16.0**. The archive's complete Electron/native dependencies were not installed in this extracted audit workspace. Two temporary module-resolution stubs were added only under the extracted workspace's \`node_modules\`: a no-op \`ws\` class (the test harness injects its own socket behavior and did not instantiate it) and an empty \`koffi\` resolution stub (the Windows extended-key suite replaces \`koffi\` in \`require.cache\` with its recording native mock). Neither stub is part of GitHub or the ZIP source.

**Complete TAP runs (28 test files):**

| Run group | Files | TAP tests | Passed | Skipped | Failed |
|---|---:|---:|---:|---:|---:|
| Guard, keyboard approval and Windows/macOS adapters | 4 | 180 | 176 | 4 | 0 |
| Headless approval/capture/runner, target checks, references, OCR pool and conversation | 7 | 168 | 168 | 0 | 0 |
| Setup/preload, bar, onboarding, browser and input/capture binding | 8 | 135 | 135 | 0 | 0 |
| Windows handover/extended keys/readback/pixels/apps and Linux launch | 6 | 173 | 172 | 1 | 0 |
| Clipboard, setup voice and local service tests | 3 | 34 | 34 | 0 | 0 |
| **Total complete runs** | **28** | **690** | **685** | **5** | **0** |

The Linux AT-SPI adapter suite (\`test/linux-controls.test.js\`) was run separately. Its first two tests passed: it checks X11/session/abort preconditions and checks that the helper is invoked with isolated Python flags, a bounded process, stdin payload, sanitized environment and cancellation signal. The third test spins up multiple Python child-process scenarios with in-memory fake Xlib/D-Bus modules; it did not complete within a 180-second targeted run in this environment. No full-suite TAP summary is available for that one file. Do not count it as a fully passing suite.

The first attempt at the guard/keyboard/platform group could not resolve \`ws\`; after adding the temporary test-only resolver stub, the full group passed with the results above. The first attempt at the Windows extended-key suite could not resolve \`koffi\`; after adding the temporary resolver stub required by its own test-time module replacement, the rerun passed. The initial failed environment attempts are not counted in the complete-run totals.

**What these results establish:** the listed Node suites executed against mocked Electron/native/DBus/Xlib/browser/clipboard/service dependencies and synthetic windows/controls. Their assertions passed in the stated TAP groups. The Linux AT-SPI helper's full fake-process matrix remains incomplete.

**What these results do not establish:** no full Electron packaging/build, real Windows UIA session, real macOS Accessibility session, real Linux AT-SPI desktop, physical keyboard/mouse input, live provider session, real model inference or production end-to-end action was run. The 28 completed test files and 690 TAP cases must not be described as a full project test or as security certification.

## 5. Batch conclusion

Batch 82 adds **41 new, ZIP-verified unique paths in 41 one-file commits**: 12 UI/CLI assets and 29 focused regression test sources. The principal actionable hardening items are: remove the static inline-style block from the overlay CSP; provide a static accessible name for the helper tile before async initialization; add a disposer for the setup bridge listener if the bridge becomes long-lived; keep the shared \`style.cssText\` and SVG \`innerHTML\` builders restricted to trusted local data; and attach a sanitized rejection handler to the CLI's top-level promise. No functional production logic was changed in this batch.

After this batch, the Opensky subtree contains **155 / 671** ZIP catalogue source paths; **516 Opensky catalogue paths remain**, and all nine other projects still require their own source-first review/import. The batch report is a detailed checkpoint, not a claim that the whole Opensky project or all ten archives are complete.
