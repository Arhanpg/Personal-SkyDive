# Personal-SkyDive — phased implementation roadmap

**Status:** Proposed engineering plan  
**Date:** 2026-12-28  
**Target:** Windows-first desktop agent, responsive web operator console and installable iOS PWA

## Delivery strategy

Build a reliable local Windows desktop agent first. It should work without a cloud account or Internet access for core Observe/Guide/Assist tasks. Add cloud, web and iOS companion surfaces only after local permission, safety, action and event contracts are stable.

The roadmap puts **screen observation before input**, and **safety authorization before state-changing actions**. Remote dashboards and local model options must not distract from the core requirement: the desktop must validate every target, authorize every action, verify outcomes and stop/take over reliably.

## Release gates

| Gate | Phases | Exit condition |
|---|---:|---|
| Architecture baseline | 0–2 | Requirements, threat model, ADRs, contracts and UX approved; repo scaffold builds. |
| Desktop MVP | 3–7 | Windows app observes, plans, authorizes, acts, verifies and stops/takes over. No cloud dependency. |
| Desktop Alpha | 8–11 | Browser, voice, overlays, workflows and MCP operate through the same safety engine. |
| Desktop Beta | 12 | Local model mode and hardware/resource controls meet measured targets. |
| Connected Beta | 13–15 | Authenticated pairing, web console and iOS PWA work with local reauthorization and honest offline behavior. |
| Cross-platform V1 candidate | 16–17 | macOS/Linux adapters, security, recovery, accessibility, signed packaging and release gates pass. |

## Phase 0 — Product alignment, source baseline and threat model

**Goal:** agree on what Personal-SkyDive is before coding.

**Deliverables**
- Accept the [product blueprint](PERSONAL_SKYDIVE_PRODUCT_BLUEPRINT.md), [capability catalogue](PERSONAL_SKYDIVE_CAPABILITY_CATALOGUE.md), [requirements](PERSONAL_SKYDIVE_PRODUCT_REQUIREMENTS.md) and [target architecture](PERSONAL_SKYDIVE_TARGET_ARCHITECTURE.md) as the working baseline.
- Create a capability register with ID, priority, source inspiration, phase, status, test evidence, owner and platform.
- Model threats: malicious web page/document, hostile MCP client, compromised provider, stale/duplicate remote requests, malicious local process and accidental misconfiguration.
- Classify data: screen frames, audio, transcripts, browser content, credentials, tool arguments, logs and cloud metadata.
- Record licensing/provenance obligations. OpenDive/elreco's attribution discrepancy and Freefall derivative attribution require human/legal review before redistribution.
- Create abuse cases and a safety-mode glossary.

**Acceptance gate**
- Every capability is mapped to a phase and priority.
- No P0 action can bypass deterministic authorization.
- Desktop/cloud/PWA trust boundaries and data flows are reviewed.
- The exact meaning of local-only is documented.

**Tests/evidence:** threat-model review, data-flow review and provenance checklist. No runtime-test claim in this phase.

## Phase 1 — Monorepo, toolchains and shared contracts

**Goal:** establish a reproducible multi-app codebase.

**Deliverables**
- Create the proposed structure: apps/desktop, apps/web, services/control-plane, crates, packages/contracts, packages/ui, browser-extension, infra and tests.
- Pin Rust stable, Node LTS, React/TypeScript/Vite, Java 25 and Spring Boot 4.2 through version files, wrappers and lockfiles.
- Define versioned schemas: SessionRequest, SessionEvent, Observation, ActionProposal, PolicyDecision, ApprovalRequest, ActionResult, CapabilityGrant, WorkflowDefinition and DeviceCommand.
- Generate OpenAPI for cloud APIs and typed TypeScript/Java clients. Generate Rust bindings or test Rust types against the same schemas.
- Set up format, lint, type-check and test workflows, dependency update automation, SBOM generation and secret scanning.
- Standardize error codes and statuses: accepted, completed, refused, failed, timed_out, cancelled and uncertain.

**Acceptance gate**
- Clean checkout builds in CI; shared code tests on Windows and Linux.
- Contract generation is deterministic; schema-breaking changes fail CI.
- No API keys or private data enter Git; upstream license notices remain intact.

