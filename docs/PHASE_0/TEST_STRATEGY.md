# Personal-SkyDive — test strategy and evidence plan

**Document ID:** PSK-TEST-001  
**Version:** 0.1.0 — Phase 0 baseline  
**Status:** Proposed quality strategy; test suites will be added with each implementation phase.

## 1. Objectives

The test programme must prove functional correctness, safety invariants, privacy/data routing, reliability under failure, UI accessibility, platform compatibility and regression resistance. It must distinguish source inspection, mocked tests, simulated UI, integration tests and actual application/OS end-to-end evidence.

The target is not a large test count by itself. Tests must be independent, deterministic where possible, adversarial, traceable to requirements/threats and capable of detecting realistic regressions.

## 2. Test taxonomy

| Layer | Purpose | Typical framework/technique | When |
|---|---|---|---|
| Static analysis / lint | Types, formatting, unsafe patterns, secret/license checks | Rust clippy, TypeScript ESLint/tsc, Java static analysis, Semgrep, secret scanners | Every PR |
| Unit / white-box | Branches, state transitions, policy predicates, error paths | Rust tests, Vitest/Jest, JUnit, Python unittest/pytest | Every PR |
| Property-based | Invariants across generated inputs and mutations | proptest, fast-check, jqwik/Hypothesis | Every safety/contract change |
| Fuzzing | Malformed schemas, parser boundaries, IPC, MCP and protocol inputs | cargo-fuzz/libFuzzer, Jazzer, fuzz harnesses | Scheduled + security PRs |
| Contract / compatibility | Versioned schemas, API clients, event compatibility and error semantics | JSON Schema, OpenAPI validation, Pact-like consumer tests | Every contract change |
| Component / integration | Real component boundaries with controlled dependencies | Tauri command tests, Spring Boot Test, test containers, local mock providers | Every PR touching components |
| Black-box functional | Observe externally visible behavior without inspecting internals | Playwright, native test app, CLI black-box tests | Every milestone |
| White-box structural | Branch/path coverage, invariants and internal lifecycle behavior | Instrumentation, coverage reports, state-machine tests | Every milestone |
| End-to-end application | Launch packaged app; perform real user journeys on real OS APIs | Playwright + native harness / Windows UI Automation | Nightly + release candidate |
| Security / abuse | Prompt injection, scope escape, replay, privilege bypass, secret leakage | Adversarial corpus, fault injection, egress proxies, fuzzing | Every security PR + release |
| Privacy / data-flow | Verify routing, retention, redaction, deletion and network egress | Canary data, filesystem inspection, proxy capture | Every privacy-related release |
| Performance / soak | Startup, responsiveness, queue bounds, memory/CPU/GPU, Stop latency | Bench harnesses and long-running sessions | Nightly + release |
| Accessibility / UX | Keyboard, screen reader, high contrast, zoom, reduced motion | Automated axe-like checks + manual assistive tech | Each UI milestone |
| Cross-platform native | Verify OS-specific capture, permissions, input, lifecycle and packaging | Windows/macOS/Linux runners and manual hardware matrix | Each OS adapter + release |
| Regression | Reproduce every accepted defect and retain a test | Focused fixture/test plus full impacted suites | Before fix merge, on all PRs |

## 3. Mandatory test scenarios

### Safety and authorization
- Deny unknown operation, malformed argument, unsupported tool and missing capability.
- Tamper with model risk labels, approval state and claimed completion.
- Change each approval-bound field independently: action, target, recipient, destination, amount/value, data class, scope, timestamp and expiry.
- Replay approval, duplicate request and stale nonce.
- Change focus/window/process identity between observation, preview and dispatch.
- Race Stop/Pause/takeover against queued, in-flight and held-input operations.
- Verify all held keys/buttons are released on success, exception, timeout, panic, process crash and shutdown.
- Inject provider/network loss at every execution state.
- Prove a remote request passes the local policy boundary.

### Observation and privacy
- Private target closes, moves, loses foreground or has PID reused.
- Password/secure field canary never appears in model context, logs, exports or network captures.
- Local-only blocks provider fallbacks, telemetry, crash upload and remote media routes.
- User selects one window while notifications/other windows contain decoy secrets.
- Expire observation and verify old coordinates/control IDs cannot execute.
- Bound queue/memory under high-frequency screen changes.
- Verify retention/deletion covers raw frames, thumbnails, OCR, audio and temporary files.

### Browser and untrusted content
- Prompt injection in page text, hidden DOM, iframe, PDF, email and alt text.
- Redirect, popup, changed origin, IDN/lookalike host and cross-origin iframe.
- Isolated browser profile does not expose personal cookies/password storage.
- Duplicate form submission, timeout-after-submit and uncertain reconciliation.
- External submit/upload/publish/payment always displays exact destination and requires approval.

