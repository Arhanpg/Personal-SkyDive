# Personal-SkyDive — Software Requirements Specification (SRS)

**Document ID:** PSK-SRS-001  
**Version:** 0.1.0 — Phase 0 baseline  
**Status:** Proposed for product-owner and architecture review  
**Product:** Personal-SkyDive  
**Normative terms:** MUST / MUST NOT are mandatory; SHOULD / SHOULD NOT are strong recommendations; MAY is optional.

## 1. Purpose and scope

This SRS defines the initial functional, safety, privacy, reliability and platform requirements for Personal-SkyDive. It is the requirements baseline for Phases 0–17, not evidence that the product has already been implemented. Requirements are testable and traceable to capabilities, threats and verification cases.

Personal-SkyDive is a Windows-first, supervised, local-first desktop agent. Later surfaces include a web operator console and an installable iOS Home-Screen PWA for paired-desktop supervision. The desktop is the sole authority for local observation, policy authorization and native input.

## 2. Product context and system boundary

### 2.1 System components
- Desktop UI: onboarding, task entry, target selection, plan/approval preview, status, history, privacy and diagnostics.
- Desktop runtime: local session orchestration, state machine, cancellation, event journal and lifecycle.
- Native adapters: OS permission checks, screen/window capture, accessibility, input and process supervision.
- Policy/approval engine: deterministic capability evaluation, risk classification, exact-action approval and final dispatch validation.
- Agent/provider adapters: typed planning, text/vision/voice provider APIs and bounded tool proposals.
- Browser worker: isolated browser profile, origin-scoped semantic browser interaction and verification.
- Integration boundary: MCP, CLI and typed SDK; all requests pass through the same policy engine.
- Cloud control plane (later): identity, pairing, sync metadata, notifications and command delivery.
- Web/iOS PWA (later): remote supervision and scoped requests; not a native OS-control authority.

### 2.2 Out of scope
Unrestricted shell execution, silent recording, automatic credential extraction, unattended financial/publishing/security actions, public plugin marketplace, arbitrary iOS system-wide automation, and production use of imported research snapshots without provenance approval are out of scope.

## 3. User classes and operating assumptions

| Class | Needs | Privilege |
|---|---|---|
| Local owner/operator | Configure, observe, guide, approve, stop and inspect tasks | Owns local grants and approvals |
| Remote paired operator (later) | Inspect redacted state and request scoped work | No direct native privilege |
| Maintainer/developer | Diagnostics, test fixtures, build and release | No user capability by virtue of development role |
| Agent/model | Interpret intent and propose typed actions | No authority; untrusted output |

Assumptions: user controls the local device and OS account; OS may deny capture/accessibility permissions; provider/cloud/network can fail or be malicious; imported source snapshots are untrusted until reviewed; network requests may be delayed, repeated or reordered.

## 4. Functional requirements

### FR-OBS — Observation and grounding
- **FR-OBS-001 (P0):** The desktop MUST require an explicit user-selected display, window, application or region before capture.
- **FR-OBS-002 (P0):** Each observation MUST record a unique ID, timestamp, source, target/process identity, scope and freshness token.
- **FR-OBS-003 (P0):** A stale observation or changed target identity MUST invalidate dependent control references before dispatch.
- **FR-OBS-004 (P0):** Private capture MUST bind to a stable process/window identity and MUST stop rather than broaden capture when the target disappears or identity changes.
- **FR-OBS-005 (P0):** Secure/password fields and credential values MUST be excluded from extracted text, model context, ordinary logs and exports.
- **FR-OBS-006 (P1):** Accessibility trees and OCR/vision results SHOULD expose normalized control role, label, bounds, state and confidence/provenance.
- **FR-OBS-007 (P1):** Capture queues MUST be bounded and stale frames dropped rather than accumulated.

