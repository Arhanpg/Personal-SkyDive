# ADR-001 — Personal-SkyDive cross-platform technology stack

**Status:** Proposed for implementation  
**Decision date:** 2026-12-28  
**Context:** one local-first desktop agent, a web dashboard and an iOS Home-Screen web app; Java/Spring preferred for cloud backend; native OS automation and a shared frontend are required.

## Decision summary

| Concern | Decision | Rejected/avoided alternative |
|---|---|---|
| Desktop shell | Tauri 2 | Electron as the primary shell; keep only as an upstream research reference. |
| Shared UI | React 19.3 + TypeScript + Vite | Separate desktop and web UI stacks. |
| Native desktop authority | Rust/Tokio | JavaScript UI calling platform APIs directly. |
| Cloud backend | Spring Boot 4.2 + Java 25 | Node/Express backend as the main API. |
| Local database | SQLite | Cloud-only persistence that breaks offline operation. |
| Cloud database | PostgreSQL 18 initially | Starting on the newest major before extension, migration and deployment compatibility are checked. |
| Browser control | Local Playwright/CDP adapter plus optional extension | Screenshot-only browser control for every action. |
| Provider integration | Typed adapter interface; hosted and local endpoints | Hard-coding one model provider or putting policy in provider prompts. |
| Realtime remote preview | WebRTC in a later phase | Streaming every raw frame through database/API request bodies. |
| iOS first release | Responsive web app installed as PWA | Claiming that a PWA can execute system-wide computer-use actions on iOS. |

## Rationale

### Tauri 2 + Rust for desktop

Tauri provides a native application shell with a system WebView frontend and a Rust application core. Its official architecture describes the WebView-to-Rust message boundary, desktop integration and optional platform plugins. Tauri 2 also documents mobile plugin implementations in Swift/Kotlin, allowing a later native mobile extension without replacing the desktop core.

Personal-SkyDive needs native access to UI Automation, Accessibility, screen capture, input, process management, global shortcuts, OS credential stores and cleanup. These permissions belong behind a Rust capability boundary, not in browser-facing JavaScript.

References:
- [Tauri architecture](https://v2.tauri.app/concept/architecture/)
- [Tauri getting started / rationale](https://v2.tauri.app/start/)
- [Tauri security model](https://v2.tauri.app/security/)
- [Tauri capability system](https://v2.tauri.app/security/capabilities/)
- [Tauri mobile plugin development](https://v2.tauri.app/develop/plugins/develop-mobile/)

**Trade-off:** using the OS WebView can produce platform differences and does not include Chromium itself. Keep web features standards-based, test WebView compatibility and isolate platform-specific frontend behavior.

### React 19.3 + TypeScript + Vite

One component system should power the Tauri desktop UI, web control dashboard and iOS PWA. React's official version page lists 19.3 as the latest version on the decision date. TypeScript makes cross-boundary UI state and tool contracts easier to review. Vite gives a straightforward static web build that can be loaded by Tauri or hosted as a PWA.

References:
- [React version policy and latest version](https://react.dev/versions)
- [React documentation](https://react.dev/)

Suggested supporting libraries:
- React Router for application routes;
- TanStack Query for remote state/cache;
- Zustand for local view/session UI state;
- Zod for runtime validation of frontend payloads;
- Radix primitives and a design-token layer for accessible components;
- Playwright for browser/UI end-to-end tests.

Do not duplicate the safety policy in React. UI validation only improves usability; Rust/Java server-side validation is authoritative.

### Spring Boot 4.2 + Java 25 for cloud APIs

Use Spring Boot for the cloud control plane because the project owner prefers Java/Spring and the cloud requirements are conventional, strongly typed service/API concerns: login integration, pairing, sync, notifications, device presence, artifact metadata, REST and WebSocket.

Spring Boot 4.2's official system requirements document requires at least Java 17 and lists compatibility through Java 27. Java 25 is the target JDK for this project after CI verifies the build/plugin matrix.

Reference: [Spring Boot 4.2 system requirements](https://docs.spring.io/spring-boot/system-requirements.html).

Start with a modular monolith rather than microservices. Keep the desktop execution loop out of the server: the server may deliver a signed request to a paired device, but the device's local safety engine makes the final decision.

Suggested backend modules:
- identity and device pairing;
- device registry/revocation;
- session/event metadata;
- user-approved workflow/settings sync;
- notification delivery;
- encrypted artifact metadata/upload;
- realtime WebSocket signaling.

### SQLite locally, PostgreSQL in the cloud

SQLite is the local source of truth because desktop operation must continue when the network is absent. Store session journal, action ledger, workflows, checkpoints and settings locally. Place large screen/audio artifacts in a local encrypted blob directory with retention settings.

Use PostgreSQL 18 as the initial cloud database to prioritize ecosystem maturity. PostgreSQL's official versioning page lists 18 and 19 as supported on 2026-12-28; PostgreSQL 19.0 is newly released in November 2026. Re-evaluate PG19 before production once extensions, migration tooling and managed-hosting support are confirmed.

Reference: [PostgreSQL versioning policy](https://www.postgresql.org/support/versioning/).

Redis is optional and should be introduced only when realtime presence, fanout or rate limiting requires it. Do not make the MVP dependent on Redis.

### Browser automation

Use an isolated Playwright/CDP adapter for semantic browser tasks. A screenshot-only computer-use fallback remains available for native apps and inaccessible browser controls. A browser extension may be added for tab metadata and tighter browser-profile integration, using explicit host permissions and a narrow native messaging contract.

The browser adapter is an isolated local worker, not the primary backend.

### iOS web app / PWA

Build the iOS experience as a responsive PWA. WebKit documents Home Screen web apps and Web Push support on iOS/iPadOS 16.4 and later. This enables a useful remote operator console: device status, transcript, redacted session stream, approval, Pause/Stop and history.

Do not promise that the PWA can perform system-wide iOS automation or reliable background screen capture. MDN marks `getDisplayMedia()` as limited availability, and Apple's native screen/media capture is a separate, user-permissioned native API surface. If future product requirements need phone-side capture, create a native Swift companion separately.

References:
- [WebKit: Web Push for Home Screen web apps](https://webkit.org/blog/13878/)
- [MDN: getDisplayMedia support and permission model](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getDisplayMedia)
- [Apple: ReplayKit](https://developer.apple.com/documentation/replaykit)
- [Apple: ScreenCaptureKit](https://developer.apple.com/documentation/ScreenCaptureKit)

### Durable workflows

Use a local SQLite event journal and checkpoint state machine for desktop interaction. Do not add Temporal to the first desktop MVP. Temporal is a possible later cloud workflow engine for long-running sync, notification, scheduled jobs or resumable remote administrative workflows; its documentation describes durable execution, event history and retry behavior. It is not the authority for a live desktop click and should not obscure action uncertainty.

Reference: [Temporal durable execution](https://docs.temporal.io/durable-execution).

## Implementation rules

1. Pin toolchain versions in repo config and use dependency update automation; do not chase every latest package on every commit.
2. Keep frontend/native and cloud/local contracts in `packages/contracts`.
3. Require schema compatibility tests before changing tool/API payloads.
4. Keep privileged code in Rust adapters and Spring Boot server modules, never in UI components.
5. No cloud command can bypass the local policy engine.
6. Add OS-specific CI jobs before claiming an OS feature is supported.
7. Revisit the choices after Phase 4 hardware benchmarks and Phase 13 deployment spikes.
