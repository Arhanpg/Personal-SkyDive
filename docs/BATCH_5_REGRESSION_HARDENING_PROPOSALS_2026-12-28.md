# Batch 5 — Positive-control regression hardening proposals

Date: 2026-12-28  
Repository: Arhanpg/Personal-SkyDive  
Scope: Add focused regression coverage for LocalDive's mandatory credential/payment confirmation floor and OpenDive's MCP observation expiry / in-flight Stop lifecycle. Clarify two existing positive-control validation boundaries in ThinkFlow and OpenSky.

## Executive result

Two test-only patch proposals are staged on separate Personal-SkyDive review branches:

- LocalDive R01: add one MCP regression test proving that password-field typing and payment actions are still refused when \`allow_risky=True\` and the MCP client cannot elicit confirmation.
- OpenDive R02: add three MCP lifecycle tests for exact 30-second observation expiry, Stop during an in-flight desktop action, and client disconnect during an in-flight desktop action.

Both proposed patch hunks were checked against the current live upstream test files. Their old-side contexts match exactly and their unified-diff hunk counts are internally consistent. No test file in either upstream repository was modified, and neither upstream test suite was executed.

No new confirmed defect is promoted in this batch. The proposals address missing regression coverage for safeguards already present in the reviewed source.

## R01 — LocalDive always-confirm behavior under allow_risky

Upstream: \`EschatiaLabs/localdive\`, branch \`main\`  
Live source file: \`tests/test_mcp_server.py\`  
Source blob SHA: \`3ea197eb2aae2360c726f47b870b1e2b827a056b\`

Review branch: \`patches/localdive-allow-risky-always-confirm-tests\`

Staged files:
- \`upstream-patches/localdive/R01-allow-risky-always-confirm.patch\`
- \`upstream-patches/localdive/r01-allow-risky-always-confirm.test.mjs\`
- \`upstream-patches/localdive/README.md\`

### Proposed regression

The appended test creates a fake checkout window with:
- a textbox named \`Password\`;
- a button named \`Pay $12\`;
- an actuator log and a payment callback counter.

It creates the MCP server with \`allow_risky=True\`, connects a client that has no elicitation callback, then attempts both operations. It expects both results to have \`code == "needs_user"\`, the password control to remain at its initial \`None\` value, the payment callback not to run, and the actuator input log to remain empty.

This specifically protects the policy floor in \`SafetyPolicy._ALWAYS\`: payment actions, password/payment fields and card numbers remain confirmation-required even when YOLO / \`allow_risky\` is enabled. System password/permission dialogs remain a separate forbidden category.

### Patch integrity

- One unified-diff hunk.
- Old side: 5 lines; new side: 46 lines.
- Exact old-side context matched at source line 1022.
- Hunk counts: PASS.
- Current upstream source SHA is unchanged from the pinned blob above.

The test uses the fake desktop's actual initial field state: \`Control.value\` starts as \`None\`, so the regression asserts \`password.value is None\` rather than assuming an empty string.

### Execution status

The proposed Python test and \`pytest tests/test_mcp_server.py\` were NOT RUN. The companion Node patch-contract harness is committed but was NOT RUN. Full LocalDive pytest and native desktop validation remain pending.

## R02 — OpenDive MCP observation and in-flight action lifecycle

Upstream: \`elreco/opendive\`, branch \`main\`  
Live source file: \`test/mcp-server.test.js\`  
Source blob SHA: \`d6bdeba6742588a9a31b8754ab3d60f1f962ed46\`

Review branch: \`patches/opendive-observation-expiry-inflight-stop-tests\`

Staged files:
- \`upstream-patches/opendive/R02-observation-expiry-inflight-stop.patch\`
- \`upstream-patches/opendive/r02-observation-expiry-inflight-stop.test.mjs\`
- \`upstream-patches/opendive/README.md\`

### Proposed regressions

The patch appends three tests to the existing in-memory MCP server test file.

1. **Exact observation expiry:** intercept the 30,000 ms timeout, observe once, trigger the expiry callback, then try \`desktop_act\` with the expired UUID. The test expects an error and the desktop Stop callback.
2. **Stop during \`desktop_act\`:** hold the desktop action on a deferred promise, call the MCP \`stop\` tool, release a simulated late success, then assert the pending response is still an error and the same observation cannot be replayed. The action attempt counter must remain exactly one.
3. **Disconnect during \`desktop_act\`:** hold the action, close the MCP client, then release the late result. The test asserts the request does not surface as a successful response, the desktop action was attempted only once, and the server close lifecycle calls Stop then closes the desktop adapter.

The current implementation already establishes a 30-second observation timer, one-use UUIDs, shared Stop invalidation, a single pending request, and an \`onclose\` path that stops and closes the desktop adapter. R02 turns those control-flow requirements into targeted regression tests; it does not modify runtime logic.

### Patch integrity

- One unified-diff hunk covering the append to the existing test file.
- Old side: 10 lines; new side: 107 lines.
- Exact old-side context matched at source line 128.
- Hunk counts: PASS.
- Current upstream source SHA is unchanged from the pinned blob above.

### Execution status

The three proposed Node tests, \`npm run test:mcp\`, full \`node --test\`, and real stdio / desktop smoke tests were NOT RUN. The companion Node patch-contract harness is committed but was NOT RUN.

## Positive-control validation refinements

### ThinkFlow — unconfirmed driver reset and Act mode

The current source intentionally treats Act differently from Guide/DryRun when a driver reset cannot be confirmed after retry. \`Worker.running()\` retries an unconfirmed reset before dispatching another call. If it remains unconfirmed, Guide/DryRun calls are withheld because stale worker code may still contain input capability. Act mode is allowed to proceed through its normal fresh authorization path, with the unconfirmed-reset warning recorded for the model/user.

This is not promoted to a new finding: \`bridge/tests/test_unconfirmed_reset.py::test_a_run_that_may_click_still_runs\` explicitly asserts the Act-mode behavior. However, because the source warning states that earlier code may still be running, native driver integration must prove that a failed or late reset cannot leave old input executing concurrently with a later Act call. The optional \`test_code_loop_mcp.py\` integration also uses \`pytest.importorskip("computer_use_agent.connection")\`; CI should run it in a dedicated job with that dependency installed rather than silently skipping it.

### OpenSky — proxy integration skip condition

The current \`test/proxy.test.js\` includes deterministic resolver/proxy-routing tests, including concurrent destinations. Its actual global proxy integration test, \`downloads, services and live conversations leave through the system's proxy\`, is skipped when \`http.setGlobalProxyFromEnv\` is unavailable (the test's skip message is \`Needs a newer Node.js\`). CI must therefore pin an Electron/Node runtime that provides that API, and report the skip count rather than treating the source test's presence as runtime coverage.

## Review-branch test status

| Proposal | Patch context | Hunk counts | Upstream regression test executed | Upstream source modified |
|---|---:|---:|---|---|
| LocalDive R01 | Exact match | 5→46 | No | No |
| OpenDive R02 | Exact match | 10→107 | No | No |

Patch-contract harness files are present on their respective Personal-SkyDive review branches. They are validation aids, not substitutes for the upstream Python/Node suites.

## Next execution gate

1. Apply R01 in a writable LocalDive fork and run \`pytest tests/test_mcp_server.py\`; then run the full pytest suite.
2. Apply R02 in a writable OpenDive fork and run \`npm run test:mcp\`; then run the full \`node --test\` suite and an isolated stdio smoke.
3. Run ThinkFlow's optional computer-use reset integration in a dedicated CI environment, including reset-failure and late-reset ordering across a subsequent Act task.
4. Run OpenSky proxy integration on an Electron/Node runtime where \`http.setGlobalProxyFromEnv\` is present; report any skips explicitly.
5. Preserve native Windows/macOS/Linux desktop checks as a separate validation gate.

No upstream third-party repository was modified in Batch 5. R01 and R02 remain test-only proposals, not applied or fix-verified patches.
