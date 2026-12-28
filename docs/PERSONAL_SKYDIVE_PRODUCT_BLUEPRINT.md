# Personal-SkyDive — cross-platform product blueprint

**Status:** Product and architecture proposal  
**Prepared:** 2026-12-28  
**Target products:** Windows/macOS/Linux desktop agent, browser-based control plane, installable iOS web app (PWA)  
**Implementation status:** Planning only. This document does not claim that a unified Personal-SkyDive application already exists.

## Executive direction

Build Personal-SkyDive as a **local-first, supervised computer-use agent** with one shared React/TypeScript experience and a Rust/Tauri desktop runtime. The desktop application owns screen observation, accessibility, input execution, local model connections and the safety authority. A Spring Boot control-plane provides account/device pairing, optional sync, notifications and secure remote-session relay. A responsive web application and installable iOS PWA let the operator monitor a paired desktop, inspect a live task, approve a risky action, pause or stop it, and review history.

The web and iOS products are control surfaces. They are **not** the authority that directly controls a user's computer. Every remote instruction must be authenticated, scoped, re-authorized and executed by the paired desktop's local policy engine. The iOS PWA is not promised arbitrary screen capture or control of other iOS applications.

The product should combine the strongest complementary ideas found across the ten source snapshots: ThinkFlow's execution gate and native bridge; Freefall's capture scope and input arbiter; LocalDive's local-first agent loop and explicit risk policy; OpenSky/Valen/OpenDive's task, voice, browser and workflow UX; ZeroDrag's modular native runtime and provider layer; Windows Skydive's focused Windows UIA/MCP bridge; and the multilingual/mobile ideas in Jiwa and Opendive/BOT-HARI-01.

## 1. What is in the repository today

The current `main` tree contains **4,185 Git blobs and 431 directories**. Ten comparative source bundles are preserved under `implementations/`, with **3,953 readable source-tree paths** tracked. The ten `FUNCTION_AUDIT.csv` inventories contain **38,427 declaration records**: 35,409 function/async-function rows and 3,018 class/type rows. The repository also contains project audits, file catalogues, feature benchmarks, regression reports and upstream patch proposals.

The root of the repository is a research/audit workspace. It does not yet contain a unified product application with `apps/desktop`, `apps/web`, `services/api` or a shared product runtime. Therefore the immediate deliverable is a grounded product specification and implementation sequence—not a claim that these ten independent implementations have already been integrated.

### Review method and evidence boundary

I enumerated the current recursive Git tree, examined all ten project-level audit records and function inventories, and inspected representative runtime, safety, permission, workflow, screen, browser and MCP modules across the ten snapshots. The full static inventories are linked from each implementation directory.

This is not a claim that every statement in all 3,953 source files or every one of the 38,427 declarations has been manually executed or semantically validated line-by-line. The source snapshots have different versions, platform maturity and licensing. README-described capabilities are labelled as documented/source-present, not runtime-certified. Complete upstream suites and native OS validation remain separate gates.

## 2. Product definition

### Product promise

"Describe a task, watch the agent understand the current screen, approve the actions that matter, steer it while it works, and stop or take over at any time."

### Primary user experience

1. **Start:** user opens the floating command bar or full desktop app.
2. **Describe:** user types or speaks a natural-language task.
3. **Understand:** agent observes the permitted display/window and identifies the active application, controls and current state.
4. **Plan:** agent presents a short plan and the mode/scope it intends to use.
5. **Authorize:** deterministic policy classifies each action. The agent can never approve itself.
6. **Act:** the native runtime executes one scoped action at a time.
7. **Verify:** the agent re-observes the target and checks whether the intended state change occurred.
8. **Steer:** user can add instructions, pause, approve, deny, take over or stop.
9. **Finish:** user receives a result summary, action history and evidence with secrets redacted.

### Product surfaces

| Surface | Main purpose | What it can do |
|---|---|---|
| **Desktop app** | Primary agent and execution environment | Capture permitted screen/window state, inspect accessibility, run local tools, execute approved input, show overlays, run workflows, manage providers and permissions. |
| **Web app** | Remote operator console | Pair devices, view session status, review plans/action history, receive approvals, pause/stop, inspect artifacts and manage workflows/providers. |
| **iOS web app (PWA)** | Mobile companion to the paired desktop | Install to Home Screen, receive notifications, view a permitted session stream, send follow-up instructions, approve/deny, pause/stop and browse task history. It does not perform arbitrary system-wide iOS automation. |
| **Optional future native mobile companion** | Native phone-side capture or capabilities, only if justified | A separately permissioned native app using Apple/Android APIs; not required for the first iOS web app. |

