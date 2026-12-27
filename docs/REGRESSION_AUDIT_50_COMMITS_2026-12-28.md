# Supplemental regression audit — 50 upstream commits

**Audit date:** 2026-12-28  
**Scope:** 50 recent commits, five commits from each of the ten ranked implementations.  
**Method:** GitHub commit metadata and diffs were inspected; selected security-sensitive and stateful paths were fetched at the reviewed commit for focused source review. This is a commit-sample regression review, not a complete audit of every commit or every file in the ten ZIP snapshots.

## Executive result

- **50 commits reviewed** across all ten upstream repositories (5 × 10).
- **2 actionable code-level reliability findings** recorded below.
- **0 runtime test suites executed in this audit session.** No build, real Windows/macOS desktop run, live model/provider request, or end-to-end action was performed.
- No upstream implementation source was changed by this review. The changes in this repository are audit documentation only.
- The previously recorded ZIP-source import status is unchanged: Opensky has 278/671 source files imported on this repository's `main`; the other nine full source trees and the remaining Opensky files are still in companion ZIPs and were not mounted in this session. This report must not be treated as a replacement for the ZIP-exact, file-by-file audit or import process.

The repository's internal QA contract requires explicit evidence and PASS/FAIL/BLOCKED/NOT RUN/FLAKY status. Accordingly, source-review observations below are not presented as runtime certification.

## Findings

### F-01 — Windows CLI stop request can be lost during application startup

