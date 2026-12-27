# Cross-Repository Regression Audit — Batch 01

**Audit date:** 28 December 2026  
**Scope:** 50 pinned upstream commits across all 10 ranked implementations (five commits per repository).  
**Audit type:** source-level regression review of commit metadata, diffs, changed code paths and accompanying test changes. This is a supplemental upstream-head review; it is not a ZIP-snapshot re-audit or runtime certification.

## Executive result

- **50 commits reviewed**, evenly distributed across all ten upstream repositories.
- One actionable reliability finding was identified: the dedicated Windows global Escape-watcher thread in Freefall ignores thread-start failure.
- Two follow-up validation watchpoints remain: OpenSkydive's new cached, single-pass release comparison; and Freefall's interaction between the physical Escape watcher and synthetic-input suppression.
- No other confirmed correctness or security defect was established from this commit sample. That is not evidence that the projects are defect-free.
- **No upstream project code was modified.** Changes in this repository are audit records only.
- **No upstream test suite was executed in this review session.** Test files and CI changes were inspected as evidence of intended coverage, not reported as passing tests.

## Scope and provenance boundary

The repository README records 278 of 671 Opensky source files imported into GitHub at Batch 85; the other nine ZIP source trees are still described as pending complete source-first import. The ten uploaded ZIPs are the source-of-truth snapshots for the original archive audit. Their source bodies are not available in this audit session, so the reviews below pin current upstream commits and must not be interpreted as proof that those commits are byte-identical to the ZIP snapshots.

The archive and upstream commit review are therefore separate evidence sets:

1. **Archive audit:** use the ZIP SHA-256 values and per-file manifests already documented in each `UPSTREAM.md`. Do not replace archive members with current upstream content when hashes differ.
2. **This regression batch:** review the exact upstream commit SHAs listed below. These are reproducible commit-diff references, not recovered ZIP commit SHAs.

The sample intentionally covers recent changes, not every commit ever made to the ten repositories.

## Findings

### F-01 — Freefall's dedicated global Escape watcher can fail to start silently