## 3. Core capability groups to build

The complete capability list and source-by-source evidence are in [the capability catalogue](PERSONAL_SKYDIVE_CAPABILITY_CATALOGUE.md). The target product should include:

1. **Natural-language interaction:** text, push-to-talk, streaming voice, transcription, spoken replies and voice/text switching.
2. **Screen understanding:** selected-display/window/region capture, changed-frame sampling, app/window identity, OCR/vision and accessibility-tree extraction.
3. **Grounded control:** semantic target discovery, mouse, keyboard, scroll, drag, hotkeys, app launch and window switching.
4. **Browser automation:** browser DOM/accessibility, tabs, navigation, page forms, isolated profiles and browser-specific controls.
5. **Agent orchestration:** intent parsing, plan generation, typed tool calls, observe-decide-act-verify loop, mid-task steering and controlled retries.
6. **Safety:** Observe, Guide, Assist and Act modes; per-action approval; protected action classes; stale-target checks; emergency stop, pause and user takeover.
7. **Visual guidance:** floating command bar, activity indicator, overlays, pointer highlights, annotations, guided tutorial mode and a live action timeline.
8. **Workflows:** saved routines, parameterized inputs, checkpoints, resume, history, app-specific aliases and scheduled tasks with explicit scopes.
9. **Model flexibility:** cloud providers, OpenAI-compatible endpoints, local Ollama/LM Studio and optional local speech/vision models.
10. **Interoperability:** local MCP server, authenticated remote API, CLI, browser extension and typed SDK for other internal agents.
11. **Local-first privacy:** local task history, encrypted credentials, excluded apps, capture scope, retention controls and explicit cloud-routing status.
12. **Remote operations:** paired-device dashboard, live status/stream, approvals, notifications and safe Stop/Pause controls.

## 4. Default product design

### Desktop information architecture

- **Home:** new task box, recent sessions, pinned workflows, device/runtime status.
- **Live task:** current goal, plan, active app/window, voice transcript, action timeline, current observation and approval panel.
- **History:** completed, failed, stopped and interrupted sessions with filters and redacted evidence.
- **Workflows:** saved routines, parameters, scope, approval level, schedule and run history.
- **Connections:** model providers, MCP clients, browser profiles, integrations and API tokens.
- **Permissions & privacy:** OS permission health, app exclusions, capture scope, retention, cloud/local routing and credential vault.
- **Diagnostics:** adapter health, version, logs, self-tests, provider latency, resource usage and exportable support bundle.

### Floating command bar

A compact bar should be available from a global shortcut and system tray/menu bar. It should show the current mode and session state, accept text/voice, expose Pause and Stop, and open the detailed task panel. A visible indicator must remain while screen/audio capture or desktop actions are active.

### Live task layout

Use a three-column desktop arrangement on wide screens:
- left: plan, task steps and approvals;
- centre: live permitted observation or app/window context;
- right: event timeline, tool results and evidence.

On narrower screens, collapse into tabs rather than shrinking controls. The approval panel must name the action, target application, target control, consequences and exact data being sent.

### Visual language

Use a calm, high-contrast, low-distraction UI:
- consistent semantic colors for idle, listening, observing, acting, waiting approval, paused, stopped, complete and failed;
- never use color alone to indicate a risky action;
- large Stop and Pause hit targets;
- keyboard-accessible navigation and screen-reader labels;
- motion-reduced mode;
- clear "Local" vs "Cloud" status for every provider/session.

## 5. Recommended technology direction

| Layer | Selection | Why |
|---|---|---|
| Desktop shell | **Tauri 2 + Rust** | Native desktop lifecycle and OS integration, compact WebView-based shell, strong separation between frontend and privileged native commands. |
| Shared UI | **React 19.3 + TypeScript + Vite** | One component system can serve the Tauri desktop shell and a static web/PWA build. |
| Native runtime | **Rust + Tokio + serde** | Owns permissions, observation, target validation, action execution, cancellation, safety enforcement and local storage boundaries. |
| Cloud API | **Spring Boot 4.2 + Java 25** | Uses the preferred Java/Spring ecosystem for identity, devices, sync, notification and remote-session APIs; not for direct OS input. |
| Local persistence | **SQLite** | Offline-first session journal, user settings, workflow definitions and local metadata. |
| Cloud persistence | **PostgreSQL 18 initially** | Mature relational store for users, devices, sessions, workflow metadata and sync state; re-evaluate PostgreSQL 19 after extension/dependency compatibility checks. |
| Ephemeral coordination | **Redis when needed** | Presence, rate limiting, short-lived session fanout and websocket coordination; avoid adding it to the local MVP. |
| Browser engine | **Playwright/Chrome DevTools Protocol adapter + optional browser extension** | More robust page semantics than screenshot-only clicks; run locally under a narrow browser profile/permission boundary. |
| Realtime media | **WebRTC** | Later-stage desktop-to-web/iOS media transport; backend handles signaling/authorization, not content inspection by default. |
| Local AI | **Ollama/LM Studio + provider adapters** | Lets users choose local or hosted models without coupling the agent core to one provider. |
| Contracts | **OpenAPI + versioned JSON Schema** | Typed interfaces for Rust, Java and TypeScript; compatibility checks between desktop, cloud and consumers. |

