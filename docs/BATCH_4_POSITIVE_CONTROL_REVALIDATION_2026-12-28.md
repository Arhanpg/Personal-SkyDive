# Batch 4 — Positive-control revalidation across six repositories

Date: 2026-12-28
Repository: Arhanpg/Personal-SkyDive
Scope: OpenSky, Windows Skydive, ThinkFlow, LocalDive, OpenDive (elreco), and Jiwa.

## Executive result

All six positive-control projects were re-fetched and reviewed at source level, including their current control/authorization implementation and focused regression tests. This pass found no new confirmed defect to promote to F-09 or beyond.

The positive-control designation means the reviewed source shows the documented safeguards and the test set contains relevant focused cases. It does not mean the complete project suites, native platform tests, or end-to-end desktop sessions passed in this environment. The current upstream test files were inspected but NOT RUN.

The machine-readable register is BATCH_4_POSITIVE_CONTROL_TEST_MATRIX_2026-12-28.csv.

## 1. OpenSky — gateway, credentials and proxy isolation

Current source pins:
- app/gateway-url.js: 8a3a65afc2bba24b49eeb53334bdf2e06eb28793
- app/proxy.js: 573cee683547493bfb64242f38e96dc6bab8f717
- test/custom-gateway.test.js: 9c5bd284fb8b99f0cacf96bd88a2cf568253bf9a
- test/proxy.test.js: 367d22180b07fb034af0de8fb807e50fe73a2d96

Verified source/test evidence:
- WHATWG URL parsing rejects malformed roots, URL credentials, whitespace, query/fragment and remote plaintext HTTP.
- Custom keys are bound to the normalized gateway root. Changing host or tenant path clears the saved key and disables auto-listening; environment keys require a matching configured API root.
- Credential metadata does not expose key values. Redirects are refused by the custom gateway request path.
- System proxy selection is per destination. Direct/local addresses are excluded, destination switches update proxy state, and tests cover two simultaneous destinations taking different routes. Resolver timeout/error leaves the previous setting unchanged.
- The actual global-proxy integration test is conditional: it skips unless `http.setGlobalProxyFromEnv` is available (skip note: Node.js must be new enough). A passing unit-only run with that case skipped would not verify the live global fetch/WebSocket proxy path.

Remaining work:
- Run the current Node/Electron project suite.
- Run the global-proxy integration case on an Electron/Node runtime that provides `http.setGlobalProxyFromEnv`, and exercise the actual Electron session proxy resolver on Windows, macOS and Linux.
- Run permission transitions on supported desktop environments; source tests do not replace native accessibility/input permission checks.

Disposition: positive control; no new defect promoted.

## 2. Windows Skydive — network binding and authorization

Current source pins:
- src/network.rs: b7afcfffcbd69f43492fc9ab7d4cd82dc581f8e4
- src/lib.rs: 1f8741c30650fc0d2e94440c064faaaa3da661b6
- src/tests.rs: c126c035d416821dd84decdb88a8c5ca2adf239b

Verified source/test evidence:
- The bridge resolves an allowed numeric address before binding rather than resolving a hostname again for the listener.
- For wildcard listeners, authorization uses the accepted socket's actual local destination address/port.
- Browser-origin requests are rejected. Host must match the exact listener destination or a discovered MagicDNS host.
- Bearer credentials are compared with Rust's constant-time equality primitive, subtle::ConstantTimeEq.
- In-memory Axum router tests assert wrong bearer credentials, wrong hosts and Origin headers are rejected before a request reaches the desktop queue. The queue remains empty after those negative cases.

Remaining work:
- Run the Rust test suite and compile for the supported Windows target.
- Exercise real DHCP/VPN/adapter changes, DNS changes, wildcard listener destination checks, Tailscale/MagicDNS publication and local token-file ACLs on native Windows.
- Verify restart and adapter transitions do not leave a stale numeric listener binding.

Disposition: positive control; no new defect promoted.

## 3. ThinkFlow — authorization, dispatch and worker reset

Current source pins:
- bridge/openskydive_bridge/code_loop.py: 006a69d4efa0c6f16c7803ae7470cd460c8d9b6e
- bridge/openskydive_bridge/authorizer.py: 6ae8136f7900ecd5c3e4d4fcf9b746a2fa4ec373
- bridge/tests/test_code_loop_mcp.py: b06f55e1145b2647b33205e5ffb1e1450d5770fd
- bridge/tests/test_terminal_input_asks.py: 36d092366b4eb5c7ed61cda5f7eb819eb8698cd1

