# File-level code audit — Opensky (batch 67, browser, TLS and chat modules)

**Selection:** the next four app modules after batch 66: **app/browser/control.js**, **app/browser/index.js**, **app/certificates.js**, and **app/chat-completions.js**. They cover the isolated browser interaction boundary, the Electron browser session and network restrictions, process-level TLS trust configuration, and OpenAI-compatible chat request handling.

## ZIP provenance and source import

The annotated source members were read from Personal-SkyDive-01-opensky.zip. Removing only the generated PERSONAL SKYDIVE — STATIC FILE AUDIT comment header yields the original bytes recorded in the Opensky FILE_AUDIT.csv. All four SHA-256 values below match exactly.

| Source path | Original bytes | Verified original SHA-256 | Upstream source reference |
|---|---:|---|---|
| app/browser/control.js | 13,056 | 48a00e7c6f2fab0dccfaad86ca0b2b89c71067690c197544624bd53ca63e016f | saadkamal/opensky v0.9.16 |
| app/browser/index.js | 13,409 | cbe2db3dccb96c0859030c5a3f98dd59c80cbbb1a0d2afbb9daba7e3712acc4f | saadkamal/opensky v0.9.16 |
| app/certificates.js | 879 | b341ef49d6d1ae163d3b9f939603084bbd523caceedad57285b595f158bbaf4b | saadkamal/opensky v0.9.16 |
| app/chat-completions.js | 13,839 | 3d686b0ca417dfe444ec853b20fdf8e4b3fc4534b4338a9463712af4c81c71df | saadkamal/opensky c32dcb3945b7e6bfa8bddec2febcec54938d8334 |

The first three files match the v0.9.16 tag. The ZIP's chat-completions.js does not match that tag, so it was matched against upstream commit c32dcb3 from 25 December 2026, where its source bytes match the ZIP catalogue. The GitHub imports use the verified upstream code body and add only a short, non-executable Personal-SkyDive audit header. No application logic was rewritten.

## 1. app/browser/control.js — isolated DOM target discovery and commit

### Implementation walkthrough

- locate(action, name, origin, scope, choice) runs inside a Chromium isolated world. It normalizes labels and optional scope text and searches only the active page DOM. It does not return or serialize a DOM node to the host process.
- The selector set is action-specific: text fields for type, select elements for selection, and visible interactive elements for click. Candidate discovery is bounded (at most 2,000 matching nodes); labelled group/scope discovery also has a size bound.
- Label resolution considers explicit ARIA names and references, associated form labels, and safe visible text/placeholder sources. The text walker excludes values from fields and other page-data containers, and excludes hidden/script/style content.
- Target-kind checks reject password or credential-like entry fields, contenteditable/inert/hidden controls, unsafe autocomplete patterns, and links that would leave the current origin or use download/target escape attributes. Clickable form controls are classified separately from ordinary text inputs.
- A scope must resolve unambiguously. The control must be visible, enabled, inside the viewport, have a meaningful hit target, and have a center hit-test that resolves back to the intended control. A second match is treated as ambiguous rather than arbitrarily choosing one.
- The active modal root, focused element, current origin, and target identity/state are retained as local interaction context. Keyboard, pointer, wheel, input, change, scroll, paste, drop and page-hide events invalidate the saved target; a mutation observer invalidates it after DOM changes.
- ready() waits for repeated frames and requires the same control, scope, option and state to remain stable. The observer and event listeners are attached only for the short-lived control session and are released on completion or timeout.
- commit(text, until) revalidates the saved target and deadline immediately before action. Clicks use the browser element click method. Select operations verify the requested option and dispatch input/change events. Text entry uses the native value setter and an input event after checking maximum length and line-break constraints. Checkbox/radio state is checked after the action rather than assumed.

### Findings and risks

1. **The safety boundary is multi-layered.** This module performs DOM discovery and retains node references in the isolated world; the main process receives descriptive metadata and preview geometry. Keep that separation intact. Do not move node references or page-controlled values into IPC or logs.
2. **Label matching is intentionally conservative.** Duplicate labels, missing labels, a changed modal root, unstable layout, hidden controls and target replacement resolve to refusal/ambiguity instead of a best guess. These refusals are part of the product's safety contract; do not relax them simply to improve command success rate.
3. **Staleness depends on both events and mutations.** Review regression coverage whenever new interaction types are added. A page can mutate without a standard input event, while a user can move focus or change the viewport without replacing the node.
4. **The commit deadline is short.** The control commit window is 500 ms. The caller must preserve this boundary and must not queue arbitrary work between final revalidation and the page action.
5. **Text editing uses input events, not a full human keyboard sequence.** Site behavior that depends on keydown/keyup, composition or framework-specific editor APIs may not behave exactly like manual typing. The intended contract is a constrained value update; test compatibility in the synthetic browser fixture rather than adding broad event simulation.

### Suggested tests (source inspected, not executed)

