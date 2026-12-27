# Supplemental regression audit — batch 2 (50 upstream commits)

**Audit date:** 2026-12-28  
**Batch scope:** 50 additional upstream commits, five from each of the ten ranked implementations. The first batch's 50 commits are excluded.  
**Review method:** inspected commit diffs and fetched current/relevant source files at the reviewed revisions for focused checks of path validation, command authorization, browser focus, UIA freshness, voice input, stop controls and provider networking.

## Executive result

- **50 additional commits reviewed** across all ten implementations.
- **1 source-level P3 finding** recorded: the Gemini and Anthropic adapters use a prefix test for loopback hosts, which can misclassify remote hostnames and disable configured HTTP proxies.
- No runtime test suite, application build, real Windows/macOS desktop run or live provider request was executed during this batch.
- No upstream implementation source was modified. Only this research repository's audit documentation is being updated.
- The audit remains distinct from ZIP-exact source import. This commit sample does not change the documented Opensky import count (278/671) or imply that the other nine companion ZIP source trees are fully imported.

## Finding

### F-03 — Gemini and Anthropic loopback checks use hostname prefixes instead of parsed hosts

**Severity:** P3 — network routing / proxy-policy correctness  
**Project:** ZeroDrag  
**Reviewed commit:** [d318c8d](https://github.com/GeekLuffy/ZeroDrag/commit/d318c8d8158320e131f4be44e8a81db34f15f48c)

**Affected files**
- crates/zerodrag-llm/src/gemini.rs
- crates/zerodrag-llm/src/anthropic.rs

**Evidence**

Both new helpers lowercase the URL and classify it as loopback when it starts with one of these strings:

- http://127.0.0.1
- http://localhost
- http://[::1]

The result controls whether the reqwest client is built with no_proxy(). The same helper also controls the custom endpoint's loopback-specific read-timeout behavior.

The existing OpenAI-compatible implementation in crates/zerodrag-llm/src/openai_compat.rs parses the URL authority, strips user-info, handles bracketed IPv6 and compares the extracted host against exact values (127.0.0.1, localhost and ::1). The three adapters therefore have inconsistent host classification.

**Concrete misclassification**

The prefix implementation returns true for remote hostnames such as:

- http://localhost.attacker.example/v1
- http://127.0.0.1.attacker.example/v1

Those are not loopback hosts, but they match the prefixes. The custom endpoint can consequently bypass an environment-configured HTTP proxy and receive the loopback-specific timeout behavior. This matters on machines where the proxy is required for egress, filtering, logging or routing. This review does not establish credential exfiltration or a remotely exploitable path; it establishes incorrect classification and a proxy-bypass behavior in the client configuration.

**Recommended correction**

Parse the URL using a standards-compliant URL parser, inspect the exact hostname and compare parsed IP addresses using loopback classification. Treat the hostname localhost as a host name only when it is the complete host, not a prefix. Keep Gemini, Anthropic and OpenAI-compatible adapters on one shared helper.

**Required regression cases**

- Positive: localhost with a port, 127.0.0.1 with a port, and bracketed ::1 with a port.
- Negative: localhost.attacker.example, 127.0.0.1.attacker.example and [::1].attacker.example.
- Also cover uppercase host names, credentials in the URL authority, explicit ports and malformed URLs.
- Assert both the classification result and whether no_proxy() is enabled.

**Status:** Source-level issue confirmed by inspection of the helper logic. No network proxy integration test, patch or runtime verification was performed.

## Cross-project regression watchpoints

These are test requirements or areas where behavior changed. They are not additional confirmed defects.

| Project | Reviewed behavior | Regression cases to retain or add |
|---|---|---|
| Opensky | Live answers are text-only; new voiced/noise classifier; Chinese script and French language selection; Windows Explorer paths containing commas; moved Windows known folders | Test explicit voice-output disclosure across realtime providers; measure false accepts for coughs, music, fans and keyboard noise alongside whispers and quiet speech; compare simplified/traditional output; verify French and multilingual recognition; test real Windows known-folder redirection, OneDrive and paths with commas/spaces/Unicode. |
| Open Skydive (Valen) | Windows UNC/device-path rejection across file-drop and document tools; realpath/root containment; updater trailing-separator normalization; workflow export split/clipboard fallback; pointer travel speed; Portuguese offline speech language | Include drive roots, UNC, device namespace, junctions, symlink ancestors, root-prefix collisions, case variants, Unicode and MAX_PATH boundaries; verify each export part imports independently and no workflow is duplicated or omitted; exercise installer arguments with C:\, trailing separators and spaces; measure pointer behavior at high DPI; test Portuguese local speech without network fallback. |
| Windows Skydive | Browser extension focus state, persistent native-host connection, active-tab DOM access, extension setup and privacy disclosure | Switch windows/tabs during an in-flight DOM read; test unfocused, incognito, restricted and non-HTTP pages; check native-host reconnect after app restart; confirm no values/password fields are exposed and that browser permissions match the privacy text. |
| ThinkFlowLab openSkydive | Fast Windows keypad input; app discovery and grouped-number recognition; allowlisted direct website open/search; browser command pause/tab confirmation across Openbox and Metacity | Keep fast-key mode opt-in unless driver capability is verified; test app foreground identity across a delayed discovery; reject mixed-intent, negated and follow-up website requests from the local fast path; test xdg-open failure/timeouts and verify stop/pause blocks browser launch; run typed-bar/tab tests under both window managers. |
| localdive | Sealed benchmark job records and held-out splits; checksum publication; overlay repaint and reduced-motion tests; takeover timing | A SHA-256 checksum detects accidental modification but is not a signature. Verify externally shared records using an independently published expected hash and the matching jobset; do not treat a self-resealed JSON record as proof that the run happened. Test wrong split, missing jobs, altered jobset, partial/cancelled runs, late paints and slow-runner takeover behavior. |
| Freefall for Windows | Release asset replacement, GitHub Pages artifact lookup and publish root, static-site deployment workflow | Test tag re-runs against existing releases, asset replacement and partial upload failures; verify the published artifact contains only docs/ output; validate least-privilege workflow permissions and that a deployment cannot publish an unexpected repository root. This sample was mostly release/Pages infrastructure and documentation, not five substantial runtime-code commits; one selected commit only fixes a README trailing newline. |
| ZeroDrag | Theme/picker CSS scope; Dynamic Island configuration; streaming idle timeout; live event sink; UIA control ranking and SafetyGate checks; loopback URL handling | Fix F-03 with parsed-host matching shared by all provider adapters. Test streaming timeout reset on received bytes, timeout after an idle gap, cancellation during streaming and stale UI event suppression. Expand irreversible-action label tests for drafts, payments, cancel/later controls and misleading labels. Verify new-control prioritization does not starve critical controls in a dense UI tree. |
| OpenDive (elreco) | CUA image sharing bound to selected PID/window; fresh image/view tokens; text-vs-pointer target schema; normalized multilingual window search | Change focus, PID, window bounds or screen during the review prompt and assert that an old image/view cannot authorize input; test partial/off-screen windows and display scaling; make sure text typing uses caret semantics rather than image pointer coordinates; preserve kana, Hangul and Cyrillic distinctions while folding Latin accents. |
| Opendive (BOT-HARI-01) | UTF-8 PowerShell clipboard; Windows cmd.exe quoting; program-name vs URL detection; real Enter/Tab keys; Windows emergency shortcut | Test non-ASCII clipboard round-trips on OEM code pages; exercise cmd.exe quoting with embedded quotes, spaces, metacharacters and failures; distinguish allowed launch names from domains; verify newline/tab input on native controls; confirm shortcut registration and UI disclosure agree on Windows. Keep raw shell execution behind its intended confirmation/safety gate. |
| Jiwa | AI/ML API strict 2xx key validation and setup recovery; platform-specific dictation; browser tab open verification; pointer/input recovery; no premature voice-success reporting | Test non-2xx provider responses including unusual 3xx/4xx/5xx, cancelled/time-out key checks and service-account keys; verify Mac never invokes PowerShell dictation; test rapid tab creation, changed tab-bar geometry and focus switches without a second click; validate pointer movement under takeover and ensure voice completion is only reported after observed state change. |

## Commit sample

Five additional commits were inspected from each project. Links point to the exact reviewed upstream commit.

### 1. Opensky — saadkamal/opensky
1. [453ca346](https://github.com/saadkamal/opensky/commit/453ca34675199d0cf93a3b55e678ec9680da42c8) — clarify that live answers are text, not spoken audio.
2. [ee87d3de](https://github.com/saadkamal/opensky/commit/ee87d3de3945b0dd05c2bb8c4c9fd41302381a04) — Chinese script preferences and voice/noise detection.
3. [14aaa2ac](https://github.com/saadkamal/opensky/commit/14aaa2ac225df0bead5a03c0d1ac24d6f54b8442) — English-accent and French Whisper vocabulary improvements.
4. [abbaf8ac](https://github.com/saadkamal/opensky/commit/abbaf8ac9d986a3a6631ee9191d085e9dc341cde) — quote Windows Explorer folder paths containing commas.
5. [e2ecc13d](https://github.com/saadkamal/opensky/commit/e2ecc13df79c025be5a6ba47ddf959c543353102) — resolve moved Windows known folders by their system identifiers.

### 2. Open Skydive (Valen Team) — Valen-Team/open-skydive
1. [8b4df3e2](https://github.com/Valen-Team/open-skydive/commit/8b4df3e23e283ec1723d9a1cf019094b4f2e9567) — reject UNC/device paths and harden path containment.
2. [7e9920a8](https://github.com/Valen-Team/open-skydive/commit/7e9920a822396ccc12480446c9b64c2a258af327) — escape trailing backslashes in Windows updater arguments.
3. [0cb71588](https://github.com/Valen-Team/open-skydive/commit/0cb715883aca6f2260b4d59555c8d49ed294af91) — split large workflow exports into importable parts.
4. [9640a84d](https://github.com/Valen-Team/open-skydive/commit/9640a84d0d417e5a2f459f8d40d490688fe7ce71) — adjust pointer travel speed independently.
5. [12ad5039](https://github.com/Valen-Team/open-skydive/commit/12ad503965ae05d33cb90a6ca5e9050b3d0ea640) — Portuguese offline voice language handling.

### 3. Windows Skydive — DollarAkshay/Windows-Skydive
1. [45d73a03](https://github.com/DollarAkshay/Windows-Skydive/commit/45d73a0377899d6fa3e2aa3da13f63e885031f31) — show browser focus separately from native-host status.
2. [660c8019](https://github.com/DollarAkshay/Windows-Skydive/commit/660c8019a7ec13e538269c49b7e1f187109487bc) — register the browser native host at startup.
3. [eaef3708](https://github.com/DollarAkshay/Windows-Skydive/commit/eaef3708addecde5868de1266c6a593be55c439e) — keep browsers connected while rechecking the focused tab.
4. [7ab63caa](https://github.com/DollarAkshay/Windows-Skydive/commit/7ab63caa3daf73f4c8e9d625fa9e5028f4baede4) — document automatic tab access and unpacked-extension testing.
5. [d05c06ee](https://github.com/DollarAkshay/Windows-Skydive/commit/d05c06ee73fea84200355aabb35703f8a26d684f) — clarify unfocused browser requests and tab access privacy.

### 4. openSkydive (ThinkFlowLab) — ThinkFlowLab/openSkydive
1. [704c411f](https://github.com/ThinkFlowLab/openSkydive/commit/704c411f2fcfcb45c5feaef98cef4836ec191c00) — group Windows keypad input and avoid redundant observations.
2. [b0ccfe9e](https://github.com/ThinkFlowLab/openSkydive/commit/b0ccfe9e40fdd8b5ac84ff813cdd62ed358cdc07) — recover app discovery when the selected app is not initially foreground.
3. [3efc0340](https://github.com/ThinkFlowLab/openSkydive/commit/3efc034001b3271badb60f8c98a82fbf7edd0695) — find app names on Windows and normalize grouped numbers.
4. [eb41a1a4](https://github.com/ThinkFlowLab/openSkydive/commit/eb41a1a420b16da7730d7879cf05fee46ee074fc) — open named websites and search them from local commands.
5. [dbb5fd92](https://github.com/ThinkFlowLab/openSkydive/commit/dbb5fd92362968f472871cd5972cd5878d584c25) — test typed browser commands and tab confirmation on two X11 window managers.

### 5. localdive — EschatiaLabs/localdive
1. [06b0ed26](https://github.com/EschatiaLabs/localdive/commit/06b0ed26c30a3169b5edf0b869c93b0cec32cb4a) — run benchmark job sets and write sealed task records.
2. [cc68f314](https://github.com/EschatiaLabs/localdive/commit/cc68f3142ddad10b3cd7aab2d2d55cfd12008ba7) — publish SHA-256 checksums with releases.
3. [35a93aa5](https://github.com/EschatiaLabs/localdive/commit/35a93aa5c06b5338faaa7216ef4c67c35a2cf843) — make overlay repaint quiet-window tests tolerant of late paint.
4. [e3874428](https://github.com/EschatiaLabs/localdive/commit/e387442899c3fe525769bd841f69b5edc4425b77) — cover reduced-motion preferences on macOS and Windows.
5. [6ccae3e2](https://github.com/EschatiaLabs/localdive/commit/6ccae3e262b55d03d96798971a8e7be8120d6597) — widen takeover-resume test timing to reduce flakes.

### 6. Freefall for Windows — voyager67/freefall-windows
1. [dd696ddb](https://github.com/voyager67/freefall-windows/commit/dd696ddb946320d49cd5db0d38ac40375ae1521e) — allow release assets to be overwritten on tag updates.
2. [ee400461](https://github.com/voyager67/freefall-windows/commit/ee400461d40e28d5ba8bd213ed7b0afec5827bea) — stabilize GitHub Pages artifact lookup.
3. [2adc8c45](https://github.com/voyager67/freefall-windows/commit/2adc8c45483df1057a0898e42b0a6a92bcb58cbb) — publish only the docs directory to Pages.
4. [8ca31f5e](https://github.com/voyager67/freefall-windows/commit/8ca31f5edd48318a520cee47645c0b5283b6efc0) — add static Pages deployment workflow.
5. [8901a364](https://github.com/voyager67/freefall-windows/commit/8901a364271c08f150df41c9c47776d926c060f0) — README newline-only repair.

### 7. ZeroDrag — GeekLuffy/ZeroDrag
1. [2269c3be](https://github.com/GeekLuffy/ZeroDrag/commit/2269c3be73e2f533c591fc522cdf658de45c1ed3) — scope theme selectors to prevent picker self-matching.
2. [53204d37](https://github.com/GeekLuffy/ZeroDrag/commit/53204d375599f95aba487fedcf987bd3e6617f77) — add theme studio and Dynamic Island configuration.
3. [d318c8d8](https://github.com/GeekLuffy/ZeroDrag/commit/d318c8d8158320e131f4be44e8a81db34f15f48c) — configurable idle-resetting LLM timeout and provider HTTP configuration.
4. [8f60c692](https://github.com/GeekLuffy/ZeroDrag/commit/8f60c692d00ee61b9b98db757c0d2a94de288fa0) — stream AgentLoop events to the UI.
5. [e2e6e683](https://github.com/GeekLuffy/ZeroDrag/commit/e2e6e683a6d3465bb536eba0f8da10daee856ca1) — prioritize new UIA controls and harden TOCTOU, DSL and SafetyGate checks.

### 8. OpenDive (elreco) — elreco/opendive
1. [420fe82d](https://github.com/elreco/opendive/commit/420fe82d95a4896e1177e57b597b4392cf6de8c3) — observe CUA repaint and distinguish editing from pointer targets.
2. [874945dd](https://github.com/elreco/opendive/commit/874945ddd82c433a3755f83788a7862468239c56) — bind Windows CUA gestures to selected-window images.
3. [5f3f7bc1](https://github.com/elreco/opendive/commit/5f3f7bc1819d39a57bdd6ee3a721068dbc5191c0) — add shareable benchmark filter links.
4. [405182c6](https://github.com/elreco/opendive/commit/405182c696d235c83716e53633fdf1172cc20091) — normalize search in the window picker.
5. [8ec1b4a5](https://github.com/elreco/opendive/commit/8ec1b4a524d0cac1ddd3ea58a7c1816fcd621a65) — fold accents only for Latin base letters.

### 9. Opendive (BOT-HARI-01) — BOT-HARI-01/opendive
1. [7f2a9455](https://github.com/BOT-HARI-01/opendive/commit/7f2a9455c217091d5a618c9e66b4ef0d232abcb3) — preserve non-ASCII clipboard text on Windows.
2. [439812a3](https://github.com/BOT-HARI-01/opendive/commit/439812a34d7f7e41d552809f0787d17fe60d5d3a) — preserve quoting in Windows run_command.
3. [b83ddadb](https://github.com/BOT-HARI-01/opendive/commit/b83ddadbe2f78a79aff95f982eec867d772be545) — distinguish Windows program names from web addresses.
4. [43cf361c](https://github.com/BOT-HARI-01/opendive/commit/43cf361cb19cca71cd26786f971fe259e219fe53) — send Enter and Tab as real Windows key presses.
5. [78839d0d](https://github.com/BOT-HARI-01/opendive/commit/78839d0dfd28a64bbd21d3e9ee51e1b8f65ff243) — select a Windows emergency-stop shortcut that avoids Task Manager.

### 10. Jiwa — AryaBandhu/jiwa
1. [b244597b](https://github.com/AryaBandhu/jiwa/commit/b244597bb97cc4808a67640c0c1d23c002800502) — tighten AI/ML API key validation and setup behavior.
2. [f5d6ffb8](https://github.com/AryaBandhu/jiwa/commit/f5d6ffb84a31dc9e9527ae353d9f56bcf6daf29f) — Jiwa v0.9.3 release and microphone update discovery.
3. [503e88ce](https://github.com/AryaBandhu/jiwa/commit/503e88ce18e6012eb0d6cacb329c62280eec41e9) — Jiwa v0.9.2.1 microphone selection and live audio recovery.
4. [1801a26f](https://github.com/AryaBandhu/jiwa/commit/1801a26fadf49b65c2d6b957cf8495aab23c2879) — voice follow-ups, pointer tracking and window control.
5. [cdda864b](https://github.com/AryaBandhu/jiwa/commit/cdda864be9816d6f74720e7957eace29f7966b92) — verify tab creation and window minimization; harden pointer and voice completion.

## Batch status and next steps

This batch adds 50 commit samples to the first batch's 50, for **100 commit-level reviews total**. Each of the ten projects now has ten commits represented in the two sample reports. This is still a sample of recent history, not a full project history audit and not a line-by-line review of all 4,402 files catalogued in the companion ZIPs.

The next batch should:
1. Add unit tests and a shared exact-host parser for F-03 in ZeroDrag; verify proxy behavior with a local mock proxy and a remote-prefix hostname.
2. Revisit F-01 and F-02 from batch 1 and only mark them remediated after a deterministic regression test and platform execution.
3. Continue through the next unreviewed 40–50 code-bearing upstream commits, favoring runtime and safety changes over merge-only or formatting-only commits.
4. Resume ZIP-exact source import and file/function review when the companion bundles are available. Keep source-import counters separate from commit-sample counts.

**Verification boundary:** this report records source findings and test recommendations only. No runtime results are claimed, no defect fix is claimed, and no ZIP source-import counter is advanced.
