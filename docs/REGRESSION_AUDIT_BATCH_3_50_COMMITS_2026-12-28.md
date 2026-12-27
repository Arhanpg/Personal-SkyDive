# Supplemental regression audit — batch 3 (50 commits)

**Repository:** `Arhanpg/Personal-SkyDive`  
**Audit date:** 2026-12-28  
**Scope:** 50 additional upstream commits, five from each of the ten ranked implementations.

## Executive summary

This third batch adds 50 commit-level samples, bringing the three documented samples to **150 unique upstream commit SHAs**. It identifies one additional source-level reliability finding in ZeroDrag (F-04, P3). The three earlier findings (F-01 through F-03) remain present in the latest upstream default-branch snapshots checked on 2026-12-28.

**Current findings:** F-01/P2 and F-02/P2 (startup/safety reliability); F-03/P3 (loopback URL/proxy classification); F-04/P3 (best-effort Job Object supervision). All four remain OPEN. No upstream fixes were applied.

## Findings

### F-01 — P2 — Opendive Windows stop-marker startup race — OPEN

The current upstream `main` still publishes `opendive.pid` before arming the stop-request watcher. The watcher (`src/core/stopRequest.ts`) unconditionally removes `stop.request` before polling. A CLI caller can observe the PID and write a stop marker in the gap between PID publication and watcher initialization; watcher initialization can then delete that fresh request as though it were residue.

