# Obscura read-only browser adapter

This workspace package connects to an already-running local Obscura CDP server through an injected Playwright-compatible connector. It creates a fresh isolated browser context and exposes only allowlisted navigation and bounded visible-text snapshots.

## Usage

The consuming desktop host must load a reviewed Playwright `chromium` adapter and obtain any Obscura bearer token from the OS credential vault. Never put tokens in a URL, repository, UI state or logs.

```js
import { chromium } from "playwright";
import { createObscuraSession, createPlaywrightCdpConnector } from "@personal-skydive/browser-obscura";

const session = await createObscuraSession({
  endpoint: "http://127.0.0.1:9222",
  allowedOrigins: ["https://example.com"],
  connector: createPlaywrightCdpConnector(chromium),
  getBearerToken: async () => credentialVault.read("obscura-cdp-token"),
  capabilityGrant: {
    schemaVersion: "1.0.0",
    grantId: currentBrowserGrant.grantId,
    sessionId: currentBrowserSession.id,
    scope: "browser.read",
    allowedOrigins: currentBrowserGrant.allowedOrigins,
    expiresAt: currentBrowserGrant.expiresAt
  },
  authorizeBrowserRead: request => permissionBroker.authorize(request)
});
try {
  await session.navigate("https://example.com");
  const observation = await session.snapshot();
  // Route observation through the existing Personal-SkyDive policy/evidence broker.
} finally {
  await session.close();
}
```

## Security boundary

- The CDP service endpoint must be loopback-only and is checked before connection.
- Browser navigation and every routed subresource must match one exact configured origin.
Every session requires a live, session-bound browser.read capability grant and a host-provided permission-broker callback. The callback revalidates the grant before CDP preflight/handshake, every navigation, each routed resource and every text snapshot.
- Private/local origins are unconditionally denied by this read-only provider, even if a legacy `allowPrivateOrigins: true` option is supplied. Local application access requires a separate provider and security review.
- `capabilityGrant` is mandatory, session-bound, scoped to `browser.read`, exact-origin and expiry-checked. The `authorizeBrowserRead` host callback is mandatory and revalidated before CDP connection, navigation, each routed resource and every snapshot.
- HTTP redirects to an unapproved origin are blocked by the request router.
- No browser profile, cookie, localStorage, arbitrary JavaScript evaluation, downloads, uploads, clicks, forms, publishing or messaging API is exposed.
- Page text is untrusted evidence and returned with data class C2.
- The package never starts Obscura or chooses a persistent identity. The host owns installation, service lifecycle, profile isolation, user consent and credential storage.
- This is a browser adapter package, not a production-ready or UI-wired Personal-SkyDive capability until the parent permission broker, audit store and OS vault integration are wired and tested.

Run its deterministic adapter tests with `pnpm --filter @personal-skydive/browser-obscura test`.


## Formal capability status

The provider's request/result schemas are under `schemas/v1/`. The CapabilityManifest is `capability-manifests/obscura-browser-readonly.v1.json` and is deliberately PLANNED/UNKNOWN. The native host, permission broker, vault and event store must be implemented before this package becomes a routable capability.