### Reliability and recovery
- Crash at each persisted state; restart and reconcile before continuation.
- Corrupt/truncate local database and interrupt migration.
- Disk full, permission revoked, capture API failure and accessibility API timeout.
- Provider 429/5xx/timeouts, malformed stream, disconnect and late completion.
- Cancel after queued request and during worker shutdown.
- Load/soak with Stop under saturation.

## 4. Test data and environments

- Use disposable Windows user profiles, synthetic applications and fixture websites.
- Use synthetic accounts and dummy payment/message flows; never test against real financial or public posting targets.
- Include canary credentials and decoy PII only in isolated fixtures.
- Keep provider tests on deterministic mock servers by default; live provider tests are opt-in, budget-capped and never required for core CI.
- Use pinned browser/runtime/toolchain versions.
- Record exact OS build, architecture, display scaling, permission state, GPU/driver and app version for native results.
- Capture redacted logs, trace IDs, video/screenshots and structured result JSON as CI artifacts.
- Do not commit raw personal screenshots, audio, transcripts, cookies or tokens.

## 5. Coverage and quality gates

- Every P0 SRS requirement must have at least one automated test; where real hardware/OS behavior cannot be automated, CI must link a named manual/native release case.
- Every P0 threat must map to one or more tests and have no accepted unmitigated critical path.
- Policy, approval and stop code requires branch coverage reporting and mutation testing for high-risk predicates.
- New safety code must include negative tests and race/fault cases, not only happy paths.
- Critical E2E flows must run on every release candidate with no skipped mandatory native checks.
- Flaky tests are quarantined with an owner and expiry; quarantined safety tests block release if no equivalent evidence exists.
- Tests must report passed, failed, skipped, blocked and not-run distinctly.
- A passing mocked suite does not establish real desktop behavior.

## 6. Phase-specific verification gates

| Phase | Required test emphasis |
|---:|---|
| 0 | Documentation integrity, traceability, threat/data-flow review and provenance checklist |
| 1 | Clean checkout builds, schema validation/round trips, contract compatibility, secret/license/dependency scans |
| 2 | Component, keyboard-only, screen-reader, responsive and visual regression tests |
| 3 | App launch/close/restart, permission broker, IPC allow/deny, local-network-offline smoke, storage migration |
| 4 | Real Windows capture, UIA fixtures, private scope, process identity/PID reuse, freshness, memory bounds |
| 5 | Policy unit/property/fuzz tests, approval mutation/replay/race tests, prompt-injection corpus, independent review |
| 6 | Native Windows sandbox E2E, Stop latency, held-input release, takeover, focus race, process-tree cleanup |
| 7 | Mock-provider contract/fault tests, plan-loop bounds, verified-vs-uncertain behavior, synthetic UI replay |
| 8 | Playwright fixture sites, browser-profile isolation, origin/redirect/popup, duplicate submit and injection |
| 9 | Mic permission, VAD/noise/language fixtures, barge-in, Stop/mute, local egress proof |
| 10 | Multi-monitor/DPI/focus/z-order, keyboard access, screen reader and Guide read-only proof |
| 11 | Workflow migration/recovery, stale checkpoint, MCP malformed client/cancel, CLI/SDK version contracts |
| 12 | Network-egress, hardware resource/thermal benchmark, OOM recovery and local model routing |
| 13 | Auth/pair/revoke/isolation, WebSocket replay/reorder/reconnect, offline delivery truth |
| 14 | Web black-box journeys, session access controls, remote policy rejection and visual/accessibility |
| 15 | iOS PWA install/push/approval/expiry/offline tests on real supported iOS versions |
| 16 | Native macOS/Linux permission/capture/input and packaging test matrices |
| 17 | Full security, regression, accessibility, recovery, upgrade, signed package and release evidence suite |

## 7. Evidence record format

Each execution record must include:
- Test ID and SRS/threat/capability IDs.
- Commit SHA and build/artifact identifier.
- Test type (unit, white-box, black-box, integration, native E2E, security, etc.).
- Exact command, environment, OS build and architecture.
- Fixture account/application/site and preconditions.
- Expected and observed result.
- Status: PASS / FAIL / SKIP / BLOCKED / NOT RUN.
- Logs, screenshots/video, trace or artifact URI (redacted).
- Defect ID and owner for failures.
- Limitations and whether the test used mocks or real OS APIs.

## 8. Release-blocking failures

A release is blocked by any P0 safety/privacy requirement failure, unauthorized input, Stop failure, private-scope widening, unapproved consequential action, secret leakage, false completion, unreviewed license/provenance issue in shipped code, missing mandatory native evidence or unresolved critical/high security defect without explicit accepted mitigation.

## 9. Continuous improvement

Every production/user-found defect becomes a regression test before or with its fix. Maintain a central defect-to-test index. At each phase transition, update SRS, architecture, threat model, test scenarios, capability status and traceability together.
