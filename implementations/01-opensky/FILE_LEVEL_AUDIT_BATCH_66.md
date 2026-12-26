# File-level code audit — Opensky (batch 66, semantic review and ZIP provenance verification)

**Files revisited:** `app/ai.js`, `app/audio.js`, `app/bar-bounds.js`, and `app/browser-commands.js`. These are the four modules identified in the preceding batch. This report upgrades the prior function-map-only pass with source-level walkthroughs, concrete implementation observations, suggested tests, and independent raw-ZIP provenance checks.

## ZIP provenance verification

The source ZIP is `Personal-SkyDive-01-opensky.zip`. For each file, the packaged source was read in full, the generated `PERSONAL SKYDIVE — STATIC FILE AUDIT` header was removed, and the remaining bytes were hashed. Every hash below matches that path's `sha256_before` entry in the archive's `FILE_AUDIT.csv`.

| Source path | Original bytes | Verified SHA-256 |
|---|---:|---|
| `app/ai.js` | 5,492 | `dd0a74a714acd2c4a3e72d4019ca222d325d5a5ba3d4f48b9ec6d2a5ba65018f` |
| `app/audio.js` | 560 | `8364493b7e799c6abf100fd65ca4d45e87aa6df06e790c2bce234ae938a69d31` |
| `app/bar-bounds.js` | 5,345 | `216e9762c0c0f738425e4a58c215edbcfd9dff2ba1a023502404de581547ee33` |
| `app/browser-commands.js` | 3,221 | `e02b2893611c75fdbb5927303c350c21a2d2ccd6b42142519199ac63de15b306` |

This verifies the four underlying source payloads against the archive's recorded original-byte hashes. It does not establish the ZIP's upstream Git commit: the archive has no `.git` metadata.

**GitHub source import in this batch:** `app/ai.js`, `app/audio.js` and `app/browser-commands.js` were added to `implementations/01-opensky/source/app/` from the uploaded annotated source ZIP. The existing `app/bar-bounds.js` was already tracked and was intentionally left unchanged because it contains additional repository-specific explanatory comments. The three new files retain the packaged source and its static audit header; no application logic was modified in this batch.

## 1. `app/ai.js` — provider and model catalogue

**Declarations:** `recognize`, `serviceFor`, `serviceName`, `modelName`, `isLive`, `livePair`.

**How it works**

- `services` stores provider metadata, key-shape regular expressions, connection IDs, model IDs, labels, descriptions and live-mode flags. Providers represented include OpenAI, Google, OpenRouter, Vercel, DeepSeek and TrustedRouter.
- `browsable` identifies provider catalogues available for deeper browsing. `chatModels` is a separate set of ChatGPT plan-backed choices. `known` combines provider models, ChatGPT choices and a local vision model for display-name resolution.
- `recognize(value)` trims the candidate string and tests provider-specific prefixes. A generic `sk-` value that is not distinguishable is returned as an explicit OpenAI/DeepSeek choice instead of silently routing it. This is classification only; it does not validate or authenticate the credential.
- `serviceFor(connection)` finds the first provider with a model using that connection ID. `serviceName` first checks local/special connection labels, then provider metadata, then falls back to ChatGPT.
- `modelName(id)` returns a known human-readable label or the ID itself. `isLive` classifies selected connection IDs. `livePair` returns the first live and first non-live model for the provider, if both exist.
- The CommonJS export is conditional, allowing use in contexts where `module` may not exist.

**Findings and risks**

1. **Key recognition is not key validation.** Prefix matching can accept malformed, revoked, wrong-scope or unrelated credentials. Callers must use the provider's actual authentication/validation path and must not present recognition as proof of validity.
2. **Ambiguous prefixes are handled conservatively.** The `sk-` fallback asks for disambiguation. Keep a regression test for this behavior if provider patterns are changed.
3. **Connection identifiers must remain unique.** `serviceFor` returns the first match; duplicate IDs can shadow a later provider's model and lead to the wrong provider label.
4. **Pair selection assumes catalogue order.** `livePair` returns the first live and first quiet model and does not encode an explicit preferred pair. Adding more models could change the result based on ordering.
5. **The model catalogue is static.** Labels, IDs and claimed capabilities can become stale. This module does not check service availability or current model names.
6. **Credential handling continues beyond this module.** The helper itself does not log or transmit the key, but callers must ensure that key values are not copied into telemetry, diagnostics, exception messages or logs.