Verified source/test evidence:
- Final before_dispatch rechecks current run hold epoch, withdrawal/confirmation state, arbiter availability and dispatch permission immediately before input.
- limited() races work against pause/stop, cuts pending work and requests a driver worker reset.
- An unconfirmed reset is retried. Guide/DryRun are withheld if the worker remains unconfirmed. Act mode is intentionally allowed to proceed after the retry through the ordinary fresh per-action authorization path; `bridge/tests/test_unconfirmed_reset.py::test_a_run_that_may_click_still_runs` explicitly asserts this behavior. The worker reports that the previous reset was not confirmed, so a native test must prove that old driver input cannot overlap a later Act dispatch.
- test_a_method_an_earlier_run_left_in_the_worker_is_not_run protects against invoking a stale method left in an earlier worker state.
- test_code_loop_mcp.py uses a stand-in MCP server with a continuing worker loop and exercises reset following cut/pause/stop. It calls pytest.importorskip("computer_use_agent.connection"), so it is skipped if that optional dependency is not installed in the bridge-only CI environment.

Remaining work:
- Make the optional driver-reset test an explicit CI job with the required package installed, rather than allowing it to be silently skipped in the bridge-only environment.
- Run the real driver integration and prove a failed/late reset cannot leave old worker input executing concurrently with a later Act call; preserve the existing policy that Guide/DryRun are withheld while the reset is unconfirmed.
- Run native desktop tests for target OS backends.

Disposition: positive control; no new defect promoted.

## 4. LocalDive — KillSwitch, consent and MCP scope

Current source pins:
- src/localdive/mcp_server.py: 9db56193972fa293068240a82e03a2c496f67b4d
- src/localdive/safety/policy.py: d70bf28835f270a092d4a78dfe940eaa68d1de6e
- src/localdive/safety/killswitch.py: dc41d110980f482a05c5a26fdc35571aec5b971e
- tests/test_mcp_server.py: 3ea197eb2aae2360c726f47b870b1e2b827a056b

Verified source/test evidence:
- KillSwitch exposes Stop/Pause checks. A slow during() call discards late answers after Stop/Pause; it cannot undo provider-side work already started.
- MCP run_task asks once before execution for a goal-scoped approval covering risky/low-confidence confirmations. Declining prevents the relevant action; a client without elicitation receives an unavailable/refusal result.
- An unexpected confirmation not covered by the upfront goal question is refused, not assumed approved.
- Policy _ALWAYS rules retain mandatory confirmation for payment actions, password/payment fields and card numbers even when YOLO/allow_risky is enabled.
- System password/permission dialogs are forbidden for automation even when YOLO is enabled.
- Existing MCP tests cover accept/decline/unavailable behavior, low-confidence refusal, password-field elicitation, forbidden system-dialog refusal, cancellation, read-only tools and redaction of typed text and key values in logs.

Remaining work:
- Add one focused test combining create_server(allow_risky=True) with password-field and payment-action paths, asserting the call does not silently pass and no actuator input is dispatched. The current source policy is fail-closed, but the explicit regression combination is not present in the reviewed test file.
- Add a cross-goal isolation test ensuring confirmation accepted for one run_task goal cannot authorize a later goal.
- Run current upstream pytest suite. The earlier 550-pass result was from the captured snapshot with temporary optional-dependency stubs, not this live upstream checkout.

Disposition: positive control; test gap recorded, no confirmed defect promoted.

## 5. OpenDive (elreco) — observation lifecycle and MCP Stop

Current source pins:
- app/mcp-server.js: 67d08a733ee7d1329cb792037a9c15a9dbee8f77
- test/mcp-server.test.js: d6bdeba6742588a9a31b8754ab3d60f1f962ed46
- docs/mcp.md: 0b37c19697cd0d65202821a9ae7008e83849c59a

Verified source/test evidence:
- Optional MCP server is stdio-only; it opens no HTTP listener.
- It permits one pending tool request. Abort signals and local Stop call the shared stop path, invalidate the observation and pause further actions.
- Each observation is a single-use UUID with a 30-second timer. A new observation invalidates the old one; desktop_act clears the observation before dispatching the action.
- Tool schemas are strict and bounded. Errors refuse replay and warn that an unconfirmed action may have succeeded. Server close stops the task and closes the desktop adapter; client disconnect closes the process.
- Existing in-memory tests cover stale/one-use observation IDs, malformed/unsupported actions, local/remote Stop and non-replay after declined approval.

Remaining work:
- R02 is now staged on the Personal-SkyDive review branch `patches/opendive-observation-expiry-inflight-stop-tests`: it adds a deterministic 30-second expiry test plus Stop/disconnect tests during an in-flight `desktop_act`, asserting no late success or replay. The proposal is not applied upstream and has not been executed.
- Run npm run test:mcp, Node test suite and real stdio smoke in an isolated profile; actual desktop approval and platform access remain untested here.

