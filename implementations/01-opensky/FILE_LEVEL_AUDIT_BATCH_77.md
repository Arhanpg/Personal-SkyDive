# File-level code audit — Opensky (batch 77, speech, troubleshooting, Whisper and Vercel)

**Files reviewed:** `app/speech.js`, `app/trouble.js`, `app/whisper.js` and `app/vercel.js`. Full source, provider call paths and focused regression tests were inspected.

## ZIP provenance

All archived file bodies match their manifest original byte counts and SHA-256 digests and the exact upstream Git blobs at `saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e`.

| File | Original bytes | SHA-256 |
|---|---:|---|
| `app/speech.js` | 13,383 | `c751c233dfcdd01611affcf779f0c12a2fbe88520387f6726bd78a49c4c8751d` |
| `app/trouble.js` | 8,712 | `30907fbf1cbc7625626c2b973bb7aaf173995ceb1ee1ec1e3f710bb0502675e1` |
| `app/whisper.js` | 6,908 | `70b3596ad6f5ad60e8ab70c7366aeed9c17b4035d2bce23ef2999435c985c1d2` |
| `app/vercel.js` | 2,072 | `efea1742629fa79f01e2bfc99b15da10e20d23b8011576a2e25ec4c2ff9f35b6` |

Only non-executable audit headers were added to the imported source files.

## 1. `app/speech.js` — voice activity and local transcription state machine

**Declarations:** `wave`, `power`, `isLoud`, `Room`, `noTranscript`, timing constants, `clipState` and class `Speech`.

- Accepts exact-size PCM16 blocks at the selected native sample rate and constructs a WAV data URL for the local recognizer.
- The room-noise estimator uses the quieter samples from a rolling three-second window. Onset, pause, short-noise and extended-utterance rules avoid treating a fan or a brief key click as a completed spoken command.
- A speech clip is capped at 1,500 × 20 ms blocks (30 seconds). Partial transcription is optional, local-only and abortable; early previews are skipped when inference is too slow or the utterance grows too long.
- A pending recognition request is transferred to the submitted turn without losing Stop/cancellation authority. A late or unrecognized utterance is not treated as an executable command.

**Finding — Low:** `wave()` relies on the caller-provided input being a Buffer-compatible PCM payload of the declared rate. The normal renderer enforces frame lengths and rate, but the helper itself does not cap data-URL encoded size. Keep the 30-second limit enforced at the `Speech.push()` boundary if new direct callers are introduced.

## 2. `app/trouble.js` — safe error classification and recovery prompts

**Declarations:** fixed action descriptors, `googleLocationError`, `kind`, `trouble`, `unanswered` and `unsure`.

- Maps technical error categories to human guidance for unsupported model output, impossible actions, missing screen data, microphone/access problems, provider quota/key issues, offline state and local model trouble.
- Uses fixed action IDs (retry, settings, permission/setup, carry on or dismiss) so the UI does not infer an IPC action from arbitrary provider text.
- Cancellation/uncertainty prompts distinguish effects such as send, pay, delete, move or record and explicitly state when no action was sent.

**Finding — Medium boundary dependency:** the `other` category displays the supplied message after translation. That is useful for local errors, but callers must continue to redact API keys, bearer strings, query-string credentials, raw WebSocket URLs and private path data before calling `trouble()`. Provider transport modules currently use safe error text; retain that as a tested contract.

## 3. `app/whisper.js` — packaged local speech-server lifecycle

**Declarations:** `model`, `modelDigest`, `programs`, `forArm`, `files`, `illegalInstruction`, `freePort`, `PackagedServer` and `WhisperServer`.

- Selects packaged Whisper binaries by OS/architecture, including compatible ARM translation fallback. The expected model name and digest are fixed in the application source.
- Starts the child process on loopback with a random 128-bit URL path, a private working directory and fixed arguments. The child exits when the parent closes stdin; app shutdown explicitly ends/kills it.
- Polls a loopback health endpoint within a configured deadline, then warms the model with a synthetic silence clip before reporting readiness. The local service returns an ephemeral endpoint to the caller.
- The launch promise is shared so concurrent callers do not create parallel servers. Failed/illegal-instruction launch can try the compatible executable; timeout stops further attempts.

**Finding — Low, port reservation race:** `freePort()` binds port 0, reads the assigned port, closes its temporary server and then spawns the child on that port. Another local process could claim the port in the short interval before Whisper binds it. The random URL path and successful health/warm-up check prevent the wrong service from being treated as ready, but holding the reservation through child startup (or retrying a detected bind collision) would remove the race.

**Additional hardening:** health response JSON is not byte-capped. The caller connects only to the just-spawned localhost process and waits under a deadline, so the exposure is narrow.

## 4. `app/vercel.js` — Vercel AI Gateway and custom gateway adapter

- Retrieves Vercel's model catalogue from a fixed HTTPS endpoint, rejects redirects and times out after eight seconds.
- Filters for models that can accept images, return text and support tool use; batch-only models are excluded.
- `WhisperGateway` centralizes local speech transcription and built-in command completion. `CustomGateway` normalizes the configured root and chooses the correct Chat Completions path, including Azure resource roots.

**Finding — Medium:** as with `openrouter.js`, `gatewayModels()` destructures `data` from `response.json()` and filters it without checking the envelope is an array or limiting the response size. Validate the envelope and cap bytes/count before filtering.

**Related modules inspected:** `app/chat-completions.js`, `app/chat-stream.js`, `app/complete.js`, `app/local-services.js`, `app/gateway-url.js` and `app/providers.js`.

## Verification

- All four archive source SHA-256 values, byte counts and upstream Git blob identities match.
- `node --check` passed for all four modules.
- Focused tests passed **93**, with **1 skipped**, across `test/whisper.test.js`, `test/whisper-download.test.js`, `test/vercel.test.js`, `test/action-outcomes.test.js`, `test/typed-command.test.js` and `test/windows-extended-keys.test.js`.
- The skip was an OS/platform-specific screen-settings case. The test harness used inert resolution-only package markers for `electron` and `koffi`; individual tests injected their own mocks. No native helper, actual Whisper executable, microphone or public provider was started.

## Batch conclusion

Four exact source modules were imported. Important review items are preserving redaction before rendering fallback errors, removing the short ephemeral-port reservation race, and bounding model-catalogue responses consistently across OpenRouter and Vercel.