**Suggested tests (not executed):** provider regex match/mismatch table; empty and whitespace-padded values; generic `sk-` ambiguity; unique connection lookup; all special `serviceName` mappings; known/unknown model labels; all `isLive` outcomes; `livePair` for zero/one/multiple live and quiet models; require/evaluate with and without CommonJS globals.

## 2. `app/audio.js` — PCM AudioWorklet

**Declaration:** `PCM`, an `AudioWorkletProcessor` subclass registered under the name `pcm`.

**How it works**

- The constructor allocates an `Int16Array(sampleRate / 50)`, i.e. a 20 ms block at the current sample rate, and tracks the next write offset.
- `process(inputs)` reads only the first channel of the first input. Missing input is treated as an empty sequence.
- Samples are clamped to [-1, 1], scaled by 32767, and stored as signed 16-bit PCM.
- Each full block is posted as its underlying `ArrayBuffer`; the offset resets after posting. Returning `true` keeps the processor alive.

**Findings and risks**

1. **Mono-channel assumption:** additional channels are ignored rather than mixed or interleaved. Confirm that the producer always supplies the expected mono layout.
2. **Chunk-size assumption:** `sampleRate / 50` should be an integer for supported sample rates. The code does not validate or round the result.
3. **Partial tail is not flushed:** samples remaining in the final incomplete block are lost when the processor stops unless another part of the system explicitly drains them.
4. **Asymmetric PCM endpoint:** -1 maps to -32767 rather than -32768. This can be intentional, but should match the downstream decoder's convention.
5. **Execution environment:** `AudioWorkletProcessor`, `sampleRate` and `registerProcessor` are browser worklet globals. This file is not a normal Node/Electron-main module.
6. **No explicit backpressure protocol:** message delivery and consumer lifecycle must be handled by the worklet port's surrounding code.

**Suggested tests (not executed):** stub worklet globals; assert registration name; verify clamp and positive/negative sample conversions; exercise multiple input blocks and exact 20 ms framing; verify offsets across uneven blocks; verify missing inputs; document/test tail handling and consumer shutdown.

## 3. `app/bar-bounds.js` — assistant bar geometry and display changes

**Declarations:** `BarBounds`, `trim`, `onlyRoom`, `geometry`, `layout`, `watchDisplays`; exported constant `compact`.

**How it works**

- `compact` defines a 240×42 resting size. `BarBounds` remembers the last rectangle and a center/top anchor so temporary window expansion can preserve the bar's alignment.
- `appeared()` records a monotonic timestamp. `fit()` briefly prefers the previous position just after appearance (to avoid transient X11 coordinates), determines the matching display and falls back to the primary work area when the rectangle is fully outside the matched display.
- `open()` recenters the bar only when it has not been dragged and the reported position still matches the remembered location. `anchor()` exposes the remembered top and center for related sheets.
- `place()` clamps the requested dimensions and position to a work area, updates the anchor on initial placement or movement, and stores the resulting rectangle. The intended width range is 180–480 px, subject to available display width; height leaves a 24 px vertical margin.
- `trim()` uses the native window handle and scale factor to adjust a Windows-specific excess strip. `onlyRoom()` recognizes events that only change work-area space (such as Dock/taskbar changes).
- `geometry()` validates finite display bounds/scale/rotation and serializes them. `layout()` builds a validated display map and returns null when Electron returns invalid geometry or throws.
- `watchDisplays()` accepts only work-area-only changes on non-macOS paths. The macOS path also compares complete before/after display layouts and rejects uncertain geometry changes.

**Findings and risks**

1. **First-appearance input:** during the initial 500 ms, `fit()` may pass `this.last` (which can be undefined) to `getDisplayMatching`. Verify Electron's API contract for this case; otherwise use a primary-display fallback.
2. **Narrow work-area clamp:** `place()` uses a 180 px lower width bound and `Math.min(area.width, 480)` as the upper bound. When the work area is narrower than 180 px, the clamp bounds invert and may yield a rectangle wider than the display.
3. **Very short work-area clamp:** the height upper bound is `area.height - 24`. Tiny work areas can also invert the lower/upper bounds. Make the impossible geometry case explicit.
4. **Width-only resize mismatch:** `trim()` returns early based on height. Since width is also passed to the native resize callback, confirm that a width-only mismatch cannot occur or adjust the predicate.
5. **Invalid display event recovery:** `watchDisplays()` updates its remembered layout before deciding whether to accept an event. A null/invalid intermediate layout can cause later events to be rejected until a valid baseline is rebuilt. This is conservative but needs a recovery test.
6. **Event/display pairing:** `onlyRoom()` trusts its metrics input and does not verify the display identity. That responsibility belongs to the caller.
7. Sentinel IDs (-1 and -10) are explicitly rejected. Keep these exclusions tied to the upstream Electron/platform contract.