### FR-SAF — Authorization and safety
- **FR-SAF-001 (P0):** Every state-changing operation MUST receive a deterministic local policy decision immediately before native dispatch.
- **FR-SAF-002 (P0):** Unknown, malformed, unsupported or out-of-scope operations MUST be denied by default.
- **FR-SAF-003 (P0):** Model-provided risk labels, permissions, approvals and claimed outcomes MUST NOT influence the authoritative policy decision.
- **FR-SAF-004 (P0):** Consequential operations MUST require a fresh user approval bound to the canonical action, target, scope, recipient/destination/value and expiry.
- **FR-SAF-005 (P0):** Any mutation to an approval-bound field MUST invalidate the approval.
- **FR-SAF-006 (P0):** Approval MUST be one-time, short-lived and non-replayable.
- **FR-SAF-007 (P0):** Desktop UI, browser, MCP, CLI, SDK and remote command paths MUST converge on the same local authorization service.
- **FR-SAF-008 (P0):** Follow-up requests MUST NOT silently widen an existing task's scope or inherit stale approval.
- **FR-SAF-009 (P1):** Policy decisions SHOULD emit a redacted reason code and evidence reference for audit and support.

### FR-CTL — Control and execution
- **FR-CTL-001 (P0):** The runtime MUST provide a local Stop action that does not depend on network or model availability.
- **FR-CTL-002 (P0):** Stop, Pause, physical takeover, timeout and shutdown MUST cancel eligible work and release all agent-held keys/buttons.
- **FR-CTL-003 (P0):** At most one agent worker may own native input for a desktop session at a time.
- **FR-CTL-004 (P0):** Input MUST be bounded by action deadlines and revalidated target/freshness checks.
- **FR-CTL-005 (P0):** The runtime MUST distinguish accepted, completed, refused, failed, timed_out, cancelled and uncertain outcomes.
- **FR-CTL-006 (P0):** The runtime MUST verify state-changing actions against a fresh observation; model narration alone MUST NOT establish success.
- **FR-CTL-007 (P0):** An uncertain external effect MUST be reconciled before retry and MUST NOT be blindly replayed.
- **FR-CTL-008 (P1):** Task plans SHOULD have configurable step, time, token, retry and resource budgets.

### FR-DAT — Privacy and data handling
- **FR-DAT-001 (P0):** The application MUST classify captured media, transcripts, tool arguments, credentials and operational metadata before routing or persistence.
- **FR-DAT-002 (P0):** Hosted routing MUST disclose the destination and relevant data classes before sensitive task data leaves the device.
- **FR-DAT-003 (P0):** Local-only mode MUST enforce network/data-routing restrictions centrally and MUST NOT rely on a UI label or provider preference.
- **FR-DAT-004 (P0):** Credentials, cookies, secure-field values and API keys MUST NOT enter ordinary logs, crash reports, model context or default cloud sync.
- **FR-DAT-005 (P1):** Raw screenshots/audio SHOULD be memory-scoped and discarded at task end by default; persistence requires explicit user choice.
- **FR-DAT-006 (P1):** Diagnostic export MUST be user-initiated, previewed and redacted before sharing.
- **FR-DAT-007 (P1):** User deletion SHOULD remove in-scope temporary media, cache derivatives and stored task data.

### FR-BRW — Browser interaction
- **FR-BRW-001 (P1):** Browser automation MUST use a dedicated isolated profile by default.
- **FR-BRW-002 (P0):** Browser origin/domain scope MUST be checked on navigation, redirect, popup and immediately before action.
- **FR-BRW-003 (P0):** Page content MUST be treated as untrusted data and MUST NOT alter system policy or capability grants.
- **FR-BRW-004 (P0):** Send, publish, upload, purchase, delete and account/security changes MUST use exact-action approval.
- **FR-BRW-005 (P1):** Browser action outcomes SHOULD be verified using DOM/accessibility state and explicit destination checks.

### FR-INT — Integration and remote supervision
- **FR-INT-001 (P0):** MCP/CLI/SDK requests MUST use versioned typed schemas, strict parsing and local capability checks.
- **FR-INT-002 (P0):** No integration MUST expose a generic unrestricted shell or bypass the policy engine.
- **FR-INT-003 (P1):** Remote commands MUST carry authenticated device/session scope, nonce, expiry and idempotency identity.
- **FR-INT-004 (P0):** Desktop MUST reauthorize each remote request locally before action.
- **FR-INT-005 (P0):** An offline/undelivered remote request MUST NOT be reported as executed or successfully stopped.
- **FR-INT-006 (P1):** Remote clients SHOULD receive redacted status and explicit delivery/execution receipts.

