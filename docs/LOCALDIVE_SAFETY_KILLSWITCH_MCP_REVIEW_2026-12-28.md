# LocalDive — KillSwitch, always-confirm policy and MCP consent second review

**Date:** 2026-12-28  
**Upstream:** [EschatiaLabs/localdive](https://github.com/EschatiaLabs/localdive), branch `main`  
**Package version:** 0.3.0

## Review result

**No new confirmed defect promoted.** The second review followed Stop/Pause through the actual API and MCP request lifecycle, then checked that sensitive-operation and system-dialog rules survive the `--allow-risky` path.

## Stop, pause and old-worker lifecycle

`KillSwitch` holds distinct stopped and paused events. `stop()` sets the hard-stop event and wakes paused work; `pause()` prevents new input; `check()` and `wait()` raise dedicated `StoppedError`/`PausedError` signals. `during()` is intentionally for slow model/provider calls: it runs the call in a daemon thread, polls Stop/Pause, and discards a late answer. The provider call itself cannot be killed, but it has no desktop actuator capability.

The first concern was whether a lingering provider thread could observe `stop.reset()` for a later task and resume. The session lifecycle closes that cross-task path: `DuplexSession` keeps a cancelled request as active and does not dispatch the next request until the previous backend worker posts its end event. `tests/session/test_duplex.py::test_cancel_is_immediate_and_the_next_task_waits_for_the_old_one_to_end` uses a fake backend that ignores cancellation, then verifies that the next task waits and `most_at_once == 1`.

The MCP server has a separate `anyio.Lock` around desktop operations. `use_desktop()` runs blocking work in a thread under `asyncio.shield`; on client cancellation it sets Stop and waits for the thread to return before releasing the desktop lock. The `PynputActuator` records held keys/buttons and uses a `finally` path to release them; while a key/button is held it checks hard Stop without waiting for Pause. No shared-switch reset race was found in the reviewed sequencing.

## Policy: payments, credentials and system dialogs

`SafetyPolicy` evaluates the control being pressed, the target, the role, the current foreground app/window and the deed—not merely the window title. `_ALWAYS` contains payment actions, typing into password/payment fields and valid payment-card numbers. `PolicyDecision` keeps `confirmation_required` set for those reasons even with `yolo=True`. Separately, recognized system permission/password dialogs return `forbidden=True`; the executor refuses them even with `yolo=True`.

Tests inspect these rules directly: multilingual system-dialog fixtures are forbidden with and without yolo; `tests/test_browser.py::test_a_payment_asks_even_when_risky_actions_are_allowed` checks payment buttons even behind lower-risk content and Enter-submit paths while the override is enabled; the password-field test verifies a yes is required and that the secret is not logged or repeated. The MCP tests verify direct risky action elicitation, password typing and refusal of a `SecurityAgent` dialog.

### MCP consent scope

Direct MCP actions use per-action `Resolve` confirmations. For MCP `run_task`, `_run_task_confirmation()` asks once before the task: “Approve the confirmations that arise during this run_task goal (risky or low-confidence actions) without being asked again?” and includes the exact goal text. Accepting that prompt supplies the task confirmer for the confirmations that arise in that goal; declining returns false. This is an explicit goal-scoped batch-consent design, not a hidden bypass, but it is broader than asking separately for each payment/credential action.

`--allow-risky` without an overlay does not bypass `_ALWAYS`: it skips ordinary risky-action questions, but the run-task confirmation callback is `_NOT_REQUIRED`; if a sensitive action still asks, the callback raises `ConfirmationUnavailable` instead of treating it as approved. With an overlay, the `confirm()` closure asks locally. Direct MCP operations still resolve the actual payment/password risk and request elicitation.

For deployments that require a separate approval for every payment or credential step, use the direct action tools with per-action confirmation, or add a dedicated sensitive-step elicitation to `run_task`. Keep the goal-level consent prompt explicit about its scope.

## Existing upstream tests inspected

- `tests/test_safety.py`: multilingual risk labels, harmless-control counterexamples, `yolo` behavior and system dialogs forbidden with/without yolo.
- `tests/test_browser.py`: payments ask even when risky actions are allowed; password fields ask and secrets are not logged or repeated.
- `tests/test_mcp_server.py`: direct MCP confirmation allow/decline, title-bar close, run-task goal consent, password typing, system-dialog refusal, and cancellation.
- `tests/session/test_duplex.py`: immediate cancellation and proof that the next task waits for an old worker even when that worker ignores cancellation.
- `tests/session/test_backend.py`, `tests/test_takeover.py` and `tests/test_executor.py`: backend stop/reset, takeover and input-release behavior.

These live upstream tests were inspected but **NOT RUN** in this review. The earlier recorded 550/550 `test_safety.py` result was run against the imported captured source snapshot, with temporary stubs for unrelated optional GUI/screen/config imports (PySide6, mss, tomli_w). It is not a test result for current upstream main. No real desktop or MCP-connected desktop was accessed in this review.

## Current upstream source pins

| File | Blob |
|---|---|
| `pyproject.toml` | `fc5eb8bbde66144abc5fe2122495d57a262c0c6f` |
| `src/localdive/safety/killswitch.py` | `dc41d110980f482a05c5a26fdc35571aec5b971e` |
| `src/localdive/safety/policy.py` | `d70bf28835f270a092d4a78dfe940eaa68d1de6e` |
| `src/localdive/api.py` | `a77338d817b78305403ef80de2a2b3677e5e13e3` |
| `src/localdive/mcp_server.py` | `9db56193972fa293068240a82e03a2c496f67b4d` |
| `src/localdive/session/duplex.py` | `3d143df5bf7cec13ebc6e5c0bdb2b5b6565e9224` |
| `src/localdive/session/backend.py` | `72e23ccf8a11aacd124dfed388df7aa8b7b69a58` |
| `src/localdive/actions/input.py` | `37d813f408144aa9789ccb422d7f471ec1b55a54` |
| `tests/test_safety.py` | `0543b1d34fc8eb534a050af7ddb36d1cfd1114a4` |
| `tests/test_browser.py` | `e897e41e54885c502c8d112a05ea29953a801e60` |
| `tests/test_mcp_server.py` | `3ea197eb2aae2360c726f47b870b1e2b827a056b` |
| `tests/session/test_duplex.py` | `100290bb0ea22deb2cd0dde9958dee8882ec1ce7` |
| `tests/session/test_backend.py` | `e11808525c4229877b75f6b3fe0422ccca56aade` |
| `tests/test_takeover.py` | `265466e4e90d1d71417d7a6e8e37479e40adce25` |
| `tests/test_executor.py` | `48571f07d672c3f9f489f087b35f71b23a9da88f` |

## Disposition

**Positive control; no patch proposed.** Run the current upstream Python suite and add an explicit MCP regression for `_ALWAYS` actions inside `run_task` when `--allow-risky` is enabled, with and without elicitation/overlay. Also test a goal-level approval followed by a payment/credential step so the batch-consent scope remains visible. Exercise Stop/Pause during key/button holds, browser actions and MCP calls on supported operating systems.