**Priority:** P2 — safety-path reliability / fail-visible gap  
**Repository:** `voyager67/freefall-windows`  
**Commit:** [`879957a468c73e19dfec90f97ccd8cb3836e005d`](https://github.com/voyager67/freefall-windows/commit/879957a468c73e19dfec90f97ccd8cb3836e005d)  
**Location:** `clients/windows-app/src-tauri/src/session_worker.rs`, `spawn_worker()`

The change introduces a dedicated thread that polls the physical Escape key and emits the global kill/overlay events. Its `std::thread::Builder::spawn(...)` result is assigned to `let _`, so an OS thread-creation error is discarded and startup continues without an explicit degraded-safety state or diagnostic.

This does **not** prove the entire stop system is unavailable: existing session/UI and input-hook stop paths remain in the project. It does mean the newly advertised dedicated global single-press watcher can be absent without the operator being told.

**Recommended regression fix:** handle the spawn result explicitly. On failure, surface a clear diagnostic and either disable autonomous input until a tested fallback is active or make the degraded stop path unmistakable. Add a test seam that forces thread creation to fail and verifies the app does not silently report normal safety readiness.

### F-02 — OpenSkydive release regression comparison has less repeat confirmation

**Priority:** P2 — validation watchpoint; no false-pass defect confirmed  
**Repository:** `ThinkFlowLab/openSkydive`  
**Commit:** [`2a1da2ef0887066fc5202f12b3e9bbf99207b6c5`](https://github.com/ThinkFlowLab/openSkydive/commit/2a1da2ef0887066fc5202f12b3e9bbf99207b6c5)  
**Locations:** `qa/release/release_compare.py`, `qa/release/release_verdict.py`, `.github/workflows/release-check.yml`

The workflow now compares a candidate pass with saved warm results for the prior release. The old same-reason-twice confirmation helper/test was removed. A valid cached baseline is checked against its commit SHA, platform, model, full task set and required valid runs, so the reviewed code does **not** support calling this a stale-cache mismatch bug.

The remaining risk is statistical: model-backed desktop tasks are variable, and the new gate no longer requires the same regression reason to recur in a second comparison round. Two warm runs per task are useful, but may still be sensitive to provider/model variance.

**Recommended regression coverage:** replay deliberately noisy outcomes, intermittent provider failures, changed model IDs, missing tasks, partial cache entries and cache-prefix fallback. Decide and document whether one valid adverse candidate pass is sufficient to block a release or must be labelled inconclusive pending a repeat. Keep paid test calls clearly disclosed.

### F-03 — Freefall Escape handling needs a physical-key-during-injection regression test

**Priority:** P2 — validation watchpoint; race not reproduced  
**Repository:** `voyager67/freefall-windows`  
**Commits:** [`685db453411baa30def549a9ec9d46aaa4ac5101`](https://github.com/voyager67/freefall-windows/commit/685db453411baa30def549a9ec9d46aaa4ac5101), [`879957a468c73e19dfec90f97ccd8cb3836e005d`](https://github.com/voyager67/freefall-windows/commit/879957a468c73e19dfec90f97ccd8cb3836e005d)  
**Location:** `clients/windows/src/win/monitor.rs`, `physical_escape_down()`

The physical-key poll deliberately returns false while `SYNTHETIC_ACTIVE` is set, to avoid treating the agent's own `SendInput` work as user takeover. That protects against false self-interruption, but leaves a narrow timing case worth testing: a physical Escape press and release entirely within the synthetic-input guard window may not be observed by this polling path.

No reproduction was performed, and other hooks may provide additional coverage. Add a Windows integration test that presses/releases Escape during an injected input sequence, including short and long sequences, and assert that the task and every local loop stop promptly.

## Per-repository review notes

### 1. Opensky — `saadkamal/opensky`

**Sample reviewed:** five commits.

- `772397ad30fb2bc5b809b85af1abc16362c21c9e` — initialise Windows bar sizing before the first render; inspect DPI/startup geometry.
- `cddddae9688d41d05c16aab8611fbc4f7ac94f03` — checkbox focus-ring/accessibility guard adjustment; inspect delayed focus and target freshness.
- `6cb05ef03c22b67e31e7f9984b8a6668dc0fc22d` — Windows Whisper memory-pressure handling; inspect process-memory API use and cleanup.
- `314e5658018117f22ebd5871940ce01025d8324b` — multilingual Whisper troubleshooting documentation only; no runtime change in this commit.
- `cad0c568cf008e2ab9f4d2668f4729bc2809afff` — Windows keyboard layout mapping for punctuation and non-US characters.

**Assessment:** no confirmed regression in the sampled changes. The Win32 memory-pressure path deserves actual Windows testing for structure layout, process permissions and behavior under real low-memory conditions; the reviewed tests are not a substitute for that platform run.

### 2. Open Skydive (Valen Team) — `Valen-Team/open-skydive`

**Sample reviewed:** five commits.

- `c5a4c35ff475cd6fea41da5fc1286d2b33d654bc` — local workflow rehearsal mode with sample values.
- `968ac175a3d3a7fef50090c753f2a0b66bb12697` — preserve the final committed voice request through repeated mute events.
- `20bda6f734f235aa81a60268681c0e48b1ba5ab6` — workflow library filtering, sorting, selection and export.
- `fa0f980a2821136abd07dccd374a34a7c94a9575` — review workflow changes before importing.
- `b78886e894b94812df0ef37dbe1ecfb14f18fb4b` — Windows path-length budgeting for document staging/copy operations.

**Assessment:** no confirmed regression in the sampled changes. The workflow import/export changes include stale-definition and selection-oriented tests; the Windows path-budget change includes long-path boundary coverage. Still validate document copy/open behavior on supported Windows versions and real Office/PDF applications.

### 3. Windows Skydive — `DollarAkshay/Windows-Skydive`

**Sample reviewed:** five commits.

- `0f62afa170011ad50c09bc6c3d89f1ce3fbb6054` — Tailscale MagicDNS names in MCP requests and Hermes URLs.
- `fca62ffa6f4a866c80016522b0e8c536d850b418` — browser hostnames/activity counts and larger DOM-page responses.
- `5ea5cf749ea635c021a00254f51a487d72942989` — Browser activity filter and searchable DOM-read summaries.
- `f0e086ef09dc5e4304d64b95c06050519c138144` — opt-in input screenshots, focus reporting and JPEG capture; native target freshness after focus changes.
- `090b342252ecfa991a2539002587eb19f566d607` — v0.2.2 release metadata and release-tag validation.

**Assessment:** no confirmed regression in the sampled changes. MagicDNS resolution retains an address/port validation path; the DOM response cap has bounded count/size checks; screenshot observation is made explicit. Follow-up platform validation should include large multibyte DOM responses, extension-to-native bridge behavior, stale accessibility targets after focus changes and release-tag mismatch rejection.

### 4. openSkydive (ThinkFlowLab) — `ThinkFlowLab/openSkydive`

**Sample reviewed:** five commits.

- `0440a129cbdd81efa526c50e1cdefa224fb4208b` — per-task release-trial timing and verified-outcome reporting.
- `fb6720be2ba9899ab1e16a06b3cc13fd4703287b` — installed-app stop acknowledgements and scripted grid-input measurement.
- `35c5daff85a83de823f568ac8044b30dddf88cc6` — three SkyBench job-application trials per installed release platform.
- `2a1da2ef0887066fc5202f12b3e9bbf99207b6c5` — three-attempt release-task policy and saved warm baselines; see F-02.
- `8d32ea57bd1aa0353c2e84e0d9978b3e57b0af4d` — trigger release checks from the installer workflow.

**Assessment:** outcome/coverage tests and installed-app measurement are meaningful improvements. The SkyBench run makes paid provider calls and the privacy/build docs describe that data flow; verify the release environment remains opt-in and that outputs do not contain unintended personal data. F-02 is the principal regression-test watchpoint for this project.

### 5. localdive — `EschatiaLabs/localdive`

**Sample reviewed:** five commits.

- `322e95f5d40aff14b925eb66888a88d174f7200f` — correct `--app` scope for dry-run window selection and duplicate titles.
- `e53010b2d0d1265a58f2c36b3f8ce283fa803fcb` — constrain switch/close/minimize to the selected app.
- `98a0719834cbb7cd2960797b2f4ac023c98e9c08` — explicit resume of last unfinished history task, with replay warning.
- `2f63d55b84f2e20d227005a46a7b1c511c84c4b2` — accessibility coordinates for embedded Qt Quick areas.
- `156e9fd3d31f061e03dd36cd27d5e44816174f81` — Playwright MCP browser navigation/click/type tools.

**Assessment:** no confirmed regression in the sampled changes. The browser integration routes actions through the existing executor and kill switch, checks policy decisions, re-reads the page after approval, compares the page/control context before acting, and redacts typed text from surfaced errors. The resume feature warns that work restarts from the beginning. Follow up with browser-tab identity/page-change tests and local/private URL policy appropriate to the operator's threat model.

### 6. Freefall for Windows — `voyager67/freefall-windows`

**Sample reviewed:** five commits.

- `879957a468c73e19dfec90f97ccd8cb3836e005d` — v0.5.0-beta.2 Windows/live fixes; see F-01 and F-03.
- `685db453411baa30def549a9ec9d46aaa4ac5101` — global physical Escape watcher.
- `14db9bd73e260f9b106d2dbb275ea53456332dee` — stop queue/continuous loops and add resume cooldown.
- `a985c0ce6d434c9607510372b3a61c2ec835c9c5` — v0.5.0-beta.1 live duplex, VAD, action journal and Windows input hardening.
- `f4e8a48a62f9d5c31bd0f9650b0cdb788e48cd94` — pin Pages workflow actions and add a job timeout.

**Assessment:** strongest safety-sensitive part of this sample. The stop path clears several local loops and the commits add tests for autonomy primitives. F-01 and F-03 should be addressed/validated before treating the dedicated global single-press stop as fully reliable. A Windows physical-device test is still required.

### 7. ZeroDrag — `GeekLuffy/ZeroDrag`

**Sample reviewed:** five commits.

- `aaa52eeaef69b4f256887607009553614890e946` — Mini Dynamic Island size and tighter Compact layout.
- `0b90baa7550ac671decf1ea86b41f2b854b833b8` — onboarding API-key parameter fix, provider help and key links.
- `54607c95adb67723dc9c3d5dd8c6d9f6f0cc1d77` — Right Ctrl PTT stale-hook recovery and first-release state reconciliation.
- `e66cdf9114388dfc174eb3220839d4a5038e35e2` — changelog for PTT/layout changes.
- `f57792f711fe980b90f8412abab2ba93761f3d6b` — v1.5.0 release and planner/verification changes.

**Assessment:** no confirmed regression in the sampled changes. The provider-key URL action uses an exact allowlist of preset URLs and rejects non-HTTPS/unlisted URLs in the inspected patch. PTT recovery has dedicated state-handshake tests. Validate physical keyboard hook recovery, sleep/resume and multi-monitor layout on Windows hardware.

### 8. OpenDive (elreco) — `elreco/opendive`

**Sample reviewed:** five commits.

- `99d9aae624d8cca08dee2404d2d8b2d43d241f56` — 11-model Windows comparison using Cua Driver and a changing native control list.
- `1fff3a95626a59b24d7325bc49cc7a2494abb721` — refresh Windows benchmark and separate screenshot-only/native Cua results.
- `d9a0014ee800a2275ca09a4aa52ee678fff15998` — discover Codex CLI installed by pnpm on Windows.
- `d5afc034cd35812384560e424182623fb5164804` — update Cua to 0.87.0 and use fresh control tokens for native actions.
- `60b462f6022bc2d4f75eb08d4b7698201a619fdb` — provider eligibility and background-scope capability requirements.

**Assessment:** no confirmed regression in the sampled changes. The public benchmark is deliberately scoped to a fixed 10-task synthetic Windows fixture and one attempt per model/task; avoid generalizing it to unrestricted desktop reliability. Provider eligibility checks reject local models without confirmed vision capability and constrain local providers in background-scoped tasks. Re-run the benchmark from the pinned revision/driver before comparing future results.

### 9. Opendive (BOT-HARI-01) — `BOT-HARI-01/opendive`

**Sample reviewed:** five commits.

- `9c1e703eb60cbd8fc73e55b1bd0658aa0b0a5c00` — remove a platform-specific shortcut from the Stop tooltip.
- `bf87f9b98fa4e7518d57d8582d6ee3ca272f5c61` — hide the Whisper server console window on Windows.
- `d31d3587248616f2228d9e48cded2189e618a955` — Windows CLI stop requests through a watched file.
- `6f1d2b9a8aca7753dd7d0b2dfa234dde76214256` — case-insensitive Windows environment-variable allowlist.
- `e44810f029ec7b91e64332aef3ee837cbe20c42d` — Windows list/focus/close window operations.

**Assessment:** no confirmed regression in the sampled changes. The Windows stop request checks that the PID exists before writing a request file; the app removes stale requests before watching. The window-control helper uses numeric HWND validation and includes command-injection rejection tests. Validate stop delivery during app startup/shutdown and Windows process/PID reuse behavior.

### 10. Jiwa — `AryaBandhu/jiwa`

**Sample reviewed:** five commits.

- `860794b9504f76f3b02922bc84ab42efb1898ba7` — merge v0.9.5 safety guardrails, delete-intent parsing, email verification and DeepSeek actions.
- `b48f83c0d8b743a4cd4de5fa09635bdaefc3aaa1` — hands-free navigation during speech and sensitive desktop-action guards.
- `b9dd05ae92197f1dfff313b2e1add1a2b2bc903f` — merge accepted PR #33.
- `37796d5de072c2e28410c6ef3f8202e4d6dcab0d` — AI/ML API provider integration.
- `e2d479457058bc52a1b36c6efcf904442445747a` — setup recovery after a refused AI/ML API key.

**Assessment:** no confirmed regression in the sampled changes. The destructive-action parser is fail-closed for phrases outside its explicit English/Hindi/Hinglish grammar; the stream parser requires unambiguous tool-call indexes when multiple calls are present and validates the completed call set before dispatch. Provider integration uses a fixed HTTPS base and rejects redirects in the inspected model-catalog request. Test negated, mixed-language, compound and ambiguous deletion instructions before expanding the grammar.

## Cross-project regression priorities

1. **Safety stop:** fix/handle Freefall watcher startup failure and add physical Escape-during-injection tests (F-01/F-03).
2. **Release quality gate:** retain strict baseline identity checks and test model/provider variance after the removal of repeat confirmation (F-02).
3. **Scope and consent:** preserve app/window/page identity checks, approval revalidation, deletion/send/pay gates and fail-closed behavior across all adapters.
4. **Windows reality checks:** run actual Windows builds and hardware tests for input hooks, accessibility, DPI, keyboard layouts, memory pressure, window handles and stop behavior.
5. **ZIP integrity:** complete exact archive-source import/review separately; do not substitute current upstream heads for ZIP bytes where checksums differ.

## Verification limits

- The 50 commit SHAs are pinned in this report so another reviewer can reproduce the diffs.
- The diff review inspected changed implementation files and test additions where available. It did not build/install all ten products.
- No Windows/macOS/Linux GUI automation, physical input, microphone, model/provider call, installer build or full upstream test suite was run for this batch.
- Tests added by upstream commits are recorded as available coverage, not as tests executed by this audit.
- The existing Opensky Batch 85 test totals in the README are historical results from that batch; they are not results from this cross-repository review.

## Batch decision

**Source-diff sample reviewed: 50/50 commits.** Do not mark the ten ZIP source trees as fully imported or all ten projects as runtime-certified. Next archive-source batch should continue the exact-hash Opensky import from 278/671 and then import/review each remaining project's ZIP bytes under the existing manifest rules. Re-audit F-01/F-02/F-03 after code or test changes.
