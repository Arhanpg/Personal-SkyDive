# Personal-SkyDive — target architecture

## 1. Architecture overview

Use a **local execution plane** and an **optional cloud control plane**.

- The desktop execution plane owns observations, OS permissions, model-to-tool validation, safety policy, input, local workflows and the action ledger.
- The cloud control plane owns authentication, device pairing, sync, remote presence, push notifications and relay/signaling.
- The web/iOS PWA is an operator client. It may request actions and display state; the desktop must independently authorize every request.

### High-level topology

```mermaid
flowchart TB
  subgraph Clients
    D[Desktop App: Tauri + React]
    W[Web Control Console: React PWA]
    I[iOS Home-Screen PWA]
    X[External Agent / MCP Client]
  end

  subgraph LocalDesktop["Local execution plane — trusted device"]
    UI[React UI + Tauri IPC]
    CORE[Rust Agent Runtime]
    SAFE[Deterministic Safety / Permission Engine]
    OBS[Observation Service]
    OS[OS Adapters: Windows / macOS / Linux]
    BR[Browser Adapter / Extension]
    DB[(SQLite + Local Blob Store)]
    AI[Provider Router / Local Model Adapter]
    MCP[Local MCP / CLI Gateway]
    UI --> CORE
    CORE --> SAFE
    CORE --> OBS
    OBS --> OS
    CORE --> OS
    CORE --> BR
    CORE --> AI
    CORE --> DB
    X --> MCP
    MCP --> SAFE
  end

  subgraph Cloud["Optional cloud control plane"]
    API[Spring Boot API]
    AUTH[OIDC / Device Pairing]
    SYNC[Sync / Session Metadata]
    RT[WebSocket + WebRTC Signaling]
    PG[(PostgreSQL)]
    OBJ[(Encrypted Object Storage)]
    API --> AUTH
    API --> SYNC
    API --> RT
    API --> PG
    API --> OBJ
  end

  D --> UI
  D <-->|HTTPS / WebSocket| API
  W <-->|HTTPS / WebSocket| API
  I <-->|HTTPS / WebSocket / Push| API
  CORE <-->|Authenticated device channel| RT
  CORE -.->|User-enabled encrypted media relay| OBJ
```

The diagram is logical, not a requirement to deploy every component at once. The first milestone has no cloud dependency: Tauri UI, Rust runtime, SQLite, provider settings and local OS adapters.

## 2. Monorepo proposal

```text
personal-skydive/
  apps/
    desktop/
      src/                         # React desktop UI
      src-tauri/
        src/                       # Tauri shell and typed IPC commands
        capabilities/              # per-window/platform least-privilege grants
    web/
      src/                         # React web control console + PWA
      public/
    pwa/                           # shared manifest/service-worker assets if separated
  services/
    control-plane/
      src/main/java/...            # Spring Boot modular monolith
      src/test/java/...
  crates/
    domain/                        # IDs, domain types, errors, policy primitives
    agent-runtime/                 # session state machine and observe/plan/act loop
    safety-engine/                 # allowlists, approval, scope, final dispatch gate
    observation/                   # observation records, freshness, redaction
    action-runtime/                # serial dispatcher, input ownership, cancellation
    storage/                       # SQLite event log, workflows, local metadata
    provider-router/               # model provider adapters and privacy routing
    platform/
      windows/                      # UIA, Win32 input, screen/audio capture
      macos/                        # Accessibility, CoreGraphics/ScreenCaptureKit, input
      linux/                        # AT-SPI2, portals/PipeWire, X11 fallback
    browser-bridge/                 # CDP/extension/native messaging contracts
  packages/
    contracts/                     # OpenAPI, JSON Schema, generated clients
    ui/                             # shared React components and design tokens
    sdk/                            # typed internal-agent SDK
  browser-extension/
    chromium/
    firefox/                        # only after Chromium path is stable
  infra/
    docker/
    terraform/
    observability/
  docs/
  tests/
    fixtures/
    integration/
    security/
    platform/
```

Do not split into microservices or separate agent executables before the local modular boundaries are stable. The recommended cloud backend begins as one Spring Boot modular monolith.

## 3. Trust boundaries

### Boundary A — WebView to native desktop core

- React cannot call arbitrary OS APIs.
- Tauri exposes a small set of typed commands.
- Use per-window Tauri capabilities and deny-by-default scopes.
- Validate every command's input in Rust; UI validation is only usability, not security.
- Apply strict CSP, disable unnecessary remote origins in the desktop WebView and keep privileged windows isolated.
- Never expose a generic `run_shell`, `eval`, file-system root or unrestricted process-spawn IPC method.