**Severity:** P2 — reliability of a user-requested stop  
**Project:** Opendive (BOT-HARI-01)  
**Reviewed commit:** [d31d358](https://github.com/BOT-HARI-01/opendive/commit/d31d3587248616f2228d9e48cded2189e618a955)

**Evidence**
- `src/electron/main.ts` calls `writePidFile()` and then calls `watchStopRequests(...)` on Windows.
- `src/core/stopRequest.ts` implements `watchStopRequests()` by unconditionally removing `stop.request` before starting its polling interval.
- `requestStop()` first checks that the PID exists, then writes `stop.request`.

**Failure window**
A caller can observe the newly published PID and issue `opendive stop` after `writePidFile()` but before `watchStopRequests()` is registered. The stop command writes the marker; the watcher then starts and deletes that marker as though it were stale. The stop request is lost. This is a source-level race identified from call ordering; it was not reproduced on a Windows runtime here.

**Recommended correction**
Arm the watcher before publishing the PID file, or use a startup handshake that cannot delete a valid request for the current process. Include the target PID in the marker and validate it. Add a deterministic test that injects a stop request between PID publication and watcher activation and asserts that the active task is stopped exactly once.

**Status:** Source-level finding; runtime reproduction and fix verification **NOT RUN**.

### F-02 — Freefall can silently start without its global Escape watcher

**Severity:** P2 — safety-control initialisation observability  
**Project:** Freefall for Windows  
**Reviewed commit:** [879957a](https://github.com/voyager67/freefall-windows/commit/879957a468c73e19dfec90f97ccd8cb3836e005d)

**Evidence**
- `clients/windows-app/src-tauri/src/session_worker.rs` creates the `freefall-esc-watcher` thread with `std::thread::Builder::spawn`.
- The returned `Result` is assigned to `let _`, so a thread-creation failure is discarded.
- The session worker itself uses `.expect("spawn session worker thread")`, which makes the contrast explicit: failure to start the session worker is surfaced, while failure to start the global Escape watcher is not.

**Impact**
If the operating system refuses to create the watcher thread, the app can proceed without reporting that the independent global Escape path did not initialise. The audit did not demonstrate that thread creation fails in normal operation; the finding is the missing failure handling and readiness signal.

**Recommended correction**
Treat watcher startup as a required initialisation step: propagate the spawn error or expose an explicit safety-readiness state and block autonomous operation until the watcher is confirmed active. Add a test seam around thread creation so failure is observable and cannot leave the agent running with a falsely healthy safety state.

**Status:** Source-level finding; injected thread-spawn failure and Windows runtime verification **NOT RUN**.

## Cross-project regression watchpoints

These are targeted test recommendations or areas where the reviewed patches change important behavior. They are **not confirmed defects**.

| Project | Reviewed behavior | Regression tests to retain or add |
|---|---|---|
| Opensky | Windows bar sizing/DPI rounding; late checkbox state vs focus ring; Windows speech memory residency; custom Whisper language guidance; non-US keyboard key mapping | Test 100/125/150/175/200% scaling and title-bar sizes; delayed checkbox state after focus-only frames; low-memory Whisper recovery; multilingual custom-server configuration; key mapping with the target window's keyboard layout. |
| Open Skydive (Valen) | Saved workflow rehearsal, selection/export and import review; voice request persistence across mute; Windows long-path document staging | Ensure rehearsal never invokes real side effects; imported workflow preview matches the exact exported selection; repeated mute/unmute never duplicates or cancels a finalized request; test MAX_PATH boundaries and cleanup of staged files. |
| Windows Skydive | Tailscale MagicDNS support; browser activity summaries and DOM page-size cap; opt-in screenshots and focus-aware input | Test MagicDNS host/port parsing and URL escaping; verify hostnames are appropriately disclosed/redacted in activity history; test UTF-16 limits with non-BMP characters; ensure no input uses a stale screenshot after focus changes. |
| ThinkFlowLab openSkydive | Installed stop acknowledgement and scripted grid checks; release comparison baselines; multi-platform SkyBench trials | Keep explicit negative tests for stop latency and post-stop input; bind cached baseline metadata to app build and driver version as well as commit/OS/model/task set; test missing or mismatched baseline cache; avoid treating a single attempt per task as statistical evidence. |
| localdive | `--app` scope enforcement, dry-run parity, unfinished-task resume, Qt Quick accessibility coordinates, Playwright MCP browser controls | Test that dry-run and live scope decisions match; resume warns about duplicated prior steps and re-applies limits; browser target/page identity is revalidated after approval; navigation redirects, dialog handling, cancellation and browser-process cleanup are covered. |
| Freefall for Windows | Physical Escape watcher, stop queue/scroll/live loops, Windows UIA roles, microphone processing and Windows input aliases | Require a visible readiness/error state for the Escape watcher; prove stop clears every queue, loop, mic and TTS path; test physical-vs-synthetic Escape interactions, app idle state, reconnect and cooldown behavior on real Windows. |
| ZeroDrag | Right-Ctrl PTT stale-hook recovery; onboarding key parameter and provider-link allowlist; Mini island sizing | Test lost key-up, focus loss, rapid PTT taps and audio-thread handoff; ensure provider URLs remain exact allowlisted HTTPS values; test layout clipping at supported DPI and display scaling. |
| OpenDive (elreco) | Fresh native CUA control tokens; provider capability gating; benchmark switched to native selected-window evidence | Test that expired/reordered control tokens never dispatch; test empty/partial provider catalogues and capability mismatch; document that one attempt per task is descriptive, not statistically conclusive; repeat across seeds and machines before ranking claims. |
| Opendive (BOT-HARI-01) | Windows stop-file delivery, process environment casing, window enumeration/focus/close, Whisper console handling | Fix and test the startup stop-marker race (F-01); test stale PID, PID reuse, duplicate marker and watcher shutdown; test case-insensitive Windows environment allowlists without leaking secrets; validate HWND parsing and window lifecycle on Windows. |
| Jiwa | Destructive-intent parsing in English/Hindi/Hinglish; guarded desktop actions; multi-tool streaming; DeepSeek planning/voice | Expand negative/ambiguous/negated multilingual deletion cases; verify the entire streamed tool-call set before any side effect; test duplicate IDs, partial tool fragments, cancellation and delayed final negation; confirm cloud transcription is opt-in and disclosed. |

## Commit sample

Each group lists the five inspected commits. Short SHA links resolve to the exact upstream GitHub commit.

### 1. Opensky — `saadkamal/opensky`
1. [772397ad](https://github.com/saadkamal/opensky/commit/772397ad30fb2bc5b809b85af1abc16362c21c9e) — Windows bar keeps its own height from startup.
2. [cddddae](https://github.com/saadkamal/opensky/commit/cddddae9688d41d05c16aab8611fbc4f7ac94f03) — late checkbox state is not confused with a focus ring.
3. [6cb05ef](https://github.com/saadkamal/opensky/commit/6cb05ef03c22b67e31e7f9984b8a6668dc0fc22d) — keep speech responsive when Windows memory is full.
4. [314e565](https://github.com/saadkamal/opensky/commit/314e5658018117f22ebd5871940ce01025d8324b) — multilingual custom Whisper server guidance.
5. [cad0c568](https://github.com/saadkamal/opensky/commit/cad0c568cf008e2ab9f4d2668f4729bc2809afff) — map symbols to keys for the active Windows keyboard layout.

### 2. Open Skydive (Valen Team) — `Valen-Team/open-skydive`
1. [c5a4c35](https://github.com/Valen-Team/open-skydive/commit/c5a4c35ff475cd6fea41da5fc1286d2b33d654bc) — rehearse saved workflows locally with sample values.
2. [968ac17](https://github.com/Valen-Team/open-skydive/commit/968ac175a3d3a7fef50090c753f2a0b66bb12697) — keep finalised voice requests across repeated mute events.
3. [20bda6f](https://github.com/Valen-Team/open-skydive/commit/20bda6f734f235aa81a60268681c0e48b1ba5ab6) — filter saved workflows and export a selection.
4. [fa0f980](https://github.com/Valen-Team/open-skydive/commit/fa0f980a2821136abd07dccd374a34a7c94a9575) — review changes before importing saved workflows.
5. [b78886e](https://github.com/Valen-Team/open-skydive/commit/b78886e894b94812df0ef37dbe1ecfb14f18fb4b) — respect Windows MAX_PATH in document staging and copies.

### 3. Windows Skydive — `DollarAkshay/Windows-Skydive`
1. [0f62afa](https://github.com/DollarAkshay/Windows-Skydive/commit/0f62afa170011ad50c09bc6c3d89f1ce3fbb6054) — support Tailscale MagicDNS names.
2. [fca62ff](https://github.com/DollarAkshay/Windows-Skydive/commit/fca62ffa6f4a866c80016522b0e8c536d850b418) — browser hostnames, result counts and 25,000 UTF-16 DOM-page limit.
3. [5ea5cf7](https://github.com/DollarAkshay/Windows-Skydive/commit/5ea5cf749ea635c021a00254f51a487d72942989) — browser activity filter and searchable summaries.
4. [f0e086e](https://github.com/DollarAkshay/Windows-Skydive/commit/f0e086ef09dc5e4304d64b95c06050519c138144) — screenshots opt-in and focus-aware input.
5. [090b342](https://github.com/DollarAkshay/Windows-Skydive/commit/090b342252ecfa991a2539002587eb19f566d607) — v0.2.2 release/tag validation.

### 4. openSkydive (ThinkFlowLab) — `ThinkFlowLab/openSkydive`
1. [0440a12](https://github.com/ThinkFlowLab/openSkydive/commit/0440a129cbdd81efa526c50e1cdefa224fb4208b) — per-task time and verified release outcomes.
2. [fb6720b](https://github.com/ThinkFlowLab/openSkydive/commit/fb6720be2ba9899ab1e16a06b3cc13fd4703287b) — installed stop acknowledgement and scripted grid measurements.
3. [35c5daf](https://github.com/ThinkFlowLab/openSkydive/commit/35c5daff85a83de823f568ac8044b30dddf88cc6) — installed-release SkyBench trials across platforms.
4. [2a1da2e](https://github.com/ThinkFlowLab/openSkydive/commit/2a1da2ef0887066fc5202f12b3e9bbf99207b6c5) — cap release task attempts and use saved warm results.
5. [8d32ea5](https://github.com/ThinkFlowLab/openSkydive/commit/8d32ea57bd1aa0353c2e84e0d9978b3e57b0af4d) — start release checks from main for installer tags.

### 5. localdive — `EschatiaLabs/localdive`
1. [322e95f](https://github.com/EschatiaLabs/localdive/commit/322e95f5d40aff14b925eb66888a88d174f7200f) — enforce `--app` scope in dry runs and window naming.
2. [e53010b](https://github.com/EschatiaLabs/localdive/commit/e53010b2d0d1265a58f2c36b3f8ce283fa803fcb) — keep window actions inside the selected app.
3. [98a0719](https://github.com/EschatiaLabs/localdive/commit/98a0719834cbb7cd2960797b2f4ac023c98e9c08) — resume the last unfinished task from history.
4. [2f63d55](https://github.com/EschatiaLabs/localdive/commit/2f63d55b84f2e20d227005a46a7b1c511c84c4b2) — correct embedded Qt Quick accessibility coordinates.
5. [156e9fd](https://github.com/EschatiaLabs/localdive/commit/156e9fd3d31f061e03dd36cd27d5e44816174f81) — Playwright MCP browser controls under the safety policy.

### 6. Freefall for Windows — `voyager67/freefall-windows`
1. [879957a](https://github.com/voyager67/freefall-windows/commit/879957a468c73e19dfec90f97ccd8cb3836e005d) — v0.5.0-beta.2 Windows, live, API-key and microphone fixes.
2. [685db45](https://github.com/voyager67/freefall-windows/commit/685db453411baa30def549a9ec9d46aaa4ac5101) — global single-press Escape killswitch.
3. [14db9bd](https://github.com/voyager67/freefall-windows/commit/14db9bd73e260f9b106d2dbb275ea53456332dee) — stop scrolling/task queues on Escape or takeover.
4. [a985c0c](https://github.com/voyager67/freefall-windows/commit/a985c0ce6d434c9607510372b3a61c2ec835c9c5) — v0.5.0-beta.1 live talk-while-acting and Windows input hardening.
5. [f4e8a48](https://github.com/voyager67/freefall-windows/commit/f4e8a48a62f9d5c31bd0f9650b0cdb788e48cd94) — pin Pages workflow actions and add timeouts.

### 7. ZeroDrag — `GeekLuffy/ZeroDrag`
1. [aaa52ee](https://github.com/GeekLuffy/ZeroDrag/commit/aaa52eeaef69b4f256887607009553614890e946) — Mini and Compact Dynamic Island sizes.
2. [0b90baa](https://github.com/GeekLuffy/ZeroDrag/commit/0b90baa7550ac671decf1ea86b41f2b854b833b8) — fix onboarding key parameter and add provider-key links.
3. [54607c9](https://github.com/GeekLuffy/ZeroDrag/commit/54607c95adb67723dc9c3d5dd8c6d9f6f0cc1d77) — recover stale Right-Ctrl hook and clear stuck PTT state.
4. [e66cdf9](https://github.com/GeekLuffy/ZeroDrag/commit/e66cdf9114388dfc174eb3220839d4a5038e35e2) — document island and PTT fixes.
5. [f57792f](https://github.com/GeekLuffy/ZeroDrag/commit/f57792f711fe980b90f8412abab2ba93761f3d6b) — v1.5.0 release and changelog update.

### 8. OpenDive (elreco) — `elreco/opendive`
1. [99d9aae](https://github.com/elreco/opendive/commit/99d9aae624d8cca08dee2404d2d8b2d43d241f56) — compare eleven models on Windows tasks with CUA Driver.
2. [1fff3a9](https://github.com/elreco/opendive/commit/1fff3a95626a59b24d7325bc49cc7a2494abb721) — refresh benchmarks and separate native CUA results.
3. [d9a0014](https://github.com/elreco/opendive/commit/d9a0014ee800a2275ca09a4aa52ee678fff15998) — find pnpm-installed Codex CLI on Windows.
4. [d5afc03](https://github.com/elreco/opendive/commit/d5afc034cd35812384560e424182623fb5164804) — fresh control tokens for native CUA actions.
5. [60b462f](https://github.com/elreco/opendive/commit/60b462f6022bc2d4f75eb08d4b7698201a619fdb) — provider capability gating and background-tool requirements.

### 9. Opendive (BOT-HARI-01) — `BOT-HARI-01/opendive`
1. [9c1e703](https://github.com/BOT-HARI-01/opendive/commit/9c1e703eb60cbd8fc73e55b1bd0658aa0b0a5c00) — remove hard-coded shortcut from stop tooltip.
2. [bf87f9b](https://github.com/BOT-HARI-01/opendive/commit/bf87f9b98fa4e7518d57d8582d6ee3ca272f5c61) — hide Whisper server console window on Windows.
3. [d31d358](https://github.com/BOT-HARI-01/opendive/commit/d31d3587248616f2228d9e48cded2189e618a955) — deliver CLI stop on Windows using a request file.
4. [6f1d2b9](https://github.com/BOT-HARI-01/opendive/commit/6f1d2b9a8aca7753dd7d0b2dfa234dde76214256) — preserve case-insensitive Windows environment variables.
5. [e44810f](https://github.com/BOT-HARI-01/opendive/commit/e44810f029ec7b91e64332aef3ee837cbe20c42d) — list, focus and close windows on Windows.

### 10. Jiwa — `AryaBandhu/jiwa`
1. [860794b](https://github.com/AryaBandhu/jiwa/commit/860794b9504f76f3b02922bc84ab42efb1898ba7) — v0.9.5 guardrails, deletion intent and DeepSeek action fixes.
2. [b48f83c](https://github.com/AryaBandhu/jiwa/commit/b48f83c0d8b743a4cd4de5fa09635bdaefc3aaa1) — hands-free navigation and sensitive desktop action guards.
3. [b9dd05a](https://github.com/AryaBandhu/jiwa/commit/b9dd05ae92197f1dfff313b2e1add1a2b2bc903f) — integrate accepted PR #33.
4. [37796d5](https://github.com/AryaBandhu/jiwa/commit/37796d5de072c2e28410c6ef3f8202e4d6dcab0d) — AI/ML API provider integration.
5. [e2d4794](https://github.com/AryaBandhu/jiwa/commit/e2d479457058bc52a1b36c6efcf904442445747a) — setup recovery after a refused provider key.

## Next batch recommendation

Continue with the next 40–50 commits across all ten repositories, but prioritise:
1. the two startup/stop findings above and their regression tests;
2. security-sensitive approval, browser navigation, secrets and tool dispatch paths;
3. unreviewed source files from the ZIP snapshots, preserving ZIP checksums and pinned provenance;
4. local Windows execution of the targeted test cases before any implementation is called runtime-verified.

Do not increment the ZIP source-import counters from this commit-sample review.
