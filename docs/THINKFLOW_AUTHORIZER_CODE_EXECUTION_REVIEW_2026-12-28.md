# ThinkFlow — Authorizer, Python code-check and worker-reset second review

**Date:** 2026-12-28  
**Upstream:** [ThinkFlowLab/openSkydive](https://github.com/ThinkFlowLab/openSkydive), branch `main`

## Review result

**No new confirmed defect promoted.** The current design is layered: code inspection, per-run authorization, final dispatch admission, bounded tool execution, and driver-worker reset are all separate gates.

## Execution path verified

`driver.run_step()` first calls `code_check.check(code, known=...)`. If that returns no refusal, it calls the run's `Authorizer`. Only after authorization does it recheck any target, run the Authorizer's `before_dispatch` admission check and invoke `code_loop.limited()` around the desktop RPC.

`Gate.check()` refuses input outside Act mode, checks the configured application scope, rejects background input that cannot be directed to an app/element, and applies confirm/confirm-all policy. `Authorizer.__call__()` tracks user-app/target state, confirmation withdrawals, pause/stop epochs and repeat agreements; it rechecks those immediately before dispatch. The confirmation manager uses request IDs and ignores duplicate/late answers.

`code_check.py` allows only a restricted AST syntax and import/member allowlist. It refuses dynamic code execution (`exec`/`eval`/`compile`), unsafe `getattr`, private/dunder introspection, file access, native loaders, subprocess, threads, task runners and frame/code-object paths. It follows aliases of the Computer object and catches input methods reached via direct calls or stored attributes. Its own module note acknowledges static checking is best-effort and relies on the driver SDK's per-call boundary plus worker reset for defense in depth.

`code_loop.limited()` uses a 15-second ceiling for code classified as potentially input-producing and 60 seconds for read-classified code. It races the call against Pause/Stop and, if the call must be cut, cancels it, requests `computer_use_reset`, waits up to `RESET_WAIT`, and drains the RPC before returning. The worker also resets between calls on Pause/Stop and at task end if leftover code may remain.

## Reset failure and Act-mode behavior

`Worker.reset()` marks the worker unconfirmed as soon as reset is requested. A failed, timed-out or late reset does not clear that flag. Before the next call, the worker retries reset. If the second attempt remains unconfirmed, Guide/Dry-Run calls are withheld because the old worker could still click; an explanatory note says the worker may still contain running code. Act mode is allowed to continue after that retry but still uses fresh CodeCheck/Authorizer/dispatch admission. This behavior is explicitly asserted in `test_unconfirmed_reset.py`.

That is a documented trust boundary rather than a confirmed bypass: the code checker prohibits ordinary ways of leaving a thread/process running, and the driver SDK is expected to reject commands belonging to a completed tool call. Still, fake-driver tests cannot prove that a late/orphaned task can never dispatch during a later Act call on every supported OS. This is the highest-priority remaining integration test for this subsystem.

## Existing tests inspected

- `bridge/tests/test_code_check.py`: static refusal of threads/out-of-SDK activity, alias and indirect invocation checks, import/module-member allowlist, and reset/leftover-worker cases.
- `bridge/tests/test_code_loop.py`: 15/60-second ceilings, Stop/Pause cancellation, reset timeouts, reset races and late completion handling.
- `bridge/tests/test_gate.py`: mode/scope restrictions, dynamic input recognition, aliases, global input and confirmation policy.
- `bridge/tests/test_confirmation.py`: request-ID uniqueness, duplicate answer handling and rejection of late answers.
- `bridge/tests/test_unconfirmed_reset.py`: failure, delayed and overlapping resets; Guide/Dry-Run withheld behavior; Act-mode behavior; and reattempt logic.

These live upstream tests were inspected but **NOT RUN** in this review. The previously recorded 488 focused confirmation/gate tests passed against the imported captured snapshot under Python 3.13; that historical result is not a run of today's upstream files.

## Source pins

| File | Blob |
|---|---|
| `authorizer.py` | `6ae8136f7900ecd5c3e4d4fcf9b746a2fa4ec373` |
| `gate.py` | `520d913b4d78cfbeaff47048be162c2c84198296` |
| `code_check.py` | `a6d5b95a746a06f18312fcda08060bf74c839a7c` |
| `code_loop.py` | `006a69d4efa0c6f16c7803ae7470cd460c8d9b6e` |
| `driver.py` | `6e4d99a75121f732a44e2572965f7b889f0f470b` |
| `session.py` | `791e277dc9c20db44ef21ae3ff386b18e01a4502` |
| `test_code_check.py` | `1a5760a7d60f044e0a17d229e01ad77a1384d487` |
| `test_code_loop.py` | `6aa22f90804b594962610c31b4613ff6057d8238` |
| `test_gate.py` | `cbcf4a4a474bb97276ed9d8138679390be792c4a` |
| `test_confirmation.py` | `4e242d50fff136517a7d42d1842320e20e1908e6` |
| `test_unconfirmed_reset.py` | `6d73e130a0a1be855b74d20786bb375fddfc9cc2` |

## Disposition

**Positive control; no patch proposed.** Run current upstream Python tests with project dependencies installed, then a native driver integration matrix: reset returns error, reset times out, reset acknowledges late, Pause/Resume crosses an approval, and an old worker thread attempts a command during a later Act request. Verify that SDK request-scoping and driver reset truly prevent stale input. Keep `confirm_all` available for deployments that require confirmation for every input action.