- Exact, normalized and ambiguous labels; explicit and nested scopes; hidden and disabled controls; duplicate controls; password, token, payment and verification fields; contenteditable fields; downloads, external links and target-frame links.
- Target replacement, modal changes, same-origin navigation, focus loss, page hiding, scroll/resize and DOM mutation between locate and commit.
- Readiness stability over successive animation frames and observer cleanup after success, refusal, abort and the 30-second guard.
- Checkbox/radio state confirmation, select option identity and disabled options, input maximum length, newline rejection and empty text.

## 2. app/browser/index.js — hardened ephemeral Chromium session

### Implementation walkthrough

- browserURL(raw) accepts only explicit HTTPS URLs, rejects non-string/oversized/control-or-whitespace-containing values and rejects embedded credentials. sameOrigin is used for navigation and request boundaries.
- windowFor allocates a fresh non-persistent session partition with caching disabled. Permission check/request, device permission and display-media permission handlers deny access; downloads, popups, login/client-certificate prompts and Bluetooth prompts are blocked or cancelled.
- The BrowserWindow is hidden until navigation succeeds, has no preload, and enables sandbox/context isolation/web security while disabling Node integration, worker/subframe Node integration, webview, devtools and drag/drop navigation.
- The network/request policy cancels subframes and non-same-origin requests, applies a restrictive CSP while preserving a site's own policy, and blocks navigation/redirects that leave the chosen origin. If an origin-changing navigation completes, the window is destroyed.
- Closing the window cancels the active operation, closes session connections and clears session data. A single active browser tab and one pending operation are enforced.
- The action runner has a 30-second deadline and propagates cancellation. Before locating or committing a control it checks that the same tab/window still exists, is visible/not minimized/not loading, the URL remains unchanged and the browser origin is still the originally approved origin.
- It uses the debugger only for the temporary frame-tree/isolated-world call, detaches it on cleanup, captures a small cropped preview for the approval UI, and asks the approval callback before the final isolated-world commit.

### Findings and risks

1. **Explicit HTTPS is not the same as public-Internet-only.** browserURL does not itself reject loopback, private-network or link-local hostnames/IP addresses. The command must be explicitly requested and any page action still requires review, but opening an HTTPS local admin panel is possible. Decide and document whether local/private HTTPS destinations are an intended capability; if not, add a destination policy and regression tests for IPv4, IPv6, DNS rebinding and redirects.
2. **Same-origin filtering is a deliberate usability/security trade-off.** It blocks ordinary cross-origin scripts, API calls, frames and navigation after the first origin is selected. Some otherwise legitimate modern websites will not function. Keep this restrictive default unless there is a separately reviewed, narrowly scoped exception mechanism.
3. **The temporary debugger connection is privileged.** The code attaches only for the reviewed control action and detaches in cleanup. Do not add persistent debugger access, a general page-script API or a route for model-provided JavaScript.
4. **Permission denials are broad.** Camera, microphone, display capture, Bluetooth and device permissions are not granted through this window. This is safer by default, but any future feature requiring them must define a distinct permission/review model.
5. **Session cleanup is security-relevant.** Preserve clearing connections and session data when the tab closes, including during rejected navigation, timeouts and aborted operations.

### Suggested tests (source inspected, not executed)

- HTTPS normalization; reject HTTP, file/data/javascript URLs, credentials, whitespace, control characters and long URLs; add an explicit test for localhost and private-network targets to lock down the intended policy.
- Non-persistent partition, no preload/host bridge, sandbox and context isolation, denied permissions, denied popup/download/Bluetooth/client-cert prompts, CSP merge, no subframes and cross-origin resource cancellation.
- Same-origin redirects, cross-origin navigation, renderer termination, timeout and abort, stale URL/window, hidden/minimized/loading state, debugger already attached, review refusal and cleanup on every failure.
- Browser smoke fixture cases for duplicate/hidden/disabled controls, sensitive input refusal, preview failure, cancellation, changed page, stale target and a single approved commit.

## 3. app/certificates.js — operating-system CA integration

### Implementation walkthrough

- trustSystem({ read, use }) reads the current Node default CA list and the operating-system CA list, merges them without duplicate PEM entries, and calls the default-certificate setter only when it has new entries.
- It returns the number of added certificates. On an unsupported API or read/parse/set failure, it emits a fixed warning and returns zero rather than propagating a certificate path or internal exception.
- The helper is called early by the Electron main process and CLI startup so subsequent TLS requests can use the merged trust list.

### Findings and risks