Disposition: positive control; test gaps recorded, no new defect promoted.

## 6. Jiwa — custom gateway, secrets and action approval

Current source pins:
- app/gateway-url.js: 8a3a65afc2bba24b49eeb53334bdf2e06eb28793
- app/providers.js: 6881c4dbbf60978ebacdccd2708ba69fd3df79ca
- app/main.js: f3de820ee6dffb6ff1b5347e4df894293b323062
- test/custom-gateway.test.js: e947566343846f7b02833ea7f48e115b2012e21b
- test/connections.test.js: 50cdd6a4c563660f74e826c2bad9e9bd79c90352
- test/approval.test.js: a2e032214c19a3e2951e8b62fd145cda1d92f186
- test/intent.test.js: c3a41c3853f266a596aceeef06813e111ba04067

Verified source/test evidence:
- Parsed gateway URL policy rejects credentials, malformed paths, query/fragment and public plaintext HTTP; private LAN and loopback HTTP are allowed by policy.
- Custom credentials use encrypted config storage and are bound to the normalized API root, including tenant path. The key is checked again at use time if preferences are edited manually. Environment keys also require their corresponding configured root.
- Provider connection tests set redirect: "error" and ensure key values are not leaked in URLs or error messages.
- Approval tests show local policy requires a human hand for payment/delete/run/unknown actions even when a model reports the action harmless. Approval is rechecked if another window becomes foreground while the question is open; stale typed words are not carried across windows, requests or conversations. Voice cannot approve payment/delete/run actions that require a hand.
- Intent tests preserve the rule that no request is not permission.

Remaining work:
- Run Node suites and validate approval changes against native UI state.
- Exercise Windows elevated-window behavior, macOS TCC prompts and Linux portal permissions; those platform states are not certified by source tests alone.

Disposition: positive control; no new defect promoted.

## Cross-repository conclusions

No new confirmed defect was promoted in this batch. The most important existing controls are:
1. Revalidate target/approval immediately before dispatch (ThinkFlow, Jiwa).
2. Keep credentials bound to normalized service roots and reject redirects (OpenSky, Jiwa).
3. Do not let headless clients turn missing human approval into consent (LocalDive).
4. Invalidate stale observations and never replay uncertain actions automatically (OpenDive).
5. Authenticate before placing a request onto the desktop execution queue (Windows Skydive).

## Batch 4 execution ledger

| Project | Focused source tests inspected | Executed in this batch | Native/runtime items pending |
|---|---|---:|---|
| OpenSky | Custom gateway, proxy, connections and permission tests | 0 | Node/Electron suite; global-proxy integration is skipped unless `http.setGlobalProxyFromEnv` exists; actual per-platform proxy/permission integration |
| Windows Skydive | In-memory Axum routing and network resolver tests | 0 | Cargo tests; real Windows DHCP/VPN/DNS and adapter/ACL behavior |
| ThinkFlow | Worker reset, terminal stale-name guard, MCP stand-in and unconfirmed-reset policy | 0 | Optional dependency CI job; native proof that an old worker cannot overlap a later authorized Act call after reset failure/late response |
| LocalDive | MCP consent, policy, KillSwitch and redaction tests | 0 | Current pytest suite; explicit allow_risky plus credential/payment negative test |
| OpenDive | MCP observation, Stop, malformed input and non-replay tests | 0 | R02 staged (not applied/run); Node suite/stdio smoke and desktop approval |
| Jiwa | Gateway, connections, action approval and intent tests | 0 | Node suite; Windows/macOS/Linux native permission and target revalidation |

All source files and test files above were inspected through GitHub; none of these project tests were executed in this environment. This is a source-based control review, not runtime certification.

## Next steps — highest throughput

1. Build a shared CI-ready smoke matrix for the six positive-control repositories and run each repository's focused test target once, capturing exact command, tool version, commit SHA, output and skips.
2. Implement the three highest-value focused regression additions first: ThinkFlow optional driver reset in a dedicated CI job; LocalDive allow_risky password/payment refusal; OpenDive fake-clock expiry and in-flight Stop/disconnect.
3. Execute native Windows tests for Windows Skydive/F-02/F-04/F-05 and Linux Wayland/evdev tests for F-07, then platform permission checks for OpenSky/Jiwa.
4. Re-run all relevant upstream tests after any patch changes and update the central finding/test matrix. Do not label a source-inspected test as passed until the exact command has executed.
5. Finish 296-path archive byte reconciliation once original ZIPs are available.

No upstream third-party code was modified in Batch 4. Positive-control projects remain source-reviewed; native/runtime validation is still pending.