**Suggested tests (not executed):** fake-clock appearance-window tests; user-drag and reopen behavior; primary/secondary display placement; negative virtual-desktop coordinates; fractional scale and rotation; tiny work areas; `onlyRoom` malformed/mixed metrics; `layout` exceptions and duplicate/sentinel IDs; macOS event baseline and recovery tests; `trim` width-only/height-only mismatch tests.

## 4. `app/browser-commands.js` — browser command parser and action proposal

**Declarations:** `browserCommand`, `browserProposal`, `browserMessage`.

**How it works**

- Imports `browserURL` for URL normalization/validation; command helpers `local`, `spoken` and `withoutCommandPrefix`; `cost` for action classification; and `cleanName` for control-name normalization.
- `browserCommand(input)` removes the recognized command prefix and trims the value. Unrelated commands return undefined so another handler can process them.
- Browser-prefixed inputs are reserved locally, including malformed/incomplete commands, so they do not fall through to a general model request.
- Short commands first pass through the local command parser. A normal “open browser” remains owned by that parser; “close browser” becomes a close action.
- Explicit `open browser <address>` requests are passed through `browserURL`; invalid targets become an invalid action.
- A scoped form (`browser in <scope> > ...`) supports click, type and select operations. Scope and control labels are cleaned; typed text is limited to 5,000 characters and rejects NUL/carriage-return characters.
- `browserProposal()` builds the proposed step and control context, classifies the cost, marks the action as a browser action requiring user handoff, and retains the abort signal and frame for downstream validation.
- `browserMessage(code)` maps known failure codes to user-facing text and uses a generic refusal for unknown codes.

**Findings and risks**

1. **Bounds are uneven:** the 5,000-character limit applies to text content, not the entire command, scope or control name. Consider explicit bounds for the other fields.
2. **Scope grammar:** `>` separates scope from command and cannot be represented literally without escaping. Document this grammar.
3. **URL trust boundary is elsewhere:** this file calls `browserURL`; it does not itself establish protections for schemes, embedded credentials, localhost/private addresses, redirects or origin changes. Audit the URL helper and browser executor before treating navigation as safe.
4. **Proposal trusts caller:** `browserProposal` assumes the action, coordinates and text were validated by its caller. The simple click/non-click branch is not a substitute for action allowlisting and coordinate bounds.
5. **Frame and abort references:** `signal` and `frame` are carried downstream. Ensure they are not accidentally serialized into logs/IPC and that stale frames are rejected before input is executed.
6. **Input type contract:** `input.trimStart()` assumes a string. Callers should validate input or handle null/non-string values.
7. **Runtime compatibility:** `Object.hasOwn` requires a compatible JavaScript runtime. Keep the Electron/Node target version aligned.

**Suggested tests (not executed):** unrelated commands; open/close; malformed/missing/invalid URL; Unicode and whitespace; scoped/unscoped forms; empty scope/control; click/type/select; empty and overlong text; NUL and carriage returns; malformed browser-prefixed input must remain local; proposal shape and retained signal/frame; known and unknown error messages.

## Batch conclusion

- Four modules received a semantic static walkthrough, issue-oriented review notes and test recommendations. Three previously untracked source files (`ai.js`, `audio.js`, `browser-commands.js`) were imported into GitHub; the already tracked `bar-bounds.js` was preserved without overwrite.
- Raw source bytes for all four files were independently checked against the packaged OpenSky audit catalogue by SHA-256 after removing only the generated header.
- No dependencies were installed and no tests, build, application launch, browser session, microphone, screen capture, provider request, native helper or desktop input operation was executed.
- These are static findings, not runtime safety certification. Model IDs and provider labels in the upstream source were not checked for current availability.
