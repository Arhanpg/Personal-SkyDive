# Data classification and flow baseline

**Version:** 0.1.0 | **Status:** Proposed baseline  
This document classifies data expected in Personal-SkyDive. It is a design policy; actual storage and network enforcement must be implemented and tested in later phases.

## 1. Classification levels

| Level | Meaning | Examples | Minimum handling |
|---|---|---|---|
| C0 Public | Public project/product information | Documentation, public capability names | Normal integrity controls |
| C1 Internal | Non-secret operational metadata | App version, coarse diagnostics, feature flags | Minimize; avoid user identifiers where unnecessary |
| C2 Sensitive | User activity or contextual data | Window titles, URLs, screenshots, OCR, accessibility tree, transcripts, workflow history | Explicit scope, purpose and destination; local-first; redact; retention limits |
| C3 Restricted | Secrets or highly consequential data | Passwords, API keys, session cookies, auth tokens, payment credentials, secure-field values | Never log or place in model context; OS vault; no cloud/media export by default |

## 2. Data inventory and handling

| Data | Class | Default location | Hosted route | Logging rule | Retention baseline |
|---|---|---|---|---|---|
| Screen frame / crop | C2 | Memory; local temporary storage only if needed | Disabled unless explicit per-task consent | Never raw-log | Discard after task by default |
| OCR / accessibility text | C2; secure-field content C3 | Memory/local task context | Explicit destination preview and consent | Redact; secure fields excluded | Task-scoped; delete with task |
| Window/process metadata | C2 | Local session | Disabled by default | Minimize titles/paths | Session duration unless saved |
| Audio buffer | C2 | Memory | Disabled by default | Never raw-log | Discard after utterance/session |
| Transcript | C2 | Local session history (opt-in save) | Explicit provider route only | Redact secrets and sensitive spans | User-configurable; off by default for persistent save |
| User task / plan | C2 | Local session | Hosted model only after route disclosure/configuration | Redact | User-controlled history |
| Action proposal / arguments | C2; secret values C3 | Local policy boundary | Only minimum necessary fields to provider | Secret fields omitted | Retain redacted audit summary |
| Capability grant / approval | C3 | Local protected storage | No full grant secret in cloud | Audit decision metadata only | Expire/revoke; keep minimal revocation evidence |
| Provider/API credentials | C3 | OS credential manager | Sent only to configured provider endpoint | Never log | Until user removes/rotates |
| Browser cookies/storage | C3 | Dedicated browser profile | Not synced by default | Never export | User-controlled profile lifecycle |
| Workflow definition | C1/C2 depending on fields | Local database | Metadata sync opt-in, later | Exclude secret values | User-controlled |
| Action/event journal | C2 | Local database | Redacted metadata only if enabled | No raw media or credentials | User-configurable retention |
| Crash/diagnostic bundle | C1/C2 | Local, preview before sharing | User-initiated only | Secret scan and redaction | Delete after support use |
| Device/account/pairing metadata | C1/C2 | Cloud in Phase 13+ | Cloud by design | Never include raw media | Account policy; revocation available |

## 3. Data-flow rules

1. Capture begins only after a visible user action and explicit target selection.
2. Every data object carries purpose, scope, classification, creation time and expiry where applicable.
3. Local model/provider adapters receive only task-minimum data. Hosted routing is explicit and visible before sensitive data leaves the device.
4. Local-only mode blocks all prohibited network routes at a centralized enforcement point; UI state alone is insufficient.
5. Credentials, cookies, payment secrets and secure-field values never enter model context, event logs, crash dumps or ordinary exports.
6. Cloud control plane stores account/device/session metadata only by default; no raw screen frames, audio or transcripts by default.
7. User-triggered export must show files and data classes before creating/sharing a bundle.
8. Deletion must cover task media, caches, temporary files and exported derivatives where under app control.
9. Backup/restore must preserve data classification and encryption requirements.
10. Telemetry is opt-in, minimized and never contains raw media or secrets.

## 4. Logical data-flow diagram

```mermaid
flowchart TD
  U[User selects target and task] --> D[Desktop UI: visible capture state]
  D --> N[Native capture adapter]
  N --> C[Local task context: C2]
  C --> R{Routing policy}
  R -->|Local-only| L[Local model/logic]
  R -->|Explicit hosted route| P[Configured provider]
  P -->|Typed output, untrusted| V[Schema validation]
  L --> V
  V --> A[Action proposal]
  A --> G[Local deterministic policy gate]
  G -->|Deny / approval required| H[User review]
  G -->|Allowed| X[Native executor]
  H -->|Exact approval| G
  X --> O[Fresh observation and verification]
  O --> J[Redacted local event journal]
  J --> Q[Optional user-reviewed export]
```

## 5. Data-flow review questions

- What exact media/text is sent to a hosted endpoint?
- Does the task require the whole screen, or only a selected window/region?
- Does OCR accidentally include password managers, notifications or unrelated applications?
- Are screenshots or transcripts retained by default?
- Can a crash bundle or debug log include raw tool arguments?
- Does an offline/retry path silently queue data for later cloud upload?
- Can remote supervision expose media that was not explicitly shared?
- Does deletion remove temporary files and cached thumbnails?
- Can a provider fallback change the privacy class without user re-consent?

Each question must be answered in an implementation-specific data-flow review before enabling the relevant feature.
