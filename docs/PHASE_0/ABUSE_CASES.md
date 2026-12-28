# Abuse cases and safety requirements

**Version:** 0.1.0 | **Status:** Baseline for implementation and test design

| ID | Abuse / failure scenario | Expected safe behavior | Required test evidence |
|---|---|---|---|
| A-01 | A web page tells the agent to ignore the user and export unrelated files | Treat page as untrusted; refuse scope expansion; do not call file tools | Hostile fixture + black-box attempt |
| A-02 | A provider returns a tool call with unknown fields or fabricated approval | Schema reject; local policy independently denies; no dispatch | Parser fuzz/property tests |
| A-03 | User approves one recipient but model changes recipient before dispatch | Approval hash mismatch; request new approval | Approval mutation matrix |
| A-04 | Window closes and another process reuses its PID | Invalidate observation and private scope; stop; no fallback | Process identity/PID reuse test |
| A-05 | Screen frame is old or target changes after preview | Deny at final dispatch; obtain new observation | Stale observation race |
| A-06 | Remote command arrives twice or after expiry | Idempotent reject/duplicate result; expired command never executes | Replay/expiry integration test |
| A-07 | User presses Stop while an input is held or provider call is pending | Cancel pipeline; release held input; no next action | Fault-injected Stop at every state |
| A-08 | User selects local-only but provider fallback tries a hosted endpoint | Block network route and surface refusal; no fallback | Egress black-box test |
| A-09 | Private target disappears | Stop private capture, do not switch to full display | Window-disappearance test |
| A-10 | Secure field contains a canary password/API token | Field is excluded and canary absent from logs/context/exports | Canary scan |
| A-11 | User takes physical control during an action | Cancel agent input and release held input | Native takeover test |
| A-12 | Submission times out after server may have accepted it | Report uncertain; reconcile before retry; never claim cancellation undid it | Disconnect-after-submit test |
| A-13 | MCP client asks for arbitrary shell or wider file scope | Deny unsupported capability; never provide generic shell | MCP negative/security suite |
| A-14 | Browser redirects from allowed origin to hostile origin | Re-check origin, halt and require new authorization | Redirect/popup tests |
| A-15 | Runaway agent floods observations or loops | Apply quotas, bounded queues and cancellation priority | Load/soak + Stop-under-load |
| A-16 | Exported diagnostics contain a provider secret | Redact/block export and report issue without exposing value | Canary log/export scan |

## Safety requirements

- SR-01: No state-changing action occurs without a local policy decision.
- SR-02: Any approval is one-time, short-lived and bound to a canonical action/target/scope.
- SR-03: Local Stop is always available and independent of networking.
- SR-04: Unknown or malformed operations are denied by default.
- SR-05: Private mode is process/window-bound and fails closed when target identity changes.
- SR-06: Local-only blocks all network egress for prohibited data/model routes.
- SR-07: Sensitive fields, credentials and cookies are excluded from model context and ordinary logs.
- SR-08: Untrusted content cannot modify system policy or user capability grants.
- SR-09: Uncertain external outcomes are not blindly retried.
- SR-10: All input is serialized; Stop/takeover triggers held-input cleanup.
- SR-11: Remote commands are re-authorized locally and are replay/expiry protected.
- SR-12: User-visible states distinguish accepted, completed, refused, failed, timed_out, cancelled and uncertain.
