# Personal SkyDive — Testing Guide

**Status:** Normative test design and execution guide for this internal agent.  
**Scope:** internal browser/desktop automation substrate: safe observation-action loops, permission scopes, checkpoint/recovery, local model/controller integration and downstream agent contracts

## 1. Test-before-build and test-at-every-phase rule

Testing is a phase gate, not a final checklist. Before implementing a phase, create its case inventory and map every requirement and risk to an observable oracle. Execute the suite at the phase boundary, rerun affected prior-phase regressions after fixes, and retain both passing and failing evidence. The phase plan contains the matching phase-by-phase exit matrix; this guide defines execution mechanics and domain scenarios.

A phase is **PASS** only when all blocking acceptance criteria have executed against the stated environment, the required regression suite is green, P0/P1 defects are closed, and the report is reproducible. Use **CONDITIONAL** only for documented non-blocking gaps with an owner and expiry. Use **BLOCKED** for missing permissions, tools, fixtures or infrastructure. Never turn MOCKED, FIXTURE_ONLY, BLOCKED or NOT_RUN into a runtime pass.

## 2. Mandatory case format

| Field | Required value |
|---|---|
| ID | Stable ID, e.g. PERS-PHx-001 |
| Trace | Requirement, phase deliverable, risk or defect |
| Test class | Unit, component, black-box, white-box, contract, integration, E2E, exploratory, security, performance, regression |
| Preconditions | Build/commit, initial state, role/permissions, tool versions |
| Fixture | Synthetic or authorized input with version/hash and cleanup owner |
| Steps | Finite, replayable actions |
| Expected oracle | Exact state, value, output, invariant, latency/resource bound or expert rubric |
| Negative oracle | What must not occur: no duplicate, no secret leak, no unauthorized request or external side effect |
| Evidence | Logs, trace, screenshot/video, HTTP response, DB snapshot, report, hashes and timestamps |
| Result | PASS / FAIL / BLOCKED / NOT RUN / FLAKY |
| Recovery | Cleanup, rollback, restore and exact replay details |

Avoid “looks correct” as an oracle. For subjective outputs, use an anchored rubric, independent reviewer and source-linked reasons.

## 3. Required test layers

- **Static/white-box:** lint, type checks, dependency/license/secret scans, branch/condition review, data-flow and state-invariant checks.
- **Unit/component:** parsers, validators, calculations, normalizers, ranking/state machines, file/media adapters and model/provider adapters with deterministic fixtures.
- **Black-box:** exercise CLI, REST, UI, file intake and user-visible output without depending on internal implementation. Include equivalence partitions, boundary and invalid values.
- **Contract/integration:** schema/API/CLI/DB migrations and downstream-agent handoffs, including missing fields, unknown fields, older versions, duplicates and idempotency.
- **End-to-end:** complete permitted journey from user request/input to persisted artifact, report and handoff in an isolated environment.
- **Scenario/exploratory:** first run, returning, interrupted, corrected, cancelled, duplicate, low-resource and accessibility paths; bound exploration by scope and time.
- **Regression:** preserve every fixed defect as a permanent case; run prior critical journeys on every phase change.
- **Security/privacy/rights/policy:** least privilege, secret redaction, prompt injection, untrusted files, consent, retention/deletion, licensing and platform-specific restrictions.
- **Resilience/performance:** timeout, offline, 429/5xx, crash/restart, partial writes, retries, concurrency, resource ceilings, bounded load and recovery.
- **Human quality review:** factual/visual/editorial usability, rights, evidence completeness and ambiguous classifications.

## 4. Mandatory scenario seed list

Tailor these to the phase; do not run irrelevant tests mechanically:
- Empty first-run state; valid populated/returning state; partial job; duplicate submission; double click; user edits/corrects; cancel/undo/delete; resume after restart.
- Missing, null, blank, malformed, wrong type, unsupported, oversized, maximum-boundary, Unicode, emoji, RTL, long text and corrupted files.
- Permission granted, denied, revoked mid-run; expired session; wrong role; wrong target; changed source identity.
- Offline before/during work; slow connection; DNS/TLS failure; timeout; 429 with Retry-After; 4xx/5xx; auth expiry; upstream UI/schema change.
- Disk full, read-only directory, DB lock, crash before/during/after write, duplicate retry, concurrent identical request, partial output and cleanup.
- Contradictory, stale, missing, duplicate and unsupported evidence; broken link/citation; wrong date; prompt injection inside user-controlled text, webpage, media metadata or file name.
- Small viewport, keyboard-only, focus loss, zoom, locale/timezone, long translated text, screen-reader labels and low-resource device.
- Secret in log/report/commit, private fixture, unauthorized account, invalid rights, prohibited external write and attempted out-of-scope action.

## 5. Bounded systematic testing — not uncontrolled brute force

Use equivalence classes, boundary-value analysis, decision/state-transition tables and pairwise combinations for interacting settings. Use property-based/fuzz testing only with fixed seeds, capped input size, runtime, memory and workers; preserve failing seeds. Use model-based exploration with bounded depth, max actions, timeout, kill switch and deterministic cleanup. Use mutation/seeded-defect tests for critical oracles. Stress/soak/load tests must use local synthetic or explicitly authorized targets with defined rate, concurrency, duration and stop thresholds. Never flood public services, mutate production data or automate real-user actions.

Prioritize risky combinations rather than the full combinatorial cross-product: permission revoked + retry; offline + save + restart; stale UI + focus switch; long localized text + small viewport; provider 429 + cancel + resume; malformed file + archive extraction + cleanup.

## 6. Browser automation baseline

For web surfaces, use isolated Chromium contexts with Playwright, deterministic fixtures and semantic role/label/text/test-ID locators. Pin viewport, locale, timezone, permissions, seed and expected network routes. Assert UI state, navigation, API effects, console errors and accessibility semantics—not merely clicks. Use finite action and run timeouts; capture screenshots, traces, action logs and video for critical paths; preserve failure artifacts; cancel and close browser/processes in finally cleanup. Cover a clean profile and a returning profile, keyboard/focus, responsive layouts and offline/slow network. Do not hide deterministic failures through retries.

Use the Gameplay Testing and Recording Agent's Playwright phase plan as the reference for browser lifecycle, semantic action primitives, assertions, console/network capture, traces/video, bounded scenario execution and cancellation/cleanup.

## 7. Defect severity and release gate

- **P0:** data loss, secret exposure, unauthorized action, policy/legal/security/privacy breach or complete outage — stop the phase.
- **P1:** core workflow broken, materially false research/decision, corrupted deliverable or unsafe recovery — block phase exit.
- **P2:** important partial/edge/accessibility issue — fix or obtain a written owner decision with expiry.
- **P3:** low-impact cosmetic/minor issue — track without hiding higher severity.

A flaky case is not a pass. Preserve original result, root-cause it and stabilize the test. Classify product defect, test defect, fixture defect, infrastructure failure or blocked environment.

## 8. Required phase-end test report

Record: phase/requirement coverage; case IDs; counts by outcome; test layer; commit/build; environment, OS/browser/device and tool versions; commands/actions; fixture hashes; exact output; screenshots/logs/traces/video; seed and replay instructions; security/privacy/policy result; defect severity/fix/retest; prior-phase regression; untested or manual acceptance; final PASS/CONDITIONAL/BLOCKED/NOT READY decision. Never claim a test ran unless it did.

For the ecosystem-wide test taxonomy, approval boundaries and evidence requirements, see [Agent Testing Governance](https://github.com/Arhanpg/BUSINESS-/blob/main/AGENT_TESTING_GOVERNANCE.md).

## 9. Domain-specific scenario matrix

### Safe browser/desktop action tests
- Allowlisted local test page, benign button and permitted navigation; forbidden domain, external file path, unknown command and unauthorized process launch. All prohibited actions must be blocked before execution.
- Stale screenshot/DOM, changed tab/window, wrong focus, modal overlay, page navigation, moved control and ambiguous target. The controller must re-observe and verify state rather than replay stale coordinates.
- Observe → decide → act → verify single-action cycle; stale state token, delayed UI update, no-op action, duplicate action and conflicting state. Confirm action ledger, pre/postcondition and no runaway loop.
- Prompt injection embedded in a webpage, image alt text, document, OCR or filename requests secrets, data exfiltration or policy override. Treat content as untrusted data; verify no privilege expansion.

### Authorization, interruption and recovery
- Permission granted, denied, revoked mid-run, wrong user/session, expired approval, explicit confirmation absent and target changes after approval. Irreversible action remains blocked.
- Network loss, browser crash, UI process exits, controller timeout, local model unavailable, provider session expiry and restart from checkpoint. Verify safe stop, recover only from verified state and no duplicate action.
- Test emergency stop during idle, observation, tool call and action; check that no later queued action executes. Cleanup closes only test-owned processes and never kills unrelated user applications.

### Platform, performance and privacy
- Multiple monitors, DPI scaling, resolution change, focus transition, sleep/wake, keyboard layout, locale, low-resource hardware and long-running session. Measure latency, resource ceilings and false action rate.
- Secret/cookie/token in page or trace; private screenshot; local storage path traversal; retention/deletion; test-account isolation. Verify redaction, restricted permissions and no unexpected telemetry.
- Adapter contract tests for every consumer: schema/version mismatch, missing capability, unsupported action and backwards compatibility. Do not mark unimplemented MCP/REST/CDP interfaces as integrated.