### FR-UX — User experience and accessibility
- **FR-UX-001 (P0):** The desktop MUST clearly display current mode, capture scope, listening/acting state and Stop/Pause availability.
- **FR-UX-002 (P0):** Approval previews MUST display exact action, target, consequence, recipient/destination/value, data routing and expiry.
- **FR-UX-003 (P1):** Core interactions SHOULD support keyboard navigation, screen readers, high contrast, zoom and reduced motion.
- **FR-UX-004 (P1):** The product SHOULD offer distinct Observe, Guide, Assist, Act, Background and Private mode semantics.
- **FR-UX-005 (P1):** UI status MUST distinguish offline, denied, expired, failed and uncertain states; color alone MUST NOT convey safety state.

## 5. Non-functional requirements

### NFR-SEC — Security
- **NFR-SEC-001 (P0):** Privileged IPC MUST be typed, narrow and allow-listed; generic eval/shell or unrestricted filesystem bridges are prohibited.
- **NFR-SEC-002 (P0):** Secrets MUST use OS-protected credential storage; they MUST be redacted at data-source boundaries.
- **NFR-SEC-003 (P0):** Dependencies MUST be pinned/locked for reproducible builds and scanned for known vulnerabilities and licenses.
- **NFR-SEC-004 (P0):** Build/release workflows MUST use least privilege and provenance/signature checks before production distribution.
- **NFR-SEC-005 (P1):** Security-sensitive changes MUST receive independent review and abuse-case regression coverage.

### NFR-REL — Reliability and recovery
- **NFR-REL-001 (P0):** Stop/cancellation MUST have priority over queued agent work and remain available during provider/network failure.
- **NFR-REL-002 (P0):** Failed, partial or uncertain actions MUST never be represented as verified completion.
- **NFR-REL-003 (P1):** Local persistence MUST use transactional migrations, integrity checks and documented backup/restore.
- **NFR-REL-004 (P1):** Queues, buffers, retries, task duration and model usage MUST be bounded.
- **NFR-REL-005 (P1):** Startup/recovery from interruption MUST reconcile external state before resuming uncertain workflows.

### NFR-PRIV — Privacy
- **NFR-PRIV-001 (P0):** Capture and microphone access MUST be explicit, visible and interruptible.
- **NFR-PRIV-002 (P0):** Local-only MUST be verifiable with network-egress tests that cover all adapters and fallback routes.
- **NFR-PRIV-003 (P0):** No raw media, credentials or transcripts MUST be sent to cloud by default.
- **NFR-PRIV-004 (P1):** Retention, export and deletion behavior MUST be user-understandable and documented.

### NFR-PORT — Platform compatibility
- **NFR-PORT-001 (P0):** The first release MUST name an exact supported OS/build/architecture matrix; unspecified OS versions MUST be labeled unsupported/untested.
- **NFR-PORT-002 (P0):** Platform-specific capabilities MUST NOT be claimed until that platform's native CI/manual matrix passes.
- **NFR-PORT-003 (P1):** OS adapters SHOULD be isolated behind stable contracts to allow later macOS/Linux implementations.

### NFR-OBS — Observability and audit
- **NFR-OBS-001 (P0):** Each action MUST have a redacted audit record linking proposal, policy decision, approval (if applicable), native result and verification.
- **NFR-OBS-002 (P0):** Logs MUST exclude credentials, secure fields and raw media by default.
- **NFR-OBS-003 (P1):** Diagnostics SHOULD include version, adapter health and reason codes without sensitive payloads.

### NFR-TEST — Quality and testability
- **NFR-TEST-001 (P0):** Every P0 requirement MUST have automated verification or an explicitly documented native/manual test where automation is not feasible.
- **NFR-TEST-002 (P0):** CI MUST separate unit, property, contract, integration, security, E2E and platform-native results.
- **NFR-TEST-003 (P0):** Tests MUST distinguish mocked/simulated evidence from real OS/application behavior.
- **NFR-TEST-004 (P1):** Critical workflows SHOULD have deterministic fixtures, fault injection and regression tests for previously observed defects.
- **NFR-TEST-005 (P1):** Release candidates SHOULD include reproducible build artifacts, SBOM, dependency/license reports and test evidence manifest.

## 6. Priority and phase allocation

P0 means release-blocking safety/privacy/correctness; P1 means required for a useful product milestone; P2 means deferred/enhancement. The Phase 0 capability register assigns capabilities to delivery phases. Detailed acceptance criteria and implementation sequencing are further refined before each phase starts.

