# Obscura capability registration

**Capability ID:** `personal-skydive.desktop/browser.obscura.readonly`  
**Readiness:** `PLANNED`  
**Health:** `UNKNOWN`

This manifest is deliberately non-routable. The read-only adapter package exists, but the provider is not registered in a native host and does not yet receive grants from a deterministic permission broker. Tokenless adapter and launcher use now fail closed, but the host-provided token source and OS-enforced same-user process boundary remain unimplemented.

## Schemas

- Input: `packages/browser-obscura/schemas/v1/browser-read-request.schema.json`
- Output: `packages/browser-obscura/schemas/v1/browser-read-result.schema.json`

The request schema takes an already-authorized exact origin and grant/session IDs. The host must resolve the origin grant and provide `getBearerToken` out-of-band; no endpoint, bearer token, browser cookie or profile path is accepted from the agent. Current-user DPAPI/Credential Manager alone is not an isolation boundary against another process running as the same user.

## Dispatch conditions

A future host may change readiness from PLANNED only after:
1. a native desktop host starts and monitors the pinned Obscura process on loopback;
2. the permission broker validates the subject, session, grant, exact origin and operation immediately before dispatch;
3. the native host supplies a strong bearer token out-of-band and the Obscura listener requires it for `/json/version` and the CDP WebSocket;
4. the browser service runs behind a restricted service identity or AppContainer/OS-enforced boundary with ACL-protected broker IPC, preventing other processes under the interactive user from reading the token or connecting directly;
5. the result is redacted, classified C2, recorded as an append-only event and tied to an evidence reference;
6. Stop/cancel and worker-loss handling are integrated with the session lifecycle;
7. live origin/SSRF/process-isolation tests and cross-platform builds pass.

Until then, Boss must see PLANNED/UNKNOWN and refuse dispatch.