1. **Declared Node minimum is below the API requirement.** The upstream package.json declares Node >=22.13.0. Node documents tls.getCACertificates() as added in v22.15.0 and tls.setDefaultCACertificates() as added in v22.19.0. Therefore, on versions from 22.13 through 22.18 supported by the manifest, the setter is unavailable; trustSystem catches the failure and the system CA merge does not take effect. The audit runtime was Node v22.16.0, where the read API existed but the setter did not. Either raise the supported minimum to Node 22.19 or feature-detect both APIs and report this feature as unavailable. Reference: https://nodejs.org/download/release/latest-v22.x/docs/api/tls.html
2. **Trust changes are process-wide.** Adding OS roots broadens TLS trust for every later TLS client in this Node thread, not only one provider. This may be necessary for enterprise proxies/custom OS trust, but it should be documented as deliberate system-trust integration.
3. **A zero return is ambiguous.** It can mean there were no additional system roots, the API was unavailable, or reading/setting failed. The fixed warning helps, but callers cannot distinguish these cases programmatically. Consider a structured status in a future implementation change.
4. **Call order matters.** Node documents that default CA changes affect subsequent TLS connections and do not update already-cached HTTPS agents. Keep the call before provider/network clients are initialized.

### Suggested tests (source inspected, not executed)

- Existing default roots retained, duplicate system roots removed, new system roots added exactly once, no-op when identical, and safe warning when a source or setter throws.
- Feature-detection on Node 22.13, 22.15, 22.18 and 22.19; assert the chosen fallback/status for each.
- Generated local CA/site certificate integration for HTTPS and WSS, while rejecting an unrelated CA. The existing test creates certificates with OpenSSL and skips when OpenSSL is unavailable.

## 4. app/chat-completions.js — OpenAI-compatible chat request lifecycle

### Implementation walkthrough

- The ChatCompletions base class handles configured OpenAI-compatible gateways (including provider subclasses), request payload construction, preferences/system instructions, screen context, conversation history and optional local speech transcription/commands.
- Requests use the configured API root/model and bearer credential only when configured. Redirects are rejected rather than forwarding credentials to a redirected host; the request has a bounded timeout and an AbortController so Stop/close can interrupt pending network work.
- Response handling validates HTTP status, JSON shape and streamed completion/tool-call payloads. Fixed user-facing errors are used for known DNS, connection, TLS, malformed-response and truncated-response conditions; raw provider payloads and internal exception messages are not surfaced as user-facing text.
- Tool calls are parsed and validated before dispatch. Unknown tools, malformed JSON/arguments, repeated/duplicate tool IDs and unsupported tool requests are refused. At most one desktop action from a multi-call response is run before the next screen is evaluated; the model is told that remaining actions were not sent.
- Conversation history and reasoning metadata are preserved for continuation/correction, but the history is bounded. interrupt and close cancel active work and reset request state so a late response should not continue a closed interaction.

### Findings and risks

1. **Custom API roots are a credential boundary.** The bearer token is attached to the configured endpoint. Redirect rejection is good; keep endpoint normalization and credential clearing tied to explicit destination changes. Do not silently follow redirects or log headers/body payloads.
2. **Error sanitization should remain allowlisted.** The fixed error messages intentionally avoid reflecting arbitrary server content, internal paths and raw transport errors. New error branches should not fall back to returning provider response bodies.
3. **Single-action-per-screen is an important control invariant.** Do not execute every tool call in a single provider response without another screenshot/review cycle. This slows some multi-step plans but limits stale-target and cascading-action risk.
4. **Repeat caps are a safety/UX trade-off.** The repetition checks stop loops of repeated actions/text, but repetitive legitimate tasks (calendar navigation, filling repeated cells) need careful tests and explicit caps. Do not remove the cap without a replacement loop detector.
5. **Interrupt/close races need regression coverage.** A cancelled fetch may resolve/reject after a correction request starts. Ensure the old request cannot update the new request's history or dispatch late tool actions.
6. **History and reasoning persistence deserve privacy review.** The history is bounded, but reasoning metadata and earlier user content can be replayed into subsequent API requests. Keep it scoped to the intended conversation and avoid storing credentials or sensitive page content.

### Suggested tests (source inspected, not executed)

- Empty, null, non-JSON and truncated provider responses; HTTP error statuses; redirects; timeout; DNS/TLS/refused errors; abort and close races; no raw provider error or secret text in UI errors.
- Valid and invalid tool argument JSON, wrong types, unknown tools, duplicates, several tool calls in one response, unsupported operations, repeated action loops and reset after Stop/close.
- Verify request endpoint/model, authorization behavior, redirect rejection, screen/image message continuity and bounded history/reasoning replay.

## Batch conclusion

- Four modules received source walkthroughs, implementation-risk analysis and test recommendations.
- The original source body for each module matches its ZIP sha256_before value exactly. The imported copies add only a non-executable batch/source/hash header; application logic is unchanged.
- The existing browser and chat tests plus certificate tests were inspected as source. They were not executed. The browser smoke fixture was inspected but no Electron/Chromium session was launched.
- node --check passed for all four original annotated ZIP source files. No dependency install, build, TLS network test, app launch, desktop input or provider request was run.
- These are static findings, not a runtime safety certification.