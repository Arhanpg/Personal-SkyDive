# Ecosystem integration alignment — 30 December 2026

**Preserved boundary:** Personal-SkyDive remains the owner of supervised desktop/browser interaction, native OS permissions and visible user control. This addendum does not replace its approved phase roadmap or change its desktop-authority model.

## Invocation hierarchy

Use automation surfaces in this order:
1. Stable product API, CLI or deterministic application interface.
2. Approved MCP/REST adapter with typed inputs, authorization and idempotency.
3. Playwright for browser automation where allowed, with isolated contexts and accessibility-first locators.
4. SkyDive desktop control for legacy or desktop-only applications when no reliable headless path exists.

Do not use GUI clicks for deterministic rendering, media conversion, repository operations or other tasks with stable programmatic interfaces.

## Safety architecture

- Every action has an explicit target, action class, scope and risk tier.
- Browser pages, downloaded files, OCR, screenshots and model interpretations are untrusted.
- A quarantined observer may summarize untrusted page state; a privileged policy component independently validates the proposed action.
- Sensitive actions require an explicit approval receipt bound to the exact target/action and a short expiry.
- Deny on timeout, ambiguous target, missing permission, stale page state, unexpected navigation or policy uncertainty.
- Provide emergency stop, visible recording, audit logs and a clear user takeover state.
- Never read/export browser cookies, session stores, password vaults or hidden private endpoints.
- Never silently send messages, publish content, spend money, purchase, delete or alter user accounts.

## Browser execution loop

Observe → normalize DOM/accessibility and screenshot evidence → propose one typed action → validate policy/scope → request approval where required → execute once → verify postcondition → append immutable event. On mismatch, stop and ask for human takeover rather than chaining speculative clicks.

## Security and isolation

Browser contexts must be isolated by task and profile. Do not share cookies across tenants or agents. Third-party pages must be constrained by domain policy and navigation controls. Untrusted scripts or downloaded code must not execute in the desktop authority process. A cloud/browser sandbox may be used for untrusted sites, but the local desktop remains the sole source of native input authority.

## Integration contract with Boss-Agent

Accept task requests containing user principal, project, explicit task scope, allowed domains/apps, timeouts, action budget and approval requirements. Return typed observations, action receipts, screenshots/artifact references, stop reasons and audit IDs. Boss may orchestrate SkyDive but cannot bypass its local policy gate.

## Evaluation plan

Measure task success, action count, task duration, selector/grounding errors, false-positive action proposals, approvals correctly bound to actions, policy bypass attempts, emergency-stop latency, recovery after browser crashes and cross-task isolation. Test prompt injection embedded in page text, images, alt text, PDFs and downloaded documents.

## Compatibility and licensing

Pin Playwright/Stagehand or alternative versions only after checking the current project compatibility and full transitive licenses. Treat research-reported speed/token reductions as claims to reproduce in our browser-task corpus, not as guaranteed gains.

## Current status

This document does not mark Stagehand, Playwright CLI, CaMeL or any new browser runtime as implemented. Existing Personal-SkyDive phases remain authoritative.


## Independent phase execution

The repository-specific implementation sequence, upstream/downstream dependencies, standalone release gate and Boss handoff criteria are maintained in [Independent Execution Plan](INDEPENDENT_EXECUTION_PLAN_2026-12-31.md). This plan supplements the existing architecture alignment and does not mark any phase complete.
