# Ten-repository implementation audit — batch 1

**Prepared:** 2026-12-28  
**Repository:** Arhanpg/Personal-SkyDive  
**Review type:** subsystem-focused static audit, source-backed finding verification, and selected isolated tests

## Executive summary

This batch audits control-plane behavior across all ten preserved implementations, focusing on desktop action authorization, local bridge security, emergency stop, process supervision, network endpoint classification, and testability.

Eight source-backed findings are tracked in this audit, F-01 through F-08. The original four were recorded in the first subsystem review; F-05 through F-08 were added during the subsequent cross-file reviews:

| ID | Project | Finding | Priority | Current status in Personal-SkyDive |
|---|---|---|---:|---|
| F-01 | Opendive — BOT-HARI-01 | Stop marker can be deleted between PID publication and watcher initialization | P2 | OPEN; patch + 3-case semantic harness staged on `patches/opendive-f01-stop-watcher-race` |
| F-02 | Freefall for Windows | Escape-watcher thread creation failure is ignored while the session worker starts | P2 | OPEN; Result/readiness/ownership patch staged on `patches/freefall-f02-escape-watcher-failure`; native Windows tests pending |
| F-03 | ZeroDrag | Hostname-prefix checks can classify remote hostname lookalikes as loopback | P3 | OPEN; parsed-URL patch staged on `patches/zerodrag-f03-parsed-loopback-url`; seven Node harness tests passed; Rust tests pending |
| F-04 | ZeroDrag | UIA worker can be returned without confirmed Job Object assignment or reader-thread startup | P3 | OPEN; strict suspended-child patch staged; native Windows tests pending |
| F-05 | ZeroDrag PowerShell | PowerShell child future does not observe Stop/double-Esc/physical takeover until completion or timeout | P2 | OPEN; abort-aware patch staged on `patches/zerodrag-f05-powershell-abort-aware`; descendant-process supervision remains separate |
| F-06 | ZeroDrag MCP | Stop/double-Esc is checked only after an in-flight MCP tool future completes; pending work is not cancelled | P2 | OPEN; abort-aware patch staged on `patches/zerodrag-f06-mcp-inflight-abort` |
| F-07 | ZeroDrag Linux MCP | Headless Drive/Background mode can start after global keyboard safety-hook initialization fails | P2 | OPEN; fail-closed patch staged on `patches/zerodrag-f07-mcp-requires-linux-hooks` |
| F-08 | Open Skydive / Valen | Shared bridge runtime accepts weak non-empty environment tokens despite an existing 32–256-character discovery-token contract | P3 | OPEN; shared-token patch staged on `patches/valen-f08-strong-env-bridge-token` |

F-05 routes the PowerShell output future through ZeroDrag's existing abort-aware helper, while retaining a five-second timeout and `kill_on_drop(true)` for the direct child. The separate residual risk is that a PowerShell script may create descendants that outlive the host; strict process-tree cleanup still requires kill-on-close Job Object supervision. SafetyGate's mandatory confirmation and physical F8 approval remain intact, so F-05 is not an approval bypass.

F-06 is specifically Stop/double-Esc cancellation, not physical-takeover cancellation. Cancelling the local MCP request future cannot roll back a Gmail/Sheets write already accepted by the remote service; outcome can be uncertain. F-07 is Linux MCP only: Guide/Dry-Run remain read-only, Windows retains its existing fail-closed hook path, and GUI Stop behavior is unchanged. F-08 is a configuration-hardening gap for explicitly supplied tokens; it is not a claim that the randomly generated discovery token is weak.

The second-pass reviews across OpenSky, Valen, Windows Skydive, ThinkFlow, LocalDive, OpenDive (elreco), and Jiwa did not produce additional confirmed defects. They recorded positive controls and focused native/runtime test gaps. That is not a claim that the remaining projects are defect-free.

Tests actually executed remain limited: captured-snapshot ThinkFlow confirmation/action-gate tests **488/488**, captured-snapshot LocalDive safety tests **550/550** with temporary stubs for unrelated optional GUI/runtime imports, the F-01 isolated semantic harness **3/3**, plus in-session F-05/F-06/F-07/F-08 semantic checks described below. For F-05/F-06/F-07/F-08, committed Node harnesses declare test cases but were not run; Rust/Cargo, npm and native desktop suites remain NOT RUN. Elreco's earlier captured-snapshot custom-gateway test could not start because `eventsource-parser` was absent. No complete application build, complete project test suite, or native Windows failure-injection run is claimed.

## Scope, evidence, and limitations

The ten implementations directories are audited source copies imported from the uploaded ZIP snapshots. Their UPSTREAM.md files record archive names, SHA-256 checksums, package versions where available, file counts, and licensing notes. Most archives do not contain .git metadata, so their exact originating upstream commit cannot be inferred from the ZIP alone.

For findings F-01 through F-08, relevant files were re-fetched from the current upstream default branches on 2026-12-28. The upstream blob identifiers are included in the finding reports and review notes. The connected GitHub account had read-only access to the third-party upstream repositories reviewed here; patch proposals, harnesses and reports were pushed to Personal-SkyDive only. No third-party upstream source was changed.