The full stack decision record and official references are in [the stack ADR](PERSONAL_SKYDIVE_STACK_DECISION_RECORD.md).

## 6. Architectural rules that must not be compromised

- **Desktop is the execution authority.** Cloud/web/mobile may request or observe; only the local desktop policy engine can authorize OS actions.
- **Models propose, deterministic code decides.** A model cannot grant itself permissions, approve an action or widen the task scope.
- **Observe before acting.** Every state-changing action must be grounded in a fresh observation and followed by verification.
- **Fail closed.** If identity, scope, approval, target freshness or Stop-hook readiness is uncertain, do not act.
- **One action authority per desktop session.** Serialize input, own all held keys/buttons, and release them on Stop, takeover, failure and shutdown.
- **Treat web content as untrusted.** Text from a website, email or document cannot become a system instruction or authorization.
- **Never imply rollback of remote side effects.** A cancelled local request may have already reached an external service; mark the result uncertain and reconcile before retry.
- **Local-first by default.** Screen/audio stays on device unless the user enables a provider or remote session and sees what will be sent.
- **Platform adapters are explicit.** Do not pretend X11, Wayland, Windows UIA and macOS Accessibility provide identical guarantees.
- **No secret in prompts/logs/events.** Use OS credential stores and redaction at every boundary.

## 7. Implementation milestones

| Milestone | Outcome | Required phases |
|---|---|---|
| **M0 — product foundation** | Reviewed requirements, architecture, threat model, design system and typed contracts | 0–2 |
| **M1 — safe desktop observe-only** | Windows desktop shell, permission onboarding, screen/window observation and diagnostics | 3–4 |
| **M2 — supervised desktop control** | Deterministic actions, approval gates, Stop/Pause/takeover and verified action loop | 5–7 |
| **M3 — useful daily agent** | Voice, browser control, workflows, overlays and MCP | 8–11 |
| **M4 — privacy and model flexibility** | Local model option, provider routing, private capture, resource benchmarks | 12 |
| **M5 — connected multi-device experience** | Spring Boot control plane, account/device pairing, sync, web dashboard and iOS PWA | 13–15 |
| **M6 — cross-platform release** | macOS/Linux adapters, hardened packaging, accessibility, recovery and release gates | 16–17 |

Phase-by-phase deliverables and acceptance criteria are in [the implementation roadmap](PERSONAL_SKYDIVE_PHASED_IMPLEMENTATION_ROADMAP.md).

## 8. What not to build in the first release

- A web server that can send arbitrary unauthenticated commands to a desktop.
- Unrestricted shell execution or model-generated scripts with host privileges.
- Background capture without a visible indicator.
- Automatic posting, purchases, account changes, deletions or external messages without explicit approval.
- CAPTCHA, MFA, access-control, paywall, rate-limit or anti-bot bypasses.
- A promise that an iOS PWA can inspect/control arbitrary apps or keep recording in the background.
- Multi-agent autonomous swarms before the single-agent safety and recovery loop is reliable.
- A plugin marketplace before capability grants, versioning and sandbox contracts exist.

## 9. Definition of product readiness

A release candidate must have:
- repeatable installation, update, rollback and uninstall;
- supported platform/capability matrix and permission onboarding;
- zero unresolved P0/P1 safety failures;
- tests for stale targets, wrong focus, prompt injection, duplicate retries, timeout, network loss, partial side effects, restart and shutdown;
- Stop/Pause/takeover demonstrated on every supported OS;
- proof that every state-changing action passed deterministic authorization;
- end-to-end evidence of intended state, not only model-generated success messages;
- redaction tests for credentials, message bodies, private screen/audio and provider keys;
- performance measurements for startup, observation, first action, task completion, CPU/RAM/GPU and stop latency;
- explicit separation of PASS, FAIL, BLOCKED, NOT RUN and platform-specific limitations.

**The first coding milestone should be the monorepo skeleton, the shared contracts and a Windows-first Tauri shell.** Do not start by building the cloud backend or a multi-agent framework; the local observation, action and safety foundation is the product's critical path.
