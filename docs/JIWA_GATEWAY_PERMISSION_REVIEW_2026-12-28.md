# Jiwa — custom gateway and platform permission second review

**Date:** 2026-12-28  
**Upstream:** [AryaBandhu/jiwa](https://github.com/AryaBandhu/jiwa), branch `main`  
**Package version:** 0.9.5

## Review result

**No new confirmed defect promoted.** Live upstream Jiwa retains the parsed custom-gateway policy and root-bound credential behavior. This review also clarifies how its permission states differ from the newer sibling OpenSky v0.9.19 implementation.

## Gateway and credential binding

`app/gateway-url.js::normalizeBaseUrl()` uses `URL.parse()` and rejects invalid values, URL credentials, queries, fragments, whitespace and backslashes. It accepts plain HTTP only for the exact loopback allowlist or private address classes (RFC1918 IPv4, selected ULA/link-local IPv6 and `.local` names); other custom gateways must use HTTPS. It normalizes a pasted `/chat/completions` path to the configured API root.

`app/providers.js` stores a custom API key with the normalized base URL as a prefix. `readKey()` returns it only when the same normalized root still matches, and the settings save path clears the saved custom key and turns off auto-listening when the root changes. `app/connections.js` rejects redirects on key checks and custom server requests so a key isn't forwarded to another authority.

Jiwa's current tree has no `app/proxy.js` equivalent to the new OpenSky system-proxy routing layer. The per-destination proxy behavior and its concurrency test belong to OpenSky v0.9.19, not this Jiwa v0.9.5 review.

## Platform permissions

`app/permissions.js` queries actual macOS Accessibility and ScreenCapture status and maps microphone status to ready/settings/restricted/allow. The macOS `OldAccess` repair is limited to the app's bundle identifier, resets only a known permission category, and runs at most once per category in the current app run; without a valid bundle ID it refuses to call `tccutil` to avoid resetting permissions for every app.

GNOME uses a `test` state for portal-mediated remote interaction. Unsupported non-GNOME Wayland reports `help`; Hyprland and X11 check the expected helper programs. Windows reports input `ready` for standard apps only and explicitly states that elevated windows are protected. Screen and microphone remain `test` states, not permission grants.

The Windows readiness label is a product policy for the ordinary input path, not proof that the process can control an elevated target. A native test should verify standard versus elevated app behavior and confirm that actual microphone capture fails gracefully when Windows privacy settings block it.

## Existing upstream tests inspected

- `test/custom-gateway.test.js`: custom URL parsing, rejecting URL credentials/query/fragment/remote HTTP/hostname lookalikes, root-bound key storage and revocation on root changes.
- `test/connections.test.js`: custom/provider server connection and key checks.
- `test/onboarding.test.js`: platform permission state, provider key isolation and macOS `OldAccess` behavior.
- `test/gnome.test.js`: GNOME Wayland portal selection and display/source matching.

These current upstream tests were inspected but **NOT RUN** in this review. No native Windows/macOS/GNOME/X11/Hyprland session was exercised.

## Current upstream source pins

| File | Blob |
|---|---|
| `package.json` (v0.9.5) | `d47d34598713f536fe103d8c05faa5e7b76b830f` |
| `app/gateway-url.js` | `8a3a65afc2bba24b49eeb53334bdf2e06eb28793` |
| `app/permissions.js` | `9eafeff36fb04635831d41cfead026e9037ead1e` |
| `app/providers.js` | `6881c4dbbf60978ebacdccd2708ba69fd3df79ca` |
| `app/connections.js` | `034980663e8489053b5a6dd2f65a1810cb1cf423` |
| `app/main.js` | `f3de820ee6dffb6ff1b5347e4df894293b323062` |
| `test/custom-gateway.test.js` | `e947566343846f7b02833ea7f48e115b2012e21b` |
| `test/connections.test.js` | `50cdd6a4c563660f74e826c2bad9e9bd79c90352` |
| `test/onboarding.test.js` | `980912212757aea6d9c91dd2bb585298d98c0ae0` |
| `test/gnome.test.js` | `86a261f5e33c740b5fdab6c523852926ece3248d` |

## Disposition

**Positive control; no patch proposed.** Run Jiwa's current Node tests and native desktop integration. Prioritize custom URL/DNS boundary behavior, credential-root changes, macOS TCC repair limits, GNOME portal permission state, and Windows standard-versus-elevated input plus microphone privacy behavior.