An inline audit header is navigation metadata, not a line-by-line code explanation. This report records what was inspected and the tests that were actually run; inferred behavior and proposed test cases are labelled accordingly.

The original source ZIP binaries were not present in the available Library search results during this batch; only source-transfer JSONL/CSV exports were available. Therefore the earlier **296 pre-existing repository paths** remain path-covered but not byte-for-byte reconciled against the original ZIP members. This batch does not claim to close that integrity gap.

## Project-by-project review

### 01 — Opensky (saadkamal/opensky)

**Inspected live upstream:** OpenSky v0.9.19 on `main`: `app/gateway-url.js` blob `8a3a65afc2bba24b49eeb53334bdf2e06eb28793`, `app/proxy.js` blob `573cee683547493bfb64242f38e96dc6bab8f717`, `app/permissions.js` blob `97b49aa4ef40bd4462302a78f7d3bf8f5b118c98`, `app/providers.js` blob `a1382081bcf3fe303ca08a776fae32a8871dbfa4`, `app/connections.js` blob `4048a5c9f1f1974e9110d111da5c41a8ca77b7c1`, `app/main.js` blob `2c98a8a6a952cf6dad04c0a100801c3164c08841`.

`normalizeBaseUrl()` parses with the WHATWG URL parser, rejects credentials, queries/fragments, whitespace and backslashes, strips only the recognized Chat Completions suffix, and allows plain HTTP only for exact loopback names or defined private IPv4/IPv6/`.local` hosts. Remote custom gateways require HTTPS. The same normalized root is used in settings, provider credentials and requests. Saved custom keys are stored with the normalized root as a prefix and are returned only when that exact root still matches; a changed root clears the key and auto-listening. Environment custom keys are likewise active only when `OPENSKY_CUSTOM_BASE_URL` normalizes to the configured root.

`connections.checkKey()` and `serverRequest()` use `redirect: "error"`; credentials are not forwarded across redirects. `credentials()` reports whether a secret is saved or which environment variable supplies it, not the secret itself. `takeProviderEnvironment()` captures the known provider variables and removes credential-like keys from the environment passed to helpers.

`proxy.systemProxy()` asks Electron for the route per destination, preserves the current settings if resolution times out, and changes the global HTTPS proxy only when the answer changes. The wrapped fetch waits for each destination's own resolution before applying the route; the proxy test explicitly exercises two concurrent hosts and verifies they each use their own route. Loopback traffic is excluded from the proxy; plaintext HTTP is deliberately sent directly rather than exposed to an untrusted proxy. WebSocket/live traffic uses a proxy-aware socket.

Permission state is not represented by one helper-presence shortcut across platforms: macOS reads Accessibility and ScreenCapture status, GNOME uses a `test` state for portal-mediated access, unsupported non-GNOME Wayland is `help`, Hyprland/X11 check required tools, and Windows explicitly says standard-app-only input with elevated windows protected. Windows screen capture and microphone still require a test/settings path.

**Existing tests inspected:** `test/custom-gateway.test.js` covers URL syntax, hostname lookalikes, credentials/query/fragment rejection, key binding to the exact root, root-change revocation and model setup; `test/proxy.test.js` covers proxy parsing, timeout behavior, local bypass, concurrent destinations and WebSocket routing; `test/onboarding.test.js` covers platform permission statuses and key isolation; `test/gnome.test.js` covers GNOME portal/display selection. These current upstream tests were inspected but **NOT RUN** in this review.

**No new confirmed defect promoted.** Remaining native validation: run the current Node test suite on supported Electron/Node builds and test custom gateway connection behavior on macOS, Windows, GNOME Wayland, Hyprland and X11. Keep the strict HTTP allowlist and root-bound secret behavior; treat helper presence as `test`/`help` unless the platform exposes a real permission capability. See [OPENSKY_GATEWAY_PROXY_PERMISSIONS_REVIEW_2026-12-28.md](OPENSKY_GATEWAY_PROXY_PERMISSIONS_REVIEW_2026-12-28.md).

### 02 — Open Skydive (Valen Team)

**Inspected:** implementations/02-open-skydive-valen/source/src/safety-floor.mjs and implementations/02-open-skydive-valen/source/desktop/bridge.mjs.

The safety floor distinguishes ordinary actions from sensitive fields, dangerous key presses, messages, and high-risk operations. Its comments and control flow explicitly avoid treating the absence of a risky keyword as proof that an action is safe. Turbo-send behavior is constrained by session context, and sensitive drafts or fields still trigger review paths.

The local bridge has several strong defensive controls: 32-byte random bridge tokens, Bearer authorization, constant-time digest comparison, bounded request/discovery sizes, structured discovery-record validation, PID liveness checks, stale-record handling, symlink rejection, and restrictive filesystem permissions. On POSIX it verifies user ownership and directory/file modes (0700/0600) and opens the discovery file without following symlinks where supported. On Windows it validates the DACL against the current user plus approved system principals and refuses to write a discovery file if privacy cannot be established.

**F-08 remains confirmed as a configuration-hardening gap.** The live current upstream main (v0.6.7) applies the existing 32–256 printable-ASCII TOKEN_PATTERN to discovery records, but the shared createBridgeHttpServer() path only requires a non-empty string. Explicit SKYDIVE_MCP_TOKEN values and private IPC both reach that shared path. A patch reuses TOKEN_PATTERN at the shared boundary and adds tests for weak, malformed, environment-supplied and boundary-length tokens. Both patch hunks match exact live upstream source and eight in-session token cases passed the semantic pattern check. The committed Node harness declares four tests but was not run with node --test; npm, Windows ACL and multi-user OS integration remain NOT RUN. This is not a claim that the randomly generated discovery token is weak. See [F08_VALEN_STRONG_ENV_BRIDGE_TOKEN_2026-12-28.md](F08_VALEN_STRONG_ENV_BRIDGE_TOKEN_2026-12-28.md).

**Next validation:** run bridge and safety-floor tests with injected fake ACL/process adapters, explicitly test weak environment tokens on HTTP and private IPC, then run Windows ACL tests on a real Windows runner.

### 03 — Windows Skydive (DollarAkshay/Windows-Skydive)

**Inspected live upstream:** DollarAkshay/Windows-Skydive main. `src/network.rs` blob b7afcfffcbd69f43492fc9ab7d4cd82dc581f8e4; `src/lib.rs` blob 1f8741c30650fc0d2e94440c064faaaa3da661b6; `src/tests.rs` blob c126c035d416821dd84decdb88a8c5ca2adf239b; `desktop/src/main.rs` blob dc6d9a04861cd7406f30ec02f7ee5e47a7c1e76f.

The current resolver constrains host syntax, resolves a custom hostname once, and returns only a loopback IPv4 or an IPv4 present on an active local adapter. `serve_desktop()` then binds the returned IP directly with `TcpListener::bind((ip, port))`; the hostname is not re-resolved at accept time, so a later DNS answer change does not redirect the existing listener. Adapter enumeration excludes loopback/unspecified addresses and Tailscale recognition requires both the CGNAT range and the Tailscale tunnel adapter description.

The explicit `custom:0.0.0.0` mode is a deliberate wildcard listener. Its authorization middleware derives the actual destination IP/port from each accepted socket and requires the Host header to match that destination. Every request also needs the persisted 32-byte random bearer secret (hex-encoded), compared in constant time. Requests carrying an Origin header are rejected before dispatch. MagicDNS names are separately constrained to the current Tailscale DNS name/port, and wrong host/token requests are tested not to reach the desktop queue.

**Current upstream regression coverage inspected:** `src/network.rs` tests custom address syntax, DHCP address changes and Tailscale MagicDNS name matching. `src/tests.rs` tests exact loopback Host matching, wildcard destination Host checks, MagicDNS name/port restrictions, wrong bearer credentials, Origin rejection and no unauthorized dispatch. Tests were inspected but NOT RUN in this review; no native Windows adapter or network test was run.

**No new confirmed defect promoted.** This resolves the earlier DNS-rebinding validation question at source level: the validated address is the address actually bound. Keep the supported configuration IPv4-oriented unless a complete IPv6 listener/auth design is added. Remaining runtime validation should cover DHCP/VPN transitions, a hostname with mixed public/local A records, a DNS answer changing after startup, wildcard binding on multiple interfaces, and token-file ACL behavior on a real Windows account. See [WINDOWS_SKYDIVE_NETWORK_AUTH_REVIEW_2026-12-28.md](WINDOWS_SKYDIVE_NETWORK_AUTH_REVIEW_2026-12-28.md).

### 04 — openSkydive (ThinkFlowLab)

**Inspected:** imported source snapshot plus current upstream `ThinkFlowLab/openSkydive` main: `authorizer.py` blob `6ae8136f7900ecd5c3e4d4fcf9b746a2fa4ec373`, `gate.py` blob `520d913b4d78cfbeaff47048be162c2c84198296`, `code_check.py` blob `a6d5b95a746a06f18312fcda08060bf74c839a7c`, `code_loop.py` blob `006a69d4efa0c6f16c7803ae7470cd460c8d9b6e`, `driver.py` blob `6e4d99a75121f732a44e2572965f7b889f0f470b`, `session.py` blob `791e277dc9c20db44ef21ae3ff386b18e01a4502`, `test_code_check.py` blob `1a5760a7d60f044e0a17d229e01ad77a1384d487`, `test_code_loop.py` blob `6aa22f90804b594962610c31b4613ff6057d8238`, `test_gate.py` blob `cbcf4a4a474bb97276ed9d8138679390be792c4a`, and `test_confirmation.py` blob `4e242d50fff136517a7d42d1842320e20e1908e6`.

Cross-file execution path: `driver.run_step()` invokes `code_check.check()` before the per-run `Authorizer`; only if both allow does it recheck dispatch admission and pass the call to `code_loop.limited()`. `Gate` refuses all input in Guide/Dry-Run, applies app scope, background-input restrictions and configurable confirmation policy. `Authorizer` tracks pause/stop epochs and confirmation withdrawal, rechecks immediately before dispatch, and invalidates a pending approval if a hold/revocation occurs. Confirmation IDs are unique and late/duplicate answers cannot approve a newer step.

`code_check.py` parses model-written Python against a syntax whitelist; limits imports and module members; refuses private/dunder introspection, dynamic code execution, native loading, thread/process/event-loop escapes and file access; and follows aliases of the Computer object. `code_loop.py` bounds input-capable calls to 15 seconds and read calls to 60 seconds. It races every call against Pause/Stop; on cancellation/timeout it requests a driver reset and drains the pending call before another step. The `Worker` also resets between calls on Pause/Stop and at task end when leftover work is suspected.

**Reset-failure nuance:** `Worker.reset()` records an unconfirmed state if the driver does not acknowledge reset, retries before the next call, and tells the user/model that prior code may still be running if confirmation remains unavailable. Tests explicitly withhold Guide/Dry-Run calls under that condition. Act mode is intentionally allowed to proceed after the retry but still goes through fresh CodeCheck, per-step authorization and the driver's per-call SDK boundary. This deserves a real-driver integration test that proves an old worker task cannot dispatch input in a later call after a failed/late reset; the source comments describe this boundary but the fake-driver tests do not fully substitute for a native driver test.

**Existing regression coverage inspected:** `test_code_check.py` covers refused threads and out-of-SDK execution, aliases/indirect calls, allowed-module member lists and worker resets; `test_code_loop.py` covers limits, Pause/Stop cancellation, reset timeouts, and late/reset races; `test_gate.py` covers dynamic input detection, aliases and mode/scope policy; `test_confirmation.py` covers unique IDs, late answers and duplicate answers. These current upstream tests were inspected but **NOT RUN** in this review. The earlier captured snapshot had 488 focused confirmation/gate tests pass under Python 3.13; that historical result is not a run of the current upstream files.

**No new confirmed defect promoted.** Risk/title classification remains heuristic, so retain `confirm_all` for environments that require every input to be reviewed. Remaining validation: real-driver reset-failure integration across Windows/macOS/Linux, late reset answers, pause/resume races during the approval UI, and actual tests from current upstream with project dependencies installed. See [THINKFLOW_AUTHORIZER_CODE_EXECUTION_REVIEW_2026-12-28.md](THINKFLOW_AUTHORIZER_CODE_EXECUTION_REVIEW_2026-12-28.md).

### 05 — LocalDive (EschatiaLabs/localdive)

**Inspected live upstream:** LocalDive v0.3.0 on `main`, including `src/localdive/safety/killswitch.py` blob `dc41d110980f482a05c5a26fdc35571aec5b971e`, `safety/policy.py` blob `d70bf28835f270a092d4a78dfe940eaa68d1de6e`, `api.py` blob `a77338d817b78305403ef80de2a2b3677e5e13e3`, `mcp_server.py` blob `9db56193972fa293068240a82e03a2c496f67b4d`, `session/duplex.py` blob `3d143df5bf7cec13ebc6e5c0bdb2b5b6565e9224`, and `actions/input.py` blob `37d813f408144aa9789ccb422d7f471ec1b55a54`.

The KillSwitch uses separate Stop and pause events. Stop wakes paused work; check()/wait() raise dedicated exceptions. Slow model work wrapped in `during()` runs on a daemon thread and its late result is discarded after Stop/Pause. It cannot kill that provider thread, but the request/session lifecycle keeps the cancelled request active until the backend worker ends; it does not reset the shared switch for a new request early. MCP uses a desktop lock and shields/waits for a cancelled blocking thread before another tool can use the mouse. The `PynputActuator` tracks held buttons/keys and releases them in `finally`; while a key/button is held it checks the hard Stop flag without waiting through a pause.

The policy judges the actual deed, target, role and foreground window. `_ALWAYS` keeps pay, password/payment fields and valid card numbers confirmation-required even under `yolo`; recognized system permission/password dialogs are forbidden even under `yolo`. The MCP `--allow-risky` flag therefore cannot silently authorize these special cases: if an always-confirm action appears without an overlay and the resolver supplied no confirmation, the callback raises `ConfirmationUnavailable`. With an overlay, it asks locally. The `run_task` MCP flow has an explicitly worded goal-level confirmation: accepting it authorizes the risky/low-confidence confirmations that arise within that exact task without separate prompts; declining refuses them. This is a broader, disclosed consent scope than the per-action confirmation used by direct MCP tools, not an unannounced bypass. Deployments that need a separate yes for every payment/credential action should avoid this goal-level batch-consent path or add a dedicated per-sensitive-step elicitation.

**Cancellation and concurrency checks:** `api.run_task()` checks the KillSwitch around slow routing/model calls. `DuplexSession` retains a cancelled request as active and blocks the next request until its worker posts completion, even when a fake backend ignores cancellation. MCP's `use_desktop()` similarly sets Stop and waits for the shielded thread before releasing its desktop lock. This closes the initial concern that an old call could see `stop.reset()` from a new task and continue using the desktop concurrently.

**Current upstream tests inspected:** `tests/test_safety.py` covers multilingual dangerous controls and system dialogs with and without yolo; `tests/test_browser.py` includes payment-under-yolo and password confirmation/redaction cases; `tests/test_mcp_server.py` covers local elicitation allow/decline, password typing, system-dialog refusal, task-level consent and cancellation; `tests/session/test_duplex.py` proves the next request waits for the cancelled worker even if it ignores cancellation; `tests/session/test_backend.py` covers stop/cancel/reset handling; `tests/test_takeover.py` and executor tests cover interruption and input cleanup. These live upstream tests were inspected but **NOT RUN** in this review. The earlier **550/550** safety test result was from the imported captured source snapshot with temporary stubs for optional unrelated imports; it is not a result for this current upstream checkout.

**No new confirmed defect promoted.** Remaining coverage: exercise every `_ALWAYS` deed through MCP `run_task` with `--allow-risky`, with and without elicitation/overlay; test an accepted goal-level confirmation followed by a payment/credential step so its scope remains visible; test Stop/Pause at every phase of key/mouse holds and browser/MCP actions. Risk labels still rely on heuristics; keep system dialogs forbidden and retain the special always-confirm set. See [LOCALDIVE_SAFETY_KILLSWITCH_MCP_REVIEW_2026-12-28.md](LOCALDIVE_SAFETY_KILLSWITCH_MCP_REVIEW_2026-12-28.md).

### 06 — Freefall for Windows (voyager67/freefall-windows)

**Inspected live upstream:** clients/windows-app/src-tauri/src/session_worker.rs blob 3012719223faa7419fb4b353f5882b8d5fc6d156; Tauri setup call site clients/windows-app/src-tauri/src/lib.rs blob 9e5e0e19d2cd0b2fb577e60b8bf5eb114a0b40b5.

**F-02 remains confirmed and OPEN.** The Windows-only freefall-esc-watcher thread uses Builder::spawn(...) but discards its Result. The ordinary freefall-session worker is then started and the SessionHandle is returned. Thus an Escape-watcher startup failure can be silent while the runtime is registered. The ordinary worker's own spawn uses expect, which can panic rather than allowing setup to return a structured error.

The repository has a separate Windows input-monitor path with stronger readiness/error handling; do not mistake that separate hook monitor for the dedicated physical_escape_down() Escape thread tracked by F-02.

**Required correction:** make worker startup return Result, propagate the Escape-thread spawn error, signal watcher readiness before exposing the session handle, own the watcher with a stop flag and join handle, and clean it up if session-worker startup fails.

**Next validation:** inject watcher-thread creation failure and session-thread creation failure; prove no SessionHandle is published unless both required workers are ready. Run on native Windows because the failure and keyboard polling path are platform-specific. No native test was run in this batch.

### 07 — ZeroDrag (GeekLuffy/ZeroDrag)

**Inspected live upstream:**

- crates/zerodrag-llm/src/gemini.rs blob 882e79f1d752189530e7ff17b3f776bbaac5b2ce
- crates/zerodrag-llm/src/anthropic.rs blob aa31594f93552134d93ecedf22f2565eefd55d14
- crates/zerodrag-win/src/uia.rs blob 8a1115e4e9f5a4e9097f9b0b12229fb81945b2b3

**F-03 remains confirmed and OPEN.** Gemini and Anthropic each use duplicated string-prefix logic for loopback URLs. Remote authorities such as localhost.attacker.example and 127.0.0.1.attacker.example satisfy those prefixes even though their parsed hosts are not loopback. The consequence is incorrect no_proxy() selection for a remote endpoint; do not overstate that as an automatic credential leak. Replace both predicates with one parsed-URL helper that checks the scheme and parsed host/IP, then test that the provider builders use the shared helper.

**F-04 remains confirmed and OPEN.** Job Object creation/configuration can return None, the caller converts that to handle 0, process assignment errors are ignored, and the stdout-reader thread spawn result is discarded. The function can return SupervisedWorker without confirmed OS supervision or a reader. Errors after process creation also need explicit child termination/wait cleanup. Even checking AssignProcessToJobObject is insufficient for an absolute guarantee because the current Command::spawn() starts the process before assignment. Strict supervision requires a suspended child, assignment, then resume.

**F-05 remains confirmed and OPEN.** The Windows injector's `RunPowershellSafe` branch awaited `tokio::time::timeout(..., command.output())` directly rather than using the injector's existing `interruptible()` helper, which checks abort state and physical takeover every 30 ms. A pending PowerShell command could therefore ignore Stop/double-Esc/takeover until it exited or reached its five-second timeout. The proposed patch routes the output future through `interruptible()`, retains `kill_on_drop(true)` and adds a Rust Stop-interruption test. Both patch hunks match live upstream source and have consistent counts (23→29, 18→34); three in-session semantic cancellation scenarios passed. The committed seven-case Node harness was not run with `node --test`; Rust/Cargo and native Windows tests are NOT RUN. SafetyGate still requires confirmation for PowerShell (including Turbo), and the app binds the command to an action ID plus physical F8 approval; this is not a confirmation bypass. **Residual limitation:** `kill_on_drop(true)` kills the direct child but does not guarantee descendant process-tree teardown. Keep the separate kill-on-close Job Object work from F-04 in the acceptance criteria. See [F05_ZERODRAG_POWERSHELL_ABORT_AWARE_2026-12-28.md](F05_ZERODRAG_POWERSHELL_ABORT_AWARE_2026-12-28.md).

**F-06 remains confirmed and OPEN.** The stdio MCP handler captures the abort generation but directly awaits `execute_tool`; it checks Stop/double-Esc only after the async call completes. A network-backed tool can therefore keep running after the user requests Stop, with up to the shared 15-second HTTP timeout before the response is changed to “Aborted”. A patch is staged on [`patches/zerodrag-f06-mcp-inflight-abort`](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/zerodrag-f06-mcp-inflight-abort): an abort-aware Tokio select wrapper checks flag plus generation every 30 ms and drops the pending local future. Three patch hunks match live upstream source; three in-session semantic scenarios passed. Its eight-case Node harness and Rust tests were not run. Dropping the local HTTP future cannot roll back a remote write already accepted by Gmail/Sheets; remote outcome may be uncertain. The MCP path does not arm the physical-takeover signal, so the patch does not claim that behavior.

**F-07 remains confirmed and OPEN.** Linux `require_hooks()` logs and returns `None` if no global keyboard source can be opened. This fallback suits the GUI, which has an on-screen Stop button, but headless stdio `run_mcp()` originally ignored the optional result and continued into Drive/Background. A patch is staged on [`patches/zerodrag-f07-mcp-requires-linux-hooks`](https://github.com/Arhanpg/Personal-SkyDive/tree/patches/zerodrag-f07-mcp-requires-linux-hooks): Linux mutating modes now fail closed if hooks cannot start; Guide/Dry-Run remain read-only; Windows and GUI paths are unchanged. Three source hunks match the live upstream file and eight in-session mode-policy scenarios passed. Its eight-case Node harness and Rust/Linux runtime tests were not run.

**Next validation:** table-driven URL classification tests for both providers; injectable failure tests for Job Object creation/configuration/assignment, pipe extraction and reader-thread spawn; then a native Windows parent-termination integration test. No ZeroDrag Rust build or native Windows test was run in this batch.

### 08 — OpenDive (elreco/opendive)

**Inspected:** imported snapshot v1.11.6 and current upstream main: app/mcp-server.js, app/main.js, app/controls/guard.js, test/mcp-server.test.js, scripts/check-mcp.js, and bin/opendive.cjs.

The MCP server uses stdio only; it creates no network listener. It allows one in-flight tool request, validates strict bounded action schemas, requires a current one-use observation UUID, expires it after 30 seconds, and invalidates it on Stop. Request AbortSignal and local Stop reach the desktop stop path. Close also stops the session and closes the desktop adapter. Resume requires fresh local permission and never restores a screenshot or replays an action.

The Electron adapter requires local approval to share a full-screen observation. While an MCP task is active, the Guard overrides the user's ordinary review preference to all, and the shared action batch sets requireReview for MCP. Click/type and other reviewed actions therefore retain the local approval UI even when ordinary desktop review is set to automatic. Launch has an explicit review callback and scroll has an MCP-specific confirmation.

**Current upstream tests inspected:** test/mcp-server.test.js contains three tests for strict schemas/stale/one-use observations, local and remote Stop plus declined approval/error redaction, and overlapping requests with no late screenshot. scripts/check-mcp.js adds a real stdio handshake/tool-catalog/Stop smoke test. These files were inspected but **NOT RUN** in this review; the smoke script does not approve a request or access the desktop.

**No new confirmed defect promoted.** Remaining coverage should exercise the 30-second expiry with a fake clock, client disconnect during desktop_act, and actual local approval for click/type/scroll/launch across supported operating systems. The earlier imported-snapshot custom-gateway test remains BLOCKED before assertions by missing eventsource-parser (MODULE_NOT_FOUND), not a failing assertion. See [OPENDIVE_ELRECO_MCP_LIFECYCLE_REVIEW_2026-12-28.md](OPENDIVE_ELRECO_MCP_LIFECYCLE_REVIEW_2026-12-28.md).

### 09 — Opendive (BOT-HARI-01/opendive)

**Inspected live upstream:** src/core/stopRequest.ts blob 6e6b44de89a64938241097dd42938ca56744b2c6; src/electron/main.ts blob 3053984346e5ec42b30b51ae51b44a475fe35fdf.

**F-01 remains confirmed and OPEN.** Electron startup publishes the PID file before calling the Windows stop-request watcher. Watcher initialization then synchronously removes stop.request before starting its polling interval. A CLI can therefore observe the newly published PID, create a valid stop marker, and have that marker deleted during watcher initialization.

**Patch state:** a reviewable unified-diff proposal and handoff guide are staged on branch patches/opendive-f01-stop-watcher-race in Personal-SkyDive. A standalone stop-request-order.test.mjs harness was added to that branch. It passed **3/3** checks: reproduction of the original ordering, delivery exactly once with watcher-before-PID publication, and watcher cleanup when PID publication throws. The harness models the source contract and does not execute the upstream TypeScript project. Upstream npm run build and npm test remain NOT RUN.

**Required correction:** clear stale markers and arm the watcher before publishing the PID; retain and dispose the watcher on shutdown; stop it if PID publication fails. Do not delete a PID belonging to another live process.

### 10 — Jiwa (AryaBandhu/jiwa)

**Inspected live upstream:** Jiwa v0.9.5 on `main`: `app/gateway-url.js` blob `8a3a65afc2bba24b49eeb53334bdf2e06eb28793`, `app/permissions.js` blob `9eafeff36fb04635831d41cfead026e9037ead1e`, `app/providers.js` blob `6881c4dbbf60978ebacdccd2708ba69fd3df79ca`, `app/connections.js` blob `034980663e8489053b5a6dd2f65a1810cb1cf423`, `app/main.js` blob `f3de820ee6dffb6ff1b5347e4df894293b323062`.

The gateway helper is the same parsed URL boundary as current OpenSky v0.9.19: WHATWG URL parsing; URL credentials/query/fragment/whitespace rejected; plain HTTP only for exact loopback or RFC1918/selected private IPv6/`.local` hosts; all other custom roots require HTTPS. The normalized root is used by settings, custom credential selection and requests. Saved custom credentials are prefixed with the normalized root and returned only when that root still matches; changing roots clears the stored key and auto-listening. Connection verification/server calls reject redirects.

**Product difference:** Jiwa's current main does not contain an `app/proxy.js` system-proxy routing layer, so the OpenSky per-destination proxy review should not be attributed to Jiwa. Its permission vocabulary is also version-specific: macOS uses actual Accessibility/ScreenCapture/Microphone status and a once-per-app `OldAccess` TCC reset restricted to the bundle ID; GNOME uses a `test` state for portal interaction; unsupported non-GNOME Wayland returns `help`; Hyprland/X11 check helper tools; Windows input is `ready` for standard apps with elevated windows explicitly excluded, while screen and microphone are `test` states rather than claimed grants.

**Existing tests inspected:** `test/custom-gateway.test.js` rejects URL credentials, queries/fragments, remote HTTP and host lookalikes, and tests saved key/root binding; `test/connections.test.js` tests connection checks; `test/onboarding.test.js` tests platform permission states, provider key isolation and `OldAccess`; `test/gnome.test.js` tests portal selection and display-source matching. These current upstream tests were inspected but **NOT RUN** in this review.

**Action authorization and secret handling (current upstream cross-file review):** the real desktop dispatcher calls `Guard.before()` before eligible input and `Guard.after()` to verify visible effects; Stop/cancel aborts the Guard controller, resets observations and increments the task epoch. The Guard binds review to the exact app, active window, accessibility target and screenshot. After consent it waits briefly, checks the task signal, rechecks the active app/window and then revalidates the target/screenshot before dispatch. An approved target that changes is refused; a failed/uncertain native press is never retried as a pointer click. The send path also captures a new baseline and checks for a fresh receipt rather than treating an old receipt as success.

The intent policy requires the request scope to explicitly allow consequential operations such as send, pay, delete, upload, permission grant or command execution; a refusal or absent request blocks the step and holds for the rest of that request. In hands-free mode, an explicitly requested non-permanent delete (Trash/Bin) can proceed without a prompt by design; permanent deletes and other irreversible consequences still ask. The locally detected consequence is additive: a model-supplied `effect` can add risk but cannot remove a locally detected control/target risk. Unknown or unnamed click targets are treated conservatively. User-selected review modes `all`, `clicks`, `matters` and `never` are persisted rather than silently changed.

Jiwa does not type passwords, OTPs, PINs, card numbers, Aadhaar or PAN values itself: secret detection hands the field back to the person. It also asks the native accessibility layer whether the focused field is secure before typing. These protections depend partly on target/app/control labels and the classifier; the README explicitly warns that detection can fail and says to enter passwords and verification codes yourself. Default mode is hands-free, so users who want a question on every action should select `all`.

**Existing control-guard tests inspected:** `test/control-guard.test.js` covers exact target/window binding, approval not transferable from model text, changed target rejection, no pointer retry after a failed native press, unverified-click no-repeat, abort/timeout discarding late results, and the sensitive-workflow review override. The tests also verify that a late screen/read result cannot overwrite a newer observation. These live upstream tests were inspected but **NOT RUN**.

**No new confirmed defect promoted.** Residual validation: run the current Node suite; test Windows standard versus elevated windows and actual secure-field detection; test irreversible controls with misleading/unknown labels and multi-step scope/refusal across apps; verify secret-field handoff on Windows/macOS; and retain a clear `all` review mode for deployments that do not want to rely on hands-free risk classification. The Windows `input: ready` label remains explicitly qualified by “Standard apps only. Windows protects elevated windows”; microphone and screen remain `test`, not grants. See [JIWA_GATEWAY_PERMISSION_REVIEW_2026-12-28.md](JIWA_GATEWAY_PERMISSION_REVIEW_2026-12-28.md).

## Cross-project patterns to preserve

1. **Do not publish readiness before safety mechanisms are armed.** F-01 and F-02 are both startup-order/readiness failures: a process/session becomes discoverable before a required stop mechanism is actually active.
2. **A safety resource must be all-or-nothing.** F-04 shows why a worker should not be called supervised when job creation, assignment, pipes, or reader startup has not succeeded.
3. **Parse network authorities; do not classify them with string prefixes.** The ZeroDrag false positive is avoidable with standard URL/IP parsing.
4. **Consent must be bound to a particular request and scope.** ThinkFlow's per-request confirmation IDs, LocalDive's sensitive-operation rules, and Elreco's observation UUID/expiry are useful patterns.
5. **A stop must invalidate pending work and stale capabilities.** Elreco's stop/close behavior and LocalDive's KillSwitch are useful references for cancellation and cleanup.
6. **Permission state should reflect tested capability, not just OS support or helper presence.** Keep ready, test, allow, help, and restricted semantics consistent.

## Test execution ledger

| Test group | Source | Result | Qualification |
|---|---|---:|---|
| F-01 semantic harness | Personal-SkyDive review branch | 3 passed / 0 failed | Isolated source-contract model; not upstream TypeScript tests |
| ThinkFlow confirmation + action gate | Captured snapshot | 488 passed / 0 failed | Focused Python tests only; current upstream suite not run |
| LocalDive safety | Captured snapshot | 550 passed / 0 failed | Isolated module; unrelated optional GUI/runtime imports stubbed; no desktop |
| F-05 PowerShell abort semantic checks | Live upstream patch contexts + in-session cancellation model | 3 scenarios passed | Seven Node tests declared but not run with node --test; Rust/Cargo/native Windows NOT RUN; descendant-process tree supervision unresolved |
| F-06 MCP abort semantic checks | Live upstream patch contexts + in-session model | 3 scenarios passed | Eight Node tests declared but not run; Rust/Cargo/HTTP integration NOT RUN |
| F-07 Linux MCP hook policy | Live upstream patch contexts + in-session model | 8 scenarios passed | Eight Node tests declared but not run; Rust/Linux/Wayland/Windows runtime tests NOT RUN |
| F-08 bridge token policy | Live upstream shared validator + in-session values | 8 token cases checked | Four Node tests declared but not run; npm/multi-user OS tests NOT RUN |
| OpenDive (elreco) custom-gateway attempt | Captured snapshot | BLOCKED before assertions | Missing `eventsource-parser` dependency |
| OpenDive (elreco) MCP tests | Current upstream source inspected | NOT RUN | Three unit tests and a stdio smoke script exist; no approval/desktop runtime exercised |
| Windows Skydive network tests | Current upstream source inspected | NOT RUN | No native Windows adapter/DNS/ACL run |
| OpenSky / Jiwa Node tests | Current upstream source inspected | NOT RUN | URL/proxy/permissions/Guard tests inspected only |
| ThinkFlow current-upstream suite / native driver | Current upstream source inspected | NOT RUN | Earlier 488 result applies only to captured snapshot; real reset integration pending |
| LocalDive current-upstream suite / MCP | Current upstream source inspected | NOT RUN | Earlier 550 result applies only to captured snapshot; no current project suite run |
| Freefall native Windows injection | Current upstream source | NOT RUN | Thread creation/readiness failure injection required |
| ZeroDrag F-03/F-04 native Rust/Windows tests | Current upstream source | NOT RUN | URL tests, Job Object failures and suspended-process integration pending |
| Complete application suites / desktop tests | Ten source snapshots and current-upstream files | NOT RUN | Static/source review and semantic models are not runtime certification |

## Priorities for the next engineering batch

1. **F-01/F-02:** apply the staged fixes to writable forks and run TypeScript/Rust focused tests plus native Windows startup/readiness failure injection.
2. **F-03/F-04:** implement and test the shared parsed-URL classifier; implement strict suspended-child/Job Object ownership and native parent-termination tests.
3. **F-05:** run Rust interruption/timeout tests for PowerShell on Windows; then place PowerShell under kill-on-close Job Object supervision and prove descendants terminate on Stop/timeout.
4. **F-06:** run `cargo fmt` and `cargo test -p zerodrag-app`; add a deterministic local HTTP test for Stop during an MCP request and make remote-write uncertainty explicit.
5. **F-07:** run Linux Wayland without `/dev/input` access; prove Drive/Background refuses startup while Guide starts read-only; verify evdev success and Windows/GUI regressions.
6. **F-08:** run `node --test tests/bridge.test.mjs` on Linux/macOS/Windows; verify weak environment token rejection for both HTTP and private IPC, with 32/256-character boundary tests.
7. **Cross-project native validation:** run current upstream tests and supported OS integration for Windows Skydive, OpenSky, ThinkFlow, LocalDive, OpenDive and Jiwa; prioritize stale target/approval, expiry, and cancellation races documented in each section.
8. **Integrity:** obtain the original ZIP archives again and reconcile the 296 pre-existing blobs by archive member path and pre-annotation SHA-256.

The companion safety regression matrix records subsystem, evidence, disposition and next test for all ten projects. Finding-specific patch proposals and expanded second-pass reports are linked from the root README and audit summary; they remain review artifacts in Personal-SkyDive and have not changed upstream third-party repositories.