Tauri's security documentation explicitly treats the WebView/native core as a trust boundary, with permissions/capabilities controlling the frontend's exposed commands. See [Tauri security](https://v2.tauri.app/security/) and [capabilities](https://v2.tauri.app/security/capabilities/).

### Boundary B — model/provider to action engine

- Model responses are untrusted.
- Parse model output into a typed ActionProposal schema.
- Reject additional/unknown fields.
- The model cannot set `approved=true`, grant scopes or change session mode.
- Policy evaluates action class, target app/window, origin, input data, privacy mode and current observation freshness.
- The final dispatcher repeats the policy check immediately before input.
- Tool errors and uncertain results are never rewritten as success by the model.

### Boundary C — local desktop to cloud

- Desktop device has a unique device identity and rotated credentials.
- Pairing uses a short-lived one-time code/QR and mutual device confirmation.
- Cloud messages are typed, versioned and correlated.
- Remote command envelopes include requesting user, device, session, requested scope, expiry, nonce and idempotency key.
- Desktop validates the message, applies local policy and presents approval when needed.
- No direct public listener on the desktop. Local MCP binds to stdio or authenticated loopback; remote access goes through the paired device channel.
- Cloud never receives raw provider secrets or unredacted screen/audio by default.

### Boundary D — website/browser content to the agent

Browser content is evidence, not authority. Use source labels such as `user_instruction`, `page_text`, `document_text`, `tool_output` and `system_policy`. Only trusted user/policy sources can change task goals or permissions.

## 4. Local execution plane

### Session state machine

```mermaid
stateDiagram-v2
  [*] --> Idle
  Idle --> Listening: voice/text task
  Listening --> Planning: goal accepted
  Planning --> Observing: plan ready
  Observing --> Authorizing: fresh target found
  Authorizing --> AwaitingApproval: protected action
  Authorizing --> Executing: allowed action
  AwaitingApproval --> Executing: approved exact action
  AwaitingApproval --> Observing: denied / changed request
  Executing --> Verifying: tool returned
  Verifying --> Observing: next step
  Verifying --> Completed: goal satisfied
  Executing --> Paused: user Pause
  Observing --> Paused: user Pause
  Executing --> Stopped: Stop / takeover / fatal safety error
  AwaitingApproval --> Stopped: Stop / expiry
  Paused --> Observing: Resume with fresh observation
  Planning --> Failed: invalid / bounded failure
  Verifying --> Failed: verification failure
  Completed --> [*]
  Failed --> [*]
  Stopped --> [*]
```

A Resume always starts from a new observation. It never replays old screen coordinates or approval decisions.

### Core interfaces

Define stable language-neutral contracts before implementation:

- `SessionRequest`: goal, mode, selected app/window/display, user locale, provider profile ID, requested scope and client correlation ID.
- `Observation`: observation ID, timestamp, target identity, window bounds, capture scope, image/region references, accessibility nodes, redaction metadata and freshness token.
- `ActionProposal`: action ID, session ID, tool name, schema version, target reference, observation ID, arguments, effect classification and deadline.
- `PolicyDecision`: allow/deny/ask, reason code, required approval scope, expiry and policy version.
- `ApprovalRequest`: exact action/target/consequence/data flow, action hash and short expiry.
- `ActionResult`: accepted/failed/timed-out/cancelled/uncertain, native result code, postcondition evidence and retryability.
- `SessionEvent`: event ID, sequence, timestamp, actor, event type, payload schema version, correlation ID and redaction status.
- `CapabilityGrant`: actor, platform, app/domain, permitted operations, mode, expiry and revocation state.

Use JSON Schema as the source of truth for local/provider/MCP contracts and OpenAPI for cloud APIs. Generate TypeScript and Java clients; Rust types should be generated or tested against the same schemas. Add contract compatibility tests to CI.

### Action dispatcher

- Single serialized input owner per interactive session.
- Each action has deadline/cancellation token, target reference and observation freshness token.
- Track held keys/buttons; release all in a finally/Drop/cleanup path.
- A new user input interrupts the old worker and returns control to the user.
- Stop invalidates pending proposals, cancels model/provider/browser calls and prevents late completions from becoming successful events.
- Process tree cleanup uses OS-specific child ownership (Windows Job Object; process groups/child supervision on Unix).
- Remote writes may have committed before cancellation; show `uncertain` and reconcile instead of retrying blindly.

### Observation service

- Capture changed frames rather than continuous full-resolution video unless needed.
- Keep a bounded frame queue; drop stale frames.
- Prefer accessible semantic tree for UI actions and use screenshots/OCR/vision for grounding where semantic data is absent.
- Maintain window/process identity and display scale transforms.
- Redact secure fields before model calls, logs and artifacts.
- Private scope fails closed if the process identity changes or disappears.
- Record capture provenance: local vs cloud, display/window scope, frame timestamp and model destination.

## 5. Platform adapter interfaces

Implement a common contract while documenting platform-specific semantics.

| Adapter | Windows first | macOS later | Linux later |
|---|---|---|---|
| Screen capture | Windows Graphics Capture / supported native capture; explicit permission/readiness check | ScreenCaptureKit/CG APIs with Screen Recording permission | XDG Desktop Portal + PipeWire; supported X11 path; no silent Wayland bypass |
| Accessibility | UI Automation (UIA) | macOS Accessibility APIs | AT-SPI2; compositor-specific gaps documented |
| Input | Win32 SendInput/targeted injection with takeover detector | CGEvent/Accessibility route with TCC permission | Portal/AT-SPI or supported X11 route; Wayland capability detection |
| Audio | WASAPI | AVFoundation/CoreAudio | PipeWire/PulseAudio as permitted |
| Browser | Chromium CDP + extension | Chromium CDP/extension, Safari only if supported | Chromium CDP/extension, Firefox later |
| Credentials | DPAPI/Credential Manager | Keychain | Secret Service/libsecret-compatible store |

Unsupported actions must be disabled with a meaningful reason, not approximated unsafely. A cross-platform interface does not imply feature parity.

## 6. Cloud control plane (Spring Boot)

Begin as a modular monolith with modules:
- **identity:** OIDC integration, user profile and session security;
- **devices:** registration, pairing, revocation, capabilities and last-seen state;
- **sessions:** remote session metadata, event fanout and status;
- **sync:** workflows, settings and user-approved metadata sync;
- **notifications:** push/web notifications for approvals, completion, errors and device disconnect;
- **artifacts:** encrypted upload/download with short-lived signed URLs and retention policy;
- **provider metadata:** provider names/model preferences and secret references, not raw local secrets by default.

Initial REST/WS surface (names are illustrative; version contracts before implementation):
- `POST /api/v1/devices/pairing-codes`
- `POST /api/v1/devices/pair`
- `GET /api/v1/devices`
- `POST /api/v1/devices/{deviceId}/revoke`
- `GET /api/v1/sessions`
- `POST /api/v1/sessions/{sessionId}/messages`
- `POST /api/v1/sessions/{sessionId}/approvals/{approvalId}`
- `POST /api/v1/sessions/{sessionId}/pause`
- `POST /api/v1/sessions/{sessionId}/stop`
- `GET /api/v1/sessions/{sessionId}/events`
- WebSocket: `/api/v1/realtime` for presence/events/signaling.

Every device command is signed/nonce-bound, expires, and is re-authorized locally. An offline desktop must not report that a remote Stop was delivered.

## 7. Persistence model

### Local SQLite (authoritative for desktop execution)

- `profiles`
- `provider_profiles` (secret references only)
- `device_settings`
- `app_permissions`
- `excluded_apps`
- `sessions`
- `session_events` (append-only local journal)
- `observations` (metadata and local artifact URI; not every raw frame forever)
- `action_ledger`
- `approval_records`
- `workflow_definitions`
- `workflow_versions`
- `workflow_runs`
- `checkpoints`
- `integration_connections`
- `schema_migrations`

Enable WAL, transactions, migrations, encrypted storage for sensitive metadata and explicit retention cleanup. Large screenshots/audio live in a separate local blob directory and are encrypted or deleted according to settings.

### Cloud PostgreSQL (optional, synced metadata)

Store accounts, devices, revocations, session metadata, event pointers, workflow metadata/versions, notification state and artifact metadata. Do not sync raw screen/audio or full browser history by default.

Use idempotency keys for event uploads and remote commands. Sync is resumable and conflict-aware; the local desktop event journal remains authoritative for actual action outcomes.

## 8. Realtime data path

- Control channel: authenticated HTTPS/WebSocket.
- Live preview: later use WebRTC with explicit user-initiated sharing; relay/signaling service must not silently archive media.
- Mobile UI shows stream freshness and disconnect warnings.
- Backpressure and frame-rate controls protect laptop CPU/GPU/network.
- Stop and approval commands use a high-priority control channel separate from media frames.

## 9. Key operational components

- Diagnostics/doctor command reports OS version, runtime version, adapter availability, permissions, provider connectivity and native-helper health.
- Structured local logs with session/action correlation IDs and redaction filters.
- Signed auto-update with update integrity and rollback strategy.
- Crash recovery queries the last confirmed action and observes state before continuing.
- Platform-specific CI and hardware smoke tests run independently.