| Delivery stage | Required baseline |
|---|---|
| Phase 0 | Approved scope, requirements, threat/data model, provenance and traceability |
| Phases 1–2 | Versioned contracts, reproducible CI, UX/accessibility and approval surfaces |
| Phases 3–4 | Least-privilege desktop shell and read-only observation |
| Phases 5–6 | Deterministic safety, exact approval, native action, Stop/takeover |
| Phase 7 | Agent orchestration, provider fault handling and verified outcomes |
| Phases 8–12 | Browser, voice, overlay, workflow/MCP and local-only model enforcement |
| Phases 13–15 | Authenticated remote supervision with local reauthorization |
| Phases 16–17 | Cross-platform adapters, hardening, accessibility and release controls |

## 7. Requirement verification rules

Each requirement must be linked to:
1. One or more capability IDs.
2. Threats or explicit rationale for non-security requirements.
3. A unique test case or manual evidence ID.
4. A phase and acceptance criterion.
5. An implementation commit and evidence artifact once implemented.

Verification must record test environment, commit SHA, fixture/target, command, expected/observed outcome, pass/fail/skip, artifact and limitations. A test is not passed merely because it is written or CI is configured.

## 8. Open questions

The product owner must resolve OS baseline, hosted-provider default, media retention, initial browser support, user/session model and data-export defaults in [the Phase 0 decision log](DECISION_LOG.md). Requirements change only through a reviewed change record with updated traceability and tests.

## 9. Phase 2 UX implementation supplement

This supplement records the implementation evidence and limitations for the UX system/interaction prototype. It does not relax any normative requirement in Sections 1–7 and does not imply that native execution has been implemented.

### 9.1 Prototype scope

The shared React operator prototype covers Home, New Task, Plan Preview, Live Task, Approval, History, Workflows, Connections, Permissions/Privacy, Diagnostics and the component gallery. Desktop and web/PWA shells consume the same `packages/ui` screen implementation.

The prototype models the thirteen required session states and synthetic observations/events. Approval, follow-up, Stop/Pause/Take over, voice preview and device-offline behavior operate on deterministic demo state only.

### 9.2 Evidence map

- UX-001 through UX-008 are mapped in [Phase 2 requirement traceability](../PHASE_2/REQUIREMENT_TRACEABILITY.csv).
- Session transitions and voice-preview cancellation are verified by `packages/ui/test/session-machine.test.mjs`.
- PWA cache policy is verified by `apps/web/test/pwa-policy.test.mjs`.
- Desktop/mobile browser paths are verified by `tests/e2e/desktop.spec.ts` and `tests/e2e/pwa.spec.ts`.
- The commands, target environments and evidence limitations are listed in [Phase 2 test strategy](../PHASE_2/TEST_STRATEGY.md).

### 9.3 Explicit qualification

The UX browser tests do not satisfy native requirements for OS capture, secure-field exclusion at source, microphone permission, native input release, emergency Stop latency, real pairing, cloud delivery or mobile push notifications. Those remain acceptance criteria in their scheduled implementation phases. A UI demonstration of an approval is not cryptographic authorization; the Phase 5 safety engine remains authoritative.


## 10. Phase 3 native shell implementation supplement

Phase 3 establishes the native desktop process boundary before privileged observation or input is implemented.

### 10.1 Native shell and IPC

The initial Tauri 2 shell exposes one read-only command, `get_runtime_diagnostics`, generated into the main window's ACL. The command reports application version, OS family, CPU architecture and readiness markers for permissions, adapters, the native core network client and local database.

No command exists for shell execution, arbitrary filesystem access, process creation, window enumeration, screen capture, UI Automation, microphone, clipboard, input injection, browser control or outbound network requests. The Tauri global object is disabled. Browser preview does not invoke native IPC.

### 10.2 Permission truth

Permission state is represented as `not_queried` until a platform-specific permission probe actually runs. Adapter state is `not_implemented` until the adapter exists. Local database and native core network status remain `not_initialized`. A diagnostics display must not convert any of these states into an assumed permission grant.

### 10.3 Acceptance boundary

Phase 3's current shell scaffold is not yet a completed native permission broker or onboarding implementation. Windows build, ACL generation, Rust tests, tray lifecycle and real WebView2 manual acceptance must pass before Phase 3 sign-off. Screen capture and UI Automation remain Phase 4; authorization Phase 5; input execution/takeover Phase 6.