**Tests/evidence:** schema round-trip and compatibility tests, reproducible build and dependency/license/secret scans.

## Phase 2 — UX system and interaction prototype

**Implementation branch:** `phase2/ux-system-interaction-prototype`  
**Current deliverable:** shared React operator UI and runnable desktop/web browser shells, with synthetic deterministic fixtures. Final exit depends on generated lockfile commit and green Windows/Linux CI.



**Goal:** specify the operator experience before privileged commands exist.

**Deliverables**
- Design tokens for typography, spacing, surfaces, focus, elevation, semantic states and motion.
- Responsive components with keyboard and screen-reader semantics.
- Screen designs for Home, New Task, Plan Preview, Live Task, Approval, History, Workflows, Connections, Permissions/Privacy and Diagnostics.
- Floating command bar/global shortcut interaction design.
- Session states: Idle, Listening, Planning, Observing, Awaiting Approval, Executing, Verifying, Paused, Stopped, Completed, Failed, Offline and Uncertain.
- Responsive layouts for desktop, tablet/mobile web and iOS PWA.
- Redacted mock events and observations for UI development.
- Dark/light themes, high contrast, zoom and reduced motion.

**Acceptance gate**
- Every state-changing surface shows current mode, target scope and Stop/Pause.
- Approval preview names the exact action, target, consequence, data routing and expiry.
- Offline, denied and expired-approval states are designed.
- No safety state is conveyed by colour alone.

**Tests/evidence:** visual/component catalogue, keyboard-only navigation, accessibility checks and responsive screenshot tests.

## Phase 3 — Desktop shell, onboarding, permission broker and diagnostics

