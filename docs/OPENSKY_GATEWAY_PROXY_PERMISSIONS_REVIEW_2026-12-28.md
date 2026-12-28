# OpenSky — custom gateway, proxy and permission second review

**Date:** 2026-12-28  
**Upstream:** [saadkamal/opensky](https://github.com/saadkamal/opensky), branch `main`  
**Package version:** 0.9.19

## Review result

**No new confirmed defect promoted.** A current-upstream cross-file review confirms that URL validation, provider-key binding, connection requests and proxy routing use the same normalized custom-gateway root and that the permission layer differentiates the major supported desktop environments.

## Custom gateway and credential binding

`app/gateway-url.js::normalizeBaseUrl()` uses the WHATWG URL parser and rejects missing/invalid URLs, credentials, queries, fragments, whitespace and backslashes. Plain HTTP is allowed only for exact loopback names (`localhost`, `127.0.0.1`, `[::1]`) or the private address classes encoded by the source: RFC1918 IPv4, ULA/link-local IPv6 and single-label `.local` hostnames. Other remote gateway URLs must use HTTPS. It also removes a pasted `/chat/completions` suffix without duplicating it.

`app/providers.js` stores the custom secret with the normalized root as a prefix. `readKey()` returns it only when the current root matches that prefix; changing the root clears the saved key and turns off auto-listening. `customEnvRoot()` applies the same normalizer to `OPENSKY_CUSTOM_BASE_URL`; a custom environment key is active only when that root matches the configured root. The custom settings UI and request path use the same `customBaseUrl` value.

`app/connections.js` sets `redirect: "error"` for key verification and custom server requests. This prevents a configured key from being forwarded by a redirect to another authority. The credentials API exposes only saved/env metadata, not the key value. Provider environment variables are captured explicitly and credential-like variables are removed from the environment passed to helper programs.

## Proxy behavior

`app/proxy.js` resolves the system route per destination and changes the global HTTPS proxy only when its answer changes. A two-second timeout or failed resolution leaves current settings unchanged. Its wrapped fetch waits for the destination-specific proxy answer immediately before starting that request. The proxy tests explicitly send two destinations concurrently and assert that one can use the proxy while the other goes direct. Local loopback is excluded, plaintext HTTP is sent directly rather than through an untrusted proxy, and WebSocket/live connections use a proxy-aware socket.

## Platform permissions

`app/permissions.js` distinguishes the OS paths: macOS queries actual Accessibility and ScreenCapture status; GNOME uses a `test` state for its portal-mediated permission; unsupported non-GNOME Wayland is `help`; Hyprland and X11 inspect the required helper programs; Windows reports standard-app input as ready but explicitly says elevated windows are protected, and screen capture remains `test`. The onboarding tests cover these states and the GNOME test file exercises portal/display selection.

## Existing upstream tests inspected

- `test/custom-gateway.test.js`: accepted HTTPS/private HTTP roots; rejects URL credentials, queries/fragments, remote HTTP and hostname lookalikes; key binding to exact roots; revocation on root changes; Azure route normalization.
- `test/proxy.test.js`: proxy response parsing, local bypass, timeout/failure behavior, concurrent destinations and WebSocket routing.
- `test/onboarding.test.js`: OS permission states, provider key isolation and storage handling.
- `test/gnome.test.js`: portal use only for GNOME Wayland and screen/display-source matching.

These live upstream tests were inspected but **NOT RUN** in this review. No native Electron/macOS/Windows/GNOME/Hyprland/X11 session was exercised.

## Current upstream source pins

| File | Blob |
|---|---|
| `package.json` (v0.9.19) | `ec15bde9b2cf42881f12aeec8d388a01f51b6c82` |
| `app/gateway-url.js` | `8a3a65afc2bba24b49eeb53334bdf2e06eb28793` |
| `app/proxy.js` | `573cee683547493bfb64242f38e96dc6bab8f717` |
| `app/permissions.js` | `97b49aa4ef40bd4462302a78f7d3bf8f5b118c98` |
| `app/providers.js` | `a1382081bcf3fe303ca08a776fae32a8871dbfa4` |
| `app/connections.js` | `4048a5c9f1f1974e9110d111da5c41a8ca77b7c1` |
| `app/main.js` | `2c98a8a6a952cf6dad04c0a100801c3164c08841` |
| `test/custom-gateway.test.js` | `9c5bd284fb8b99f0cacf96bd88a2cf568253bf9a` |
| `test/proxy.test.js` | `367d22180b07fb034af0de8fb807e50fe73a2d96` |
| `test/onboarding.test.js` | `abf3e5e086020bf7f95ec423ffb25e09bea76634` |
| `test/gnome.test.js` | `7e873f0ea79aced63cd410a495c67c2689c5d0c3` |

## Disposition

**Positive control; no patch proposed.** Run the current `npm test` and Electron integration on the supported platforms. Prioritize DNS/adapter changes for private custom roots, redirect refusal, environment/saved-key root binding, and real permission-state transitions. Keep the `test` or `help` state when platform capabilities cannot be verified.