Current-source references:
- [main.ts around PID publication and watcher startup](https://github.com/BOT-HARI-01/opendive/blob/main/src/electron/main.ts#L6267-L6274), current blob `3053984346e5ec42b30b51ae51b44a475fe35fdf`.
- [stopRequest.ts watcher initialization](https://github.com/BOT-HARI-01/opendive/blob/main/src/core/stopRequest.ts#L19-L29), current blob `6e6b44de89a64938241097dd42938ca56744b2c6`.

Recommended correction: arm the watcher before publishing the PID, or use an explicit ready handshake/unique request token so a newly created marker cannot be mistaken for residue. Add a deterministic test that writes the request after PID publication but before watcher activation.

### F-02 — P2 — Freefall Windows Escape watcher spawn failure is ignored — OPEN

The current upstream `session_worker.rs` still discards the result of spawning the dedicated `freefall-esc-watcher` thread (`let _ = ...spawn(...)`). If thread creation fails, session startup continues without the documented emergency Escape watcher. No readiness gate prevents autonomous activity from proceeding without this safety mechanism.

Current-source reference: [session_worker.rs around Escape watcher startup](https://github.com/voyager67/freefall-windows/blob/main/clients/windows-app/src-tauri/src/session_worker.rs#L51-L75), current blob `3012719223faa7419fb4b353f5882b8d5fc6d156`.

Recommended correction: propagate the spawn error or expose a watcher-ready state and refuse to start an active session until the watcher is running. Add an injectable thread-spawn failure test.

### F-03 — P3 — ZeroDrag loopback URL detection uses hostname prefixes — OPEN

The Gemini and Anthropic adapters still decide whether an HTTP endpoint is loopback using lowercase string-prefix checks. A remote host such as `localhost.attacker.example` or `127.0.0.1.attacker.example` can satisfy those prefixes. The code then applies `no_proxy()` to that request, bypassing a configured HTTP proxy. This is a URL-authority classification error, not proof that a request is sent to a local IP.

Current-source references:
- [gemini.rs loopback classifier and client builder](https://github.com/GeekLuffy/ZeroDrag/blob/main/crates/zerodrag-llm/src/gemini.rs#L331-L347), current blob `882e79f1d752189530e7ff17b3f776bbaac5b2ce`.
- [anthropic.rs loopback classifier and client builder](https://github.com/GeekLuffy/ZeroDrag/blob/main/crates/zerodrag-llm/src/anthropic.rs#L250-L266), current blob `aa31594f93552134d93ecedf22f2565eefd55d14`.

Recommended correction: parse the URL and compare the parsed host exactly; use an IP parser to check actual loopback addresses. Add positive cases for localhost, 127.0.0.1 and [::1] with ports, and negative cases for suffix-hostnames, userinfo, lookalike IPs and malformed URLs.

### F-04 — P3 — ZeroDrag UIA worker can silently run without Job Object supervision — OPEN

The Windows UIA worker implementation creates a kill-on-close Job Object with an optional return type, then silently falls back to handle value `0` when creation/configuration fails. If creation succeeds, it also discards the result of `AssignProcessToJobObject`. The function still returns a `SupervisedWorker` in either case. The explicit `Drop` implementation does kill and wait for the child during ordinary teardown, but the kill-on-close safeguard is not guaranteed if setup/assignment fails; a child blocked inside a UIA call may therefore outlive an abruptly terminated parent instead of being collected by its Job Object.

Current-source reference: [uia.rs Job Object creation and assignment](https://github.com/GeekLuffy/ZeroDrag/blob/main/crates/zerodrag-win/src/uia.rs#L741-L793), current blob `8a1115e4e9f5a4e9097f9b0b12229fb81945b2b3`.

Recommended correction: treat Job Object setup and process assignment as checked prerequisites for the supervised path, or explicitly surface a degraded mode with a tested fallback. Add injectable tests for creation/configuration and assignment failures, plus a Windows integration test that verifies child termination after parent teardown/crash. Severity is P3 because the failure affects exceptional startup/termination paths; the normal explicit-drop path still kills the child.

## Cross-project regression notes

- **Opensky:** reviewed X11/Hyprland window visibility and scaling, macOS hotkey layout translation, localization, and local speech/model child-process restart paths. Preserve user focus/visibility and avoid turning a stalled local provider into an unbounded restart loop. No additional finding was confirmed from the sampled changes.
- **Open Skydive (Valen):** checked natural-language annotation intent, locale-aware date/duration parsing, dictionary word boundaries and quota retry scheduling. Keep ambiguous date/time expressions and provider retry deadlines covered by negative tests; do not repeat a side effect after a retryable response if the first action may already have been accepted.
- **Windows Skydive:** reviewed focused-tab sharing, native-host reconnection, startup-at-login, DOM query limits and activity overlays. The startup-at-login documentation explicitly leaves real registry writes and actual Windows sign-in validation untested; offline settings tests are partial evidence only.
- **openSkydive (ThinkFlowLab):** reviewed one-window keyboard permissions, full-name control matching, task-local element identity and X11 focus restoration. Patch-only driver changes need testing against the exact pinned driver version, not merely the Python wrapper.
- **localdive:** reviewed macOS AX row naming, main-thread keyboard-layout access, fresh-process CLI imports, missing AXEnabled values and one-time stale-target retries. A retry must not replay a previously successful non-idempotent action.
- **Freefall for Windows:** the selected window contains one substantive code-bearing release commit plus four documentation/README changes. The code-bearing change includes a Windows chord guard and autonomous mode changes; this is a thinner implementation sample than five code commits. The Escape watcher defect in F-02 remains present in current source.
- **ZeroDrag:** reviewed provider usage parsing, UIA caching, worker isolation, local change verification, abort-time mouse releases and display-capture exclusion read-back. F-03 and F-04 are retained as source-level findings pending tests.
- **OpenDive (elreco):** reviewed pnpm/Windows Codex discovery, CUA selected-window scoping and image-sharing gates, normalized window search, benchmark tests and keyboard-check documentation. The merge adds explicit warnings that screenshots/text can contain private values; platform/driver integration remains to be verified.
- **Opendive (BOT-HARI-01):** reviewed Windows key aliases, DirectShow capture, Whisper executable discovery, cross-platform launch behavior and theme IPC. The startup stop-marker race F-01 remains present in current source.
- **Jiwa:** reviewed consequential-action policy, secret handoff, email draft identity checks, live speech continuation, target freshness and task-plan behavior. New tests cover negation, stale views and duplicate sends; this sampling pass did not execute them.

## Sample register — 50 additional commits

The following are exact upstream commit SHAs. Each project contributes five commits. This register is separate from the 100 commit IDs recorded in batches 1 and 2.

### 01 Opensky (`saadkamal/opensky`)
- [`f87bdacb58642c8e98f41f19eb4a386b706a0fcd`](https://github.com/saadkamal/opensky/commit/f87bdacb58642c8e98f41f19eb4a386b706a0fcd) — Hyprland blur and question-bar visibility regression coverage.
- [`4bc827a6ce8cca8480f8338853ffc5dcd4684d37`](https://github.com/saadkamal/opensky/commit/4bc827a6ce8cca8480f8338853ffc5dcd4684d37) — Hyprland scale and window-size handling, with startup tests.
- [`4001791deb916201a00ad31d8a33725d4a4de068`](https://github.com/saadkamal/opensky/commit/4001791deb916201a00ad31d8a33725d4a4de068) — macOS shortcut mapping across non-US keyboard layouts.
- [`c7533b44dd878fdaa74196789fa013b3a5410171`](https://github.com/saadkamal/opensky/commit/c7533b44dd878fdaa74196789fa013b3a5410171) — Korean and Chinese error-string localization.
- [`8a1501072c76b2384abf550d0e174cb344de5406`](https://github.com/saadkamal/opensky/commit/8a1501072c76b2384abf550d0e174cb344de5406) — restart/recovery handling for stalled local speech and AI services.

### 02 Open Skydive (Valen Team) (`Valen-Team/open-skydive`)
- [`d6bb2e1c454f7c6efed64b52d30ab25c57639d79`](https://github.com/Valen-Team/open-skydive/commit/d6bb2e1c454f7c6efed64b52d30ab25c57639d79) — Portuguese clear-annotation intent and negative command tests.
- [`d8b097a21c004a8e3edbd47971d333251c9f6be9`](https://github.com/Valen-Team/open-skydive/commit/d8b097a21c004a8e3edbd47971d333251c9f6be9) — localized calendar event duration parsing.
- [`1b30aa0138aa21dbca08bc96c034baf4da7898aa`](https://github.com/Valen-Team/open-skydive/commit/1b30aa0138aa21dbca08bc96c034baf4da7898aa) — keyboard shortcut navigation and settings focus summary.
- [`4b7d676bc2c5072abbdb205a1f6657d3c78731dd`](https://github.com/Valen-Team/open-skydive/commit/4b7d676bc2c5072abbdb205a1f6657d3c78731dd) — Unicode word-boundary dictation dictionary matching.
- [`74eead53232875abcec4d31e71ef7da6b63ef6fd`](https://github.com/Valen-Team/open-skydive/commit/74eead53232875abcec4d31e71ef7da6b63ef6fd) — reviewer Retry-After/backoff and deadline handling.

### 03 Windows Skydive (`DollarAkshay/Windows-Skydive`)
- [`f4330cb0fd14bdaa2b02dc31a6ac0dddfb58bac2`](https://github.com/DollarAkshay/Windows-Skydive/commit/f4330cb0fd14bdaa2b02dc31a6ac0dddfb58bac2) — focused Chrome-tab read, status and last-read reporting.
- [`e8278a22a9a922a34f40b8ef30b5209dbf1168a82a`](https://github.com/DollarAkshay/Windows-Skydive/commit/e8278a22a9a922a34f40b8ef30b5209dbf1168a82a) — native-host connection status and legacy extension handling.
- [`648230152e57ba24dd375aac5e11ecdea5bd2629`](https://github.com/DollarAkshay/Windows-Skydive/commit/648230152e57ba24dd375aac5e11ecdea5bd2629) — Windows sign-in startup and UI scale preferences.
- [`884e6ae85fdf9dbd5285b05df980f4a3bbc11b86`](https://github.com/DollarAkshay/Windows-Skydive/commit/884e6ae85fdf9dbd5285b05df980f4a3bbc11b86) — read-only DOM queries over the shared Chrome tab.
- [`2194d3ee85dd80b4928c2730bb883499b007a4b2`](https://github.com/DollarAkshay/Windows-Skydive/commit/2194d3ee85dd80b4928c2730bb883499b007a4b2) — desktop activity indicators, notifications and agent guide.

### 04 openSkydive (ThinkFlowLab) (`ThinkFlowLab/openSkydive`)
- [`72e0fb1affbb0944f5c43f1f26550bbf0537a46c`](https://github.com/ThinkFlowLab/openSkydive/commit/72e0fb1affbb0944f5c43f1f26550bbf0537a46c) — bind one Windows keyboard shortcut to its approved process/window.
- [`469bbb68e72c832cacabbc87bb608e977bc8033e`](https://github.com/ThinkFlowLab/openSkydive/commit/469bbb68e72c832cacabbc87bb608e977bc8033e) — match one enabled accessibility control by full name.
- [`6ad2424568cfb223a826192570277947ee83d6d9`](https://github.com/ThinkFlowLab/openSkydive/commit/6ad2424568cfb223a826192570277947ee83d6d9) — prevent prior-task window references and improve refusal outcomes.
- [`eb97b76d87818099f3ce241adaf0bec4be6bf3f2`](https://github.com/ThinkFlowLab/openSkydive/commit/eb97b76d87818099f3ce241adaf0bec4be6bf3f2) — Linux driver patch set for numbers, lists, spreadsheet and focus cases.
- [`b549b1285233a786bc4d794eedba77c8b5858710`](https://github.com/ThinkFlowLab/openSkydive/commit/b549b1285233a786bc4d794eedba77c8b5858710) — restore X11 keyboard focus to the previously active window.

### 05 localdive (`EschatiaLabs/localdive`)
- [`f885202d41086291237247573fabf5897fb53dd9`](https://github.com/EschatiaLabs/localdive/commit/f885202d41086291237247573fabf5897fb53dd9) — name macOS accessibility rows from their contained text.
- [`5453ea59cf9b40b01b5e3de75d4735b54e86e150`](https://github.com/EschatiaLabs/localdive/commit/5453ea59cf9b40b01b5e3de75d4735b54e86e150) — read the macOS keyboard layout on the main thread.
- [`d8666c56467a4a90c61302093468f38799a62970`](https://github.com/EschatiaLabs/localdive/commit/d8666c56467a4a90c61302093468f38799a62970) — load localdive.ledger directly for fresh-process CLI reports.
- [`d5cb4279d3de77326a9483a6d2d0273811acbe31`](https://github.com/EschatiaLabs/localdive/commit/d5cb4279d3de77326a9483a6d2d0273811acbe31) — treat absent AXEnabled as usable; only explicit false disables.
- [`932d920b9426c5e39264aed4c10c913ff2d7ea76`](https://github.com/EschatiaLabs/localdive/commit/932d920b9426c5e39264aed4c10c913ff2d7ea76) — retry a missed target once when the screen changes.

### 06 Freefall for Windows (`voyager67/freefall-windows`)
- [`eae74a2f18953bbe9937831253b6788a240581a2`](https://github.com/voyager67/freefall-windows/commit/eae74a2f18953bbe9937831253b6788a240581a2) — v0.4.0-beta.1: Windows high-risk chord guard and autonomous execution changes.
- [`c9b77a7fc61c3069bd0e56db468a28897c6ba0a0`](https://github.com/voyager67/freefall-windows/commit/c9b77a7fc61c3069bd0e56db468a28897c6ba0a0) — documentation website upload.
- [`e4b18eb8c53ccab845ce85c23e9b546bcdc34bd1`](https://github.com/voyager67/freefall-windows/commit/e4b18eb8c53ccab845ce85c23e9b546bcdc34bd1) — README upload.
- [`475ae8d6f02275aec3671ff6f4ed9e5ae73adc2b`](https://github.com/voyager67/freefall-windows/commit/475ae8d6f02275aec3671ff6f4ed9e5ae73adc2b) — escaped README upload duplicate.
- [`b6c0229a6e135ff0fc4e18c404cbab84d8a84a8b`](https://github.com/voyager67/freefall-windows/commit/b6c0229a6e135ff0fc4e18c404cbab84d8a84a8b) — README attribution edit.

### 07 ZeroDrag (`GeekLuffy/ZeroDrag`)
- [`dd15d7be57158cd25bf62be44bea60a748b1edc6`](https://github.com/GeekLuffy/ZeroDrag/commit/dd15d7be57158cd25bf62be44bea60a748b1edc6) — provider token-usage reporting and browser/text-first planning.
- [`8cb0e445c424a901365983ef7649d67aabafe607`](https://github.com/GeekLuffy/ZeroDrag/commit/8cb0e445c424a901365983ef7649d67aabafe607) — UIA bounds cache and reusable DXGI capture buffers.
- [`e4a1918bf8aab0fdf7dbb0a13e095bbc9ea4af7f`](https://github.com/GeekLuffy/ZeroDrag/commit/e4a1918bf8aab0fdf7dbb0a13e095bbc9ea4af7f) — Windows UIA worker moved into a child process with Job Object supervision.
- [`8e624edb972c4a0c5ce3a11a69db9087b71b9384`](https://github.com/GeekLuffy/ZeroDrag/commit/8e624edb972c4a0c5ce3a11a69db9087b71b9384) — local expect_change predicate using ROI/UIA diffs.
- [`37accc7976bac93e9abc70c85ae2d395eea5fd4d`](https://github.com/GeekLuffy/ZeroDrag/commit/37accc7976bac93e9abc70c85ae2d395eea5fd4d) — abort-time mouse release recovery and capture-exclusion read-back.

### 08 OpenDive (elreco) (`elreco/opendive`)
- [`e8d0053b8ea52b976c819ecd5aa57f36f13e4567`](https://github.com/elreco/opendive/commit/e8d0053b8ea52b976c819ecd5aa57f36f13e4567) — Codex CLI discovery under pnpm/Windows installation.
- [`354dcb470f9960a9674b88bfac461c7b494b96fe`](https://github.com/elreco/opendive/commit/354dcb470f9960a9674b88bfac461c7b494b96fe) — Cua live window views, input scoping and model capability filtering.
- [`8c7bd4976ce261aa3af55426ced35a8697a273b6`](https://github.com/elreco/opendive/commit/8c7bd4976ce261aa3af55426ced35a8697a273b6) — English/French benchmark filter-link tests.
- [`8066e785726a1cb333fba35e0c550dcc61d8af92`](https://github.com/elreco/opendive/commit/8066e785726a1cb333fba35e0c550dcc61d8af92) — accent-insensitive normalized window search.
- [`6b2d9abd240d17cd3ab5b69b66d62991fcc4295b`](https://github.com/elreco/opendive/commit/6b2d9abd240d17cd3ab5b69b66d62991fcc4295b) — keyboard-check documentation update.

### 09 Opendive (BOT-HARI-01) (`BOT-HARI-01/opendive`)
- [`5b78f1de38a86939cc5fa1ca58f727966c853dca`](https://github.com/BOT-HARI-01/opendive/commit/5b78f1de38a86939cc5fa1ca58f727966c853dca) — accept supported key aliases in the Windows input bridge.
- [`bf2beeba6528826f302657657ea1fc00094beaa3`](https://github.com/BOT-HARI-01/opendive/commit/bf2beeba6528826f302657657ea1fc00094beaa3) — DirectShow microphone capture on Windows.
- [`2de7aeca544e690968a3b07745a621081bbc4814`](https://github.com/BOT-HARI-01/opendive/commit/2de7aeca544e690968a3b07745a621081bbc4814) — discover whisper-server.exe on Windows.
- [`70443eff4a32208ff47ed80bc59569b335818a5f`](https://github.com/BOT-HARI-01/opendive/commit/70443eff4a32208ff47ed80bc59569b335818a5f) — cross-platform npm start launcher.
- [`b203dd5f3acc59ee85ad08e84d41ecdda5ee81ed`](https://github.com/BOT-HARI-01/opendive/commit/b203dd5f3acc59ee85ad08e84d41ecdda5ee81ed) — theme UI and agent cursor from Settings.

### 10 Jiwa (`AryaBandhu/jiwa`)
- [`98a402b7352f3b898c5ad6f19c5b064f757d5dbc`](https://github.com/AryaBandhu/jiwa/commit/98a402b7352f3b898c5ad6f19c5b064f757d5dbc) — hands-free navigation, consequential-action policy and secret handoff.
- [`517a619e59c4d73a7fc02788db6738f696c9a319`](https://github.com/AryaBandhu/jiwa/commit/517a619e59c4d73a7fc02788db6738f696c9a319) — AIMLAPI provider integration merge.
- [`21855caa6e91654d8ce1532fef7a8a6bde4c1cd4`](https://github.com/AryaBandhu/jiwa/commit/21855caa6e91654d8ce1532fef7a8a6bde4c1cd4) — Hindi/Hinglish cost keyword support.
- [`876e11f152b6637440854a0f546fe719cfac7edc`](https://github.com/AryaBandhu/jiwa/commit/876e11f152b6637440854a0f546fe719cfac7edc) — Jiwa 0.9.0 preview preparation and regression suites.
- [`84b216f2b1f57f9c3bc58892df915893d62ce0b6`](https://github.com/AryaBandhu/jiwa/commit/84b216f2b1f57f9c3bc58892df915893d62ce0b6) — Jiwa 0.8.0 visual targeting, ordered plans and conversation memory.

## Coverage, evidence and limitations

- **Batch 3 sample:** 50 unique commit SHAs, five per ranked project.
- **Cumulative commit sample:** 150 unique commit SHAs across the three reports (50 + 50 + 50). These are commit-level samples, not a complete history review or complete source-tree audit.
- **Findings:** four open source-level findings across the three batches: F-01/P2, F-02/P2, F-03/P3 and F-04/P3. No finding is marked fixed by this report.
- **Current-source recheck:** F-01 to F-04 were checked against the current upstream default-branch files listed next to each finding. Current-branch blob SHAs are recorded for later comparison.
- **Test execution:** NOT RUN in this pass. The upstream commits add or update tests, but their suites were not executed here. No builds, live provider requests, physical desktop input, Windows registry operations, Windows sign-in or Windows Job Object failure-injection tests were run.
- **Code changes:** no upstream implementation code was modified. This pass adds only a research report and index updates in Personal-SkyDive.
- **ZIP-source import:** unchanged. Opensky remains 278/671 source files imported; the other nine full source-tree imports remain pending. Commit sampling does not increment file-import counters.
- **Audit boundary:** reviewed commit patches and relevant current-source excerpts. This is not a complete line-by-line audit of the ten projects, nor a security certification. Platform-specific behavior and every runtime path need their own tests.

## Recommended next verification sequence

1. Reproduce F-01 with a deterministic Windows stop-marker startup race test, then fix watcher/PID ordering.
2. Inject Escape-watcher thread-spawn failure for F-02 and prove active sessions cannot run without watcher readiness.
3. Add URL-parser unit cases for F-03 and confirm proxy selection for both loopback and deceptive suffix-hostnames.
4. Inject Job Object creation/configuration/assignment failures for F-04 and verify worker lifetime on Windows.
5. Run each project's focused test suite on its supported OS before promoting any fix; retain PASS/FAIL/BLOCKED/NOT RUN outcomes with exact commands and environment.

---
*Audit date: 2026-12-28. Sample excludes all commit SHAs listed in batches 1 and 2.*
