# ThinkFlow R03 — driver-backed MCP reset CI coverage

Upstream: https://github.com/ThinkFlowLab/openSkydive  
Branch: `main`  
Last upstream head checked: `996823fbbc30996ec81050c121cf8740115e74bd` (2026-12-28)  
Scope: CI/test-selection proposal only; no runtime source change and no new vulnerability finding.

## Why this proposal exists

The existing `bridge/tests/test_code_loop_mcp.py` test module is guarded by:

```python
pytest.importorskip("computer_use_agent.connection")
```

The regular bridge CI installs `.[dev,mcp,live]`, but not the separately installed computer-use agent. The module therefore skips in that job when the optional package is absent.

The Linux `linux-remote-start` job already calls `scripts/setup-agent.sh "$RUNNER_TEMP/computer-use"`. That setup installs the pinned computer-use checkout and its `[agent]` extra into `bridge/.venv`. R03 runs the existing integration module immediately after that setup, and first imports `computer_use_agent.connection` so a missing driver fails visibly rather than being reported as a skipped test.

The `scripts/ci_jobs.py` path map is also amended so a pull request that changes `bridge/tests/test_code_loop_mcp.py` triggers `linux-remote-start`.

## Tests exercised by the proposed CI step

- Cut/call deadline: the remote stand-in worker stops producing clicks after the bridge cuts the call.
- Pause: the stand-in worker stops producing clicks after Pause.
- Stop/cancellation: the stand-in worker stops producing clicks after cancellation.

The test runs against a stand-in MCP server over the installed computer-use connection. It does not require a live desktop, live model, or user API key.

## Current source pins checked

- `.github/workflows/tests.yml`: `08faacd9161e453180d26d998d0d6d7bb70b8357`
- `scripts/ci_jobs.py`: `4575689a34ef9480a1e61d61ebbe2ff8bca5d8bb`
- `bridge/tests/test_code_loop_mcp.py`: `b06f55e1145b2647b33205e5ffb1e1450d5770fd`
- `scripts/setup-agent.sh`: `a3322c8af039ab070ef5d0bfbcc9b2c044e44542`
- The setup script reads the exact driver ref from `scripts/computer-use.ref` and installs `$CU_DIR[agent]` in `bridge/.venv`.

## Important limitation

This CI proposal makes the existing cut/Pause/Stop test run with the pinned driver connection instead of silently skipping due to an absent package. It does **not** prove that a failed or late driver reset cannot leave old input executing concurrently with a later Act call. The current Act-mode continuation after an unconfirmed reset is explicitly asserted by `test_a_run_that_may_click_still_runs`; it is not promoted to a defect here. A deterministic driver-level overlap/failure-injection test remains outstanding.

## Patch and harness

- `R03-driver-backed-mcp-reset-ci.patch` — two-file CI path and workflow patch.
- `r03-driver-backed-mcp-reset-ci.test.mjs` — Node patch-contract checks.

Patch-context and runtime validation are still required in a writable upstream fork. This branch contains review material only; no upstream file or workflow has been changed or executed.