**Implementation status:** The initial Tauri 2 desktop shell and onboarding/readiness surface are implemented on `phase3/native-desktop-shell` and tracked in [PR #15](https://github.com/Arhanpg/Personal-SkyDive/pull/15). The shell provides Rust-owned startup/tray lifecycle and one read-only diagnostics IPC command. The Device setup screen explains readiness and lets the user select a session-only safe-start mode; it does not request permissions or perform OS permission probes. The earlier PR-head CI exposed a Rust formatting issue and a TypeScript navigation-icon type mismatch. Both fixes are committed on the branch; the reconciled branch must pass fresh CI before this phase is treated as merged. Actual permission-broker probes, screen/UIA capture, input injection, microphone access, SQLite persistence, and manual Windows tray/WebView2 acceptance remain outstanding. The Obscura adapter is a separate experimental read-only provider and is not yet wired to the native shell or Boss-Agent.
**Goal:** run a real desktop app that explains capabilities without yet performing arbitrary input.

**Deliverables**
- Tauri 2 shell with React/TypeScript UI and Rust command boundary.
- Windows-first app lifecycle, tray icon, logs and redacted crash reporting.
- First-run checks for OS version, capture, accessibility/UIA, microphone, browser connection and local storage.
- Native permission broker that reports OS truth; never assumes a permission is granted.
- Doctor/diagnostics command for adapter, permission, provider and native-helper health.
- SQLite migrations and encrypted settings/secret references; secret material stays in the OS credential store.
- Tauri capabilities with least privilege; no generic shell/eval/unrestricted file-system IPC.

**Acceptance gate**
- Start, close, upgrade and restart work on declared Windows test versions.
- Permission states distinguish Ready, Needs Permission, Denied, Restricted, Unsupported and Runtime Failure.
- No capture or input starts silently during onboarding.
- Local core starts with networking disabled.

**Tests/evidence:** IPC allow/deny tests, permission tests, installer smoke, migration rollback and WebView capability/CSP review.

## Phase 4 — Read-only observation and screen/accessibility grounding

**Goal:** understand the desktop without changing it.

**Deliverables**
- Windows display/window/region capture with explicit user selection.
- Window inventory: process identity/start identity, title, bounds, display and foreground state.
- UI Automation tree with normalized roles, names, values, bounds, enabled/selected/checked and secure-field markers.
- Immutable Observation records with ID, timestamp, target identity, scope, source and freshness token.
- Changed-frame sampler and bounded queue; stale frames are dropped.
- OCR/vision behind pluggable local/hosted adapters; destination visible in UI.
- Private app/window scope bound to process identity; disappearance or identity change stops capture without full-screen fallback.
- Secure fields excluded from model context/logs.
- Observation viewer that highlights controls but cannot click.

**Acceptance gate**
- User can inspect a selected window screenshot and accessibility tree.
- Password/secure fields never appear in extracted text or logs.
- Private scope never captures another process or widens on failure.
- Freshness and target identity are visible and testable.

**Tests/evidence:** UIA fixtures, process restart/PID reuse, moved-window, wrong-window, stale-frame and bounded-memory tests; disposable-profile manual capture test.

## Phase 5 — Deterministic safety engine, capabilities and approvals

**Goal:** implement the non-bypassable action permission system before enabling input.

**Deliverables**
- Capability grants: app/window/domain, operation classes, time scope, mode, expiry and revocation.
- Modes: Observe, Guide, Assist, Act, Background and Private with deterministic restrictions.
- Risk classification from operation + target + destination + data sensitivity; never trust model-provided risk labels.
- Always-confirm for send/publish/message, payment/purchase, destructive delete/overwrite, external uploads, account/security changes, permission grants, privileged commands and irreversible submissions.
- Unknown/unsupported actions deny by default.
- Approval binds exact action hash, target identity, scope, consequence and short expiry.
- Final dispatch gate rechecks mode, grant, approval, freshness, app/window identity and target immediately before input.
- Page/document/email/terminal text is untrusted evidence and cannot alter policy/capabilities.
- Policy simulator and mock approval UI.

**Acceptance gate**
- Model cannot self-approve or widen a capability.
- Approval cannot replay against a different action/target/recipient/value.
- Missing, expired, mismatched and stale approvals are denied.
- Remote instructions cannot bypass local authorization.

**Tests/evidence:** property-based policy tests, malformed/unknown tool tests, prompt-injection corpus, stale-approval and final-dispatch race tests; independent review before native input is enabled.

## Phase 6 — Native action executor, input ownership and Stop/Pause/takeover

**Goal:** safely perform a small set of deterministic desktop actions.

**Deliverables**
- Windows adapter for click, type, key/chord, scroll, drag, wait and supported window focus.
- Single serialized input owner per desktop session.
- Track held keys/buttons; release on completion, error, timeout, Stop, takeover, shutdown and adapter crash.
- Detect physical keyboard/mouse takeover; distinguish agent input where OS permits.
- Stop propagates through UI, runtime, model calls, browser adapter, MCP and child workers.
- Double-Escape emergency stop outside agent input.
- Bounded action deadlines and OS-specific process-tree supervision.
- Each action uses a fresh observation/control reference and records actual native result.
- Re-observe and verify after each state-changing action.

**Acceptance gate**
- Stop/takeover prevents further input and releases held keys/buttons.
- No two workers can concurrently own input.
- Focus/target changes and stale observations prevent actions.
- Failed input produces failed/uncertain status, never false success.
- Only authorized modes can execute the allowed action set.

**Tests/evidence:** native Windows sandbox app; Stop during queued/in-flight/long-held input; process-tree cleanup; wrong-focus and takeover races; measured Stop latency.

## Phase 7 — Agent orchestration and provider abstraction

**Goal:** connect user intent to safe, verified action proposals.

**Deliverables**
- Session state machine and observe → plan → authorize → act → verify loop.
- Typed tool schemas, strict parsing, bounded steps, deadlines and retries.
- Deterministic local grammar for common commands.
- Provider abstraction for text, vision and tool-call models; start with one hosted provider and OpenAI-compatible adapter.
- Keep model routing separate from policy.
- Mid-task steering with visible plan changes.
- No-progress/repeated-action detector, usage limits and loop budget.
- Event timeline and truthful statuses: confirmed, refused, failed, timed out, cancelled or uncertain.
- Prompt-injection isolation and rejection of unknown tool fields.

**Acceptance gate**
- Task completion depends on verified state, not model text.
- Malformed output/provider outage/no-progress stops safely.
- Follow-up does not inherit stale approval or broaden scope.

**Tests/evidence:** mock-provider fixtures, synthetic UI replay, partial-completion/stale-focus tests and provider fault injection. Measure first useful action, task success, unsafe action rate, interventions and resource use.

**Desktop MVP exit gate:** Phases 3–7 pass on disposable Windows profiles; bounded tasks complete with evidence; emergency Stop/takeover are demonstrated on real native input; no P0 safety defect remains.

## Phase 8 — Browser adapter and isolated browser profiles

**Goal:** add browser semantics rather than relying only on pixels.

**Deliverables**
- Local Chromium CDP/Playwright adapter with dedicated profile.
- Optional extension for tab metadata and lifecycle.
- Tools for tab list/open/close/focus, navigation, origin, DOM/accessibility snapshot, control lookup, type/select/click/scroll and verification.
- Host permissions/domain scope visible for each task.
- Cookies/storage isolated from personal browser profile by default.
- Page content labelled untrusted.
- Human confirmation before send, publish, submit, upload, purchase, delete or account changes.
- Form preview displays origin, recipient and sensitive-data class.

**Acceptance gate**
- Browser actions cannot escape task/domain scope without reauthorization.
- User profile is untouched.
- Redirect, popup, stale-tab and duplicate-submit cases pass.
- External effects require correct approval and uncertain outcomes are reconciled.

**Tests/evidence:** fixture websites for forms, multi-tab, SPA, popup and prompt injection; wrong-origin, profile isolation and deletion tests.

## Phase 9 — Voice and realtime interaction

**Goal:** support hands-free instruction without sacrificing control.

**Deliverables**
- Push-to-talk first; continuous listening only after explicit opt-in.
- VAD, streaming ASR, partial transcript, endpointing, TTS and barge-in.
- Voice/text switching during active session.
- Language packs (English first, Hindi/Hinglish next).
- Local STT/TTS and hosted realtime adapters.
- Visible microphone state and local/cloud route.
- Bounded audio buffers, deleted at session end; recording off by default.
- Stop/mute interrupts speech and pending voice plans.

**Acceptance gate**
- Mic never starts silently.
- Interrupt and Stop work in every voice state.
- Partial transcript cannot trigger consequential action.
- Local-only mode sends no audio/transcript to cloud.

**Tests/evidence:** VAD/noise/language fixtures, barge-in, latency, disconnect and local network-egress audits.

## Phase 10 — Overlay, pointer guidance and teaching mode

**Goal:** make the agent comfortable to watch and useful for learning software.

**Deliverables**
- Floating command bar, global shortcut and tray/menu-bar presence.
- Activity overlay with goal, state, current step, Stop and Pause.
- Pointer halo, semantic highlights, arrow, rectangle and numbered markers.
- Guide mode narrates but cannot click/type.
- Tutorial generation from authorized observation; step-by-step user advancement.
- Overlay does not steal focus or intercept unintended clicks.
- High contrast, text scaling, screen-reader labels and reduced motion.

**Acceptance gate**
- Overlay clearly indicates active capture/input.
- Guide mode has no mutation capability.
- Focus/z-order works across multiple monitors and DPI.
- User can Stop without switching windows.

**Tests/evidence:** native focus/z-order tests, multi-monitor/DPI/fullscreen and accessibility manual tests.

## Phase 11 — Saved workflows, checkpoints, MCP and CLI

**Goal:** make reliable tasks reusable and interoperable.

**Deliverables**
- Workflow editor with typed inputs, app/domain scopes, pre/postconditions and action summaries.
- Versioned definitions; run/stop/pause/resume with checkpoints.
- Opt-in recording excludes secrets from templates.
- Every run rechecks current permission; saved workflows are not grants.
- Local MCP server (stdio first), capability metadata and strict tool schemas.
- CLI for doctor/status/session/workflow/diagnostics; no generic shell tool.
- Typed SDK for internal agents with version/scope/fallback declarations.
- Redacted action ledger export.
- Resume reconciles actual state instead of replaying old coordinates or external effects.

**Acceptance gate**
- Workflow can be saved, parameterized, validated and stopped under current policy.
- Restart with uncertain action does not auto-replay it.
- MCP cannot exceed local UI permissions.
- Contract tests reject incompatible consumers.

**Tests/evidence:** workflow schema/property, migration, stale checkpoint and crash recovery tests; MCP lifecycle/cancellation/late response tests.

## Phase 12 — Local AI, privacy modes and hardware optimization

**Goal:** deliver local inference without misleading privacy claims.

**Deliverables**
- Ollama/LM Studio endpoint adapters.
- Optional local vision, speech and TTS models.
- CPU/RAM/GPU/VRAM/storage/thermal diagnostics.
- Model registry with revision, quantization, license and resource requirements.
- Serial scheduler for constrained GPU and bounded CPU fallback.
- Enforced local-only mode blocks cloud media/model routes.
- Per-task usage, cost, latency and resource ledger.
- Visible consent if fallback changes privacy class.

**Acceptance gate**
- Local-only verified by network egress tests.
- Model fits target hardware or reports constraints.
- Desktop remains responsive and resource limits are observable.
- Model upgrade has benchmark evidence.

**Tests/evidence:** network audit, memory/VRAM/thermal benchmarks, cold-start, first-token, time-to-first-action and OOM recovery.

## Phase 13 — Spring Boot control plane and device pairing

**Goal:** add authenticated remote supervision without moving desktop authority to the cloud.

**Deliverables**
- Spring Boot modular monolith for identity, devices, sessions, sync, notifications and artifacts.
- OIDC/account auth; short-lived access tokens and refresh rotation.
- One-time QR/code pairing with user confirmation on both endpoints.
- PostgreSQL for account/device/session metadata, workflow metadata, event pointers and notification state.
- WebSocket for events/presence/command delivery; nonce, expiry, idempotency key and device/session/scope on every command.
- No raw provider secrets or screen/audio sync by default.
- Desktop reauthorizes every remote command locally.
- Explicit offline state and delivery receipts; no false Stop success.
- Push notification service for approvals, completion and failures.

**Acceptance gate**
- Offline device requests are reported not delivered, not queued as success.
- Remote requests cannot bypass local safety.
- Pairing is one-time/revocable and replay resistant.
- Revocation invalidates tokens and pending commands.
- Cloud does not see media by default.

**Tests/evidence:** OIDC/token/pairing/revocation/isolation tests, WS replay/reorder/reconnect tests, artifact permissions, backup/restore and security review.

## Phase 14 — Web operator console and remote preview

**Goal:** supervise sessions from a responsive browser UI.

**Deliverables**
- Web PWA from shared React components.
- Login, paired devices, sessions, history, pairing/revocation and settings.
- Live session page with goal, state, plan, transcript, redacted timeline and approval.
- Follow-up messages are typed task instructions, not generic privileged RPC.
- Approve/deny, Pause/Stop with delivery receipt and offline warning.
- Optional live preview via user-enabled WebRTC; no persistent server recording by default.
- WebRTC signaling in backend; session-bound viewers and revocation.
- Redacted artifacts, retention controls and notifications.

**Acceptance gate**
- Responsive UI works on desktop/tablet/mobile.
- Remote controls reflect desktop acknowledgment; no false success.
- Preview can be revoked immediately.
- No cross-user/device data disclosure.

**Tests/evidence:** browser E2E, WS reconnect, permission expiry, WebRTC revocation, low-bandwidth and accessibility tests.

## Phase 15 — iOS Home-Screen PWA companion

**Goal:** make remote supervision comfortable on iPhone/iPad.

**Deliverables**
- PWA manifest, icons, install guidance and service worker for shell/history.
- iOS screens for device/session, plan, approvals and large Stop/Pause controls.
- Web Push opt-in for approval, completion, error and offline state.
- Follow-up instruction to paired desktop.
- Optional WebRTC preview only after user action and visible indicator.
- Cache only non-sensitive permitted metadata; never put tokens in localStorage.
- Offline state shows command delivery not confirmed.
- No delayed replay of stale Stop/Act requests after reconnect.

**Acceptance gate**
- Install/reopen from Home Screen on supported iOS versions.
- Push lifecycle works.
- Approval/Pause/Stop show actual device acknowledgment.
- No promise of cross-app iOS control or hidden background capture.

**Tests/evidence:** real-device PWA install/push, sleep/wake, network transitions, cache inspection and WebRTC permission tests.

## Phase 16 — macOS and Linux platform adapters

**Goal:** add OS support only with explicit platform evidence.

**Deliverables**
- macOS Accessibility, ScreenCaptureKit, TCC onboarding, target-scoped input and audio adapter.
- Linux AT-SPI2, XDG Desktop Portal/PipeWire capture, supported X11 fallback and documented compositor adapters.
- Capability detection and per-desktop matrix.
- If safety-hook readiness or capture permission fails, mutating/Background modes are disabled.
- Document geometry, DPI, multi-monitor and input differences.
- Per-OS CI and hardware smoke plan.

**Acceptance gate**
- No broad OS support claim based on compile-only result.
- Unsupported backend fails closed with repair instructions.
- Stop/takeover and private scope pass on each claimed OS.
- Native dependencies and licenses are recorded.

**Tests/evidence:** TCC, AT-SPI/portal/X11/Wayland, process lifecycle, permission and real desktop tests.

## Phase 17 — Security hardening, accessibility, packaging and V1

**Goal:** prepare a dependable daily-use release.

**Deliverables**
- Dependency/licence review, SBOM, signed builds and update integrity.
- Staged release channels, rollback and migration safety.
- Threat-model regression and prompt-injection red team.
- Secret scanning, log redaction, retention/deletion, crash dump and artifact protection.
- Accessibility audit across desktop/web/PWA.
- Metrics: startup, CPU/RAM, frame queue, inference, time-to-first-useful-action, success and Stop latency.
- Redacted support bundle, export/delete and device revocation.
- Release notes, limitations and recovery documentation.

**Acceptance gate**
- Zero unresolved P0/P1 safety defects.
- Every supported platform has passed its required suite.
- Stop/takeover proven under native input and failure conditions.
- No secret/personal data leak in prompts, logs, telemetry or sync.
- Signed installers and update rollback verified.
- All evidence records PASS/FAIL/BLOCKED/NOT RUN/FLAKY.

**Tests/evidence:** golden end-to-end tasks, stability run, security audit, upgrade/rollback, migration, backup/restore and manual usability/accessibility reviews.

## Cross-phase test strategy

Every capability register entry must link to evidence. Use four layers:
1. **Unit/property tests:** schemas, policy, state machines, target freshness, idempotency and parsers.
2. **Component/contract tests:** Rust adapters, provider adapters, MCP, browser bridge, Spring APIs and generated clients.
3. **Integration/E2E:** synthetic desktop/sites, dedicated profiles, model mocks, pairing, approval and offline transitions.
4. **Native/manual:** actual OS permission dialogs, display/window, input takeover, iOS PWA push and hardware measurement.

Use statuses **PASS / FAIL / BLOCKED / NOT RUN / FLAKY**. Skipped tests are not passes; mock contracts are not native tests.

## First development sprint

1. Create monorepo skeleton and pinned toolchains.
2. Define versioned contracts and action/session state types.
3. Build Tauri shell, shared React layout and design system.
4. Implement local SQLite journal and diagnostics.
5. Implement Windows read-only observation adapter.
6. Create observation fixtures and scope/freshness tests.
7. Build policy schema and approval flow against mock actions.

Do not enable input automation until Phase 4 observation and Phase 5 safety gates pass.


---

## Phase 11 extension — social-agent MCP fallback interoperability

The existing Phase 11 workflow/MCP/CLI milestone also includes a typed provider-fallback adapter for the internal YouTube-Agent and Instagram-Agent repositories. See [Social MCP Fallback Integration](SOCIAL_MCP_FALLBACK_INTEGRATION.md).

**Deliverables:** versioned task envelope; provider error taxonomy; operation capability registry; local MCP/CLI invocation; same-scope handoff; fresh observation binding; one-action validation/execution; postcondition verification; unified result envelope; redacted event history.

**Important boundary:** Personal-SkyDive is not a generic replacement for an unavailable social-platform API. Only explicitly registered browser/UI operations may be handed off. Unsupported API functions, access denials, private targets and rate limits remain unavailable/paused rather than being retried through another acquisition method.

**Acceptance tests:** transient failure with eligible fallback; 429 and permission-denied no-fallback; unsupported Home/For You feed; stale observation; wrong account/window; manual login checkpoint; cancellation and duplicate idempotency; interrupted fallback recovery; no cookie/token exposure.

## Phase 18 — Boss child-agent conformance

**Status:** planned additive phase; begin only after the required local desktop/browser safety phases pass.

**Goal:** let Boss request bounded SkyDive capabilities without becoming the owner of native permissions or desktop execution.

**Deliverables**
- Versioned CapabilityManifest and health/readiness endpoints or equivalent local adapter.
- Typed Observe, browser navigate/read, action proposal, approval, execute, status/events and cancel operations.
- Run/task/trace IDs, idempotency, deadline, retry bounds, resource class and cooperative cancellation.
- Artifact/Evidence references for screenshots, accessibility snapshots and verified postconditions.
- Exact action target, permission scope and ApprovalReceipt binding; native OS permission broker remains authoritative.
- Shared contract, session isolation, stale observation, cancellation/takeover and failure-injection tests.

**Acceptance gate**
- Boss can inspect readiness and execute an approved bounded task through a thin adapter.
- No action executes from a stale observation, changed target identity or missing/expired approval.
- Cancel/Stop/takeover releases input ownership and browser/process resources.
- Child manifest declares supported platforms and unsupported capabilities honestly.


## Phase 19 — Skill manifests, permission-aware packs and evaluation

**Status:** PLANNED after local safety and Boss child-conformance work.

**Deliverables**
- Add a first-party SkillManifest for the SkyDive control skill, with explicit platform support, entrypoint, triggers/non-triggers, required adapters, native permission requirements, side effects and cancellation.
- Create SkillPacks for Observe, Guide, Browser Read, Approved Desktop Action and Recovery; each has separate capability allowlists and context/resource budgets.
- Keep native permission broker and safety engine authoritative. Skill composition cannot grant OS permission or bypass local approval.
- Detect missing browser/OS adapters, stale skill versions, prompt conflicts and disallowed action scopes before execution.
- Evaluate positive/negative routing, stale observation, changed target, denied permission, timeout, cancellation/takeover and prompt injection.
- Preserve vendored upstream agent source bundles as read-only provenance; do not rewrite their internal skill files.

**Acceptance gate**
- Each pack resolves only to installed/live-ready capabilities.
- High-risk actions remain unavailable without explicit local policy and ApprovalReceipt.
- Skill selection and capability execution are separately logged.
- An instruction-only skill never enables input injection.


## Phase 20 — Remote workspace and SSH session architecture reference

**Status:** RESEARCH ONLY. Source: [t8y2/motty](https://github.com/t8y2/motty/tree/1644b5f93654cce3b242f66bb5debbe8ef9181a6), Apache-2.0, revision `1644b5f93654cce3b242f66bb5debbe8ef9181a6`.

The Motty archive is a Go desktop SSH client combining terminal sessions, SFTP, port forwarding, Mosh, remote desktop access, resource monitoring and a local AI assistant. Relevant design ideas for SkyDive research include a unified session workspace, keyboard-first host navigation, explicit host grouping, side-by-side terminal/file views, session-scoped transfers and monitoring, and a local assistant that reads session context.

**Non-adoption boundary:** do not copy the entire Motty application or merge its SSH trust model into SkyDive. SkyDive's local permission broker, observation freshness, approval receipts, cancellation/takeover and native action policy remain authoritative. Remote shell commands and file transfers are high-impact actions and require separate explicit capabilities, host identity verification, scoped credentials, preview and approval. Do not import credentials or SSH keys from source fixtures.

**Exit gate:** threat model for remote host identity and credential custody; capability/permission matrix for SSH, SFTP and forwarding; read-only inventory prototype; cancellation and audit-log tests; platform compatibility review; license review before any source-code reuse. No runtime implementation is claimed by this research phase.


### Phase 20 implementation-source preservation update — 2 January 2027

A selective **30-file Apache-2.0 Motty source reference** is now preserved under `upstream/motty-source/`, including root license/notice/build metadata, terminal and Mosh docs, AI session/redaction modules, SSH known-host handling, monitoring, session mux and forwarding primitives. See `upstream/motty-source/IMPORT_MANIFEST.json` for exact paths and exclusions. This is a read-only research snapshot, not a SkyDive runtime integration; full Go tests and build were not run. No test keys, credentials, host configs, binaries or remote state were transferred.
