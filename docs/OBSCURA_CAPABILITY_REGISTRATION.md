# Obscura capability registration

**Capability ID:** `personal-skydive.desktop/browser.obscura.readonly`  
**Readiness:** `PLANNED`  
**Health:** `UNKNOWN`

This manifest is deliberately non-routable. The read-only adapter package exists, but the repository currently contains a React/Vite prototype and contract schemas rather than the target Tauri/Rust execution plane. The provider is not registered in a native host and does not yet receive grants from a deterministic permission broker.

## Schemas

- Input: `packages/browser-obscura/schemas/v1/browser-read-request.schema.json`
- Output: `packages/browser-obscura/schemas/v1/browser-read-result.schema.json`

The request schema takes an already-authorized exact origin and grant/session IDs. The host must resolve the origin grant and CDP token out-of-band; no endpoint, bearer token, browser cookie or profile path is accepted from the agent.

## Dispatch conditions

A future host may change readiness from PLANNED only after:
1. a native desktop host starts and monitors the pinned Obscura process on loopback;
2. the permission broker validates the subject, session, grant, exact origin and operation immediately before dispatch;
3. the credential vault supplies any service token out-of-band;
4. the result is redacted, classified C2, recorded as an append-only event and tied to an evidence reference;
5. Stop/cancel and worker-loss handling are integrated with the session lifecycle;
6. live origin/SSRF/isolation tests and cross-platform builds pass.

Until then, Boss must see PLANNED/UNKNOWN and refuse dispatch.
