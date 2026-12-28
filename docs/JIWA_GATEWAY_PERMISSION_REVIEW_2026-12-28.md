# Jiwa — custom gateway, platform permissions and action-guard second review

**Date:** 2026-12-28  
**Upstream:** [AryaBandhu/jiwa](https://github.com/AryaBandhu/jiwa), branch `main`  
**Package version:** 0.9.5

## Review result

**No new confirmed defect promoted.** Live upstream Jiwa retains the parsed custom-gateway policy, root-bound credential behavior and a multi-layer action guard. This review also clarifies how its permission states differ from the newer sibling OpenSky v0.9.19 implementation.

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

## Action approval, irreversible operations and secret handling — second cross-file review

The current live upstream source was also followed through the actual dispatch path, not just the policy helpers.

### Guard and dispatch lifecycle

- The main desktop dispatcher calls `Guard.before()` for eligible input steps and then `Guard.after()` to verify the visible result. Stop/cancel calls the guard reset path, aborts the active controller, invalidates the current observation and increments the task epoch.
- Each approval is tied to the exact active app, foreground window, accessibility target and captured frame. After the approval UI returns, the guard checks cancellation, waits briefly, checks the active app/window again and revalidates the frame/target before allowing dispatch.
- A target that changes after approval is rejected rather than silently retargeted. A failed or uncertain native press is not retried as a pointer click. A no-effect click is marked unverified and the same input cannot be repeated while the screen remains unchanged.
- The send path takes a fresh baseline before the submission, checks the approved draft/window, and requires fresh post-action evidence rather than counting an older receipt.

### Intent, review modes and irreversible consequences

`controls/policy.js` lists send, pay, delete, upload, grant and run as consequential classes. A request-scoped intent decision must explicitly allow them; absent scope or a refusal blocks the step and tells the model not to find another route for the same request. A model-provided effect can add a risk, but locally detected risks from the control/app/key are independently checked and are not removed by the model's effect.

Jiwa's default review level is `never` (hands-free), which is an explicit product design. In that mode an explicitly requested delete that goes to Trash/Bin may proceed without a separate prompt; permanent deletion and other irreversible consequences still ask. Users can select the stricter `all` mode or other review levels. The README warns that detection can fail and tells users to type passwords and verification codes themselves.

### Secret handling

`controls/secrets.js` detects password/code/OTP/PIN/card/Aadhaar/PAN values and hands them back to the user rather than typing them. `Guard.before()` also asks the native accessibility layer whether the focused control is a secure field and hands it back if so. The secret is not repeated in the model-facing recovery instruction.

### Regression coverage inspected

`test/control-guard.test.js` has focused cases for app/window/target binding, preventing approvals from being created by model text, fresh draft/receipt checks, unverified-click no-repeat, changed target rejection, no pointer retry after a native press failure, Stop during approval/verification, timeout cancellation and sensitive workflow review overrides. The current tests were inspected but **NOT RUN**. The historical 550/550 result elsewhere in this ten-project report applies to the captured LocalDive snapshot, not Jiwa.

**No new confirmed defect promoted.** The current implementation depends in part on control names, app identity, keyboard context and heuristic consequence detection. Run the native UI test matrix for standard/elevated Windows windows and secure input fields; test irreversible actions on unfamiliar/unlabelled controls; verify refusal and explicit scope across multi-step tasks; and retain `reviewMode: all` for users who require a prompt on every action.
