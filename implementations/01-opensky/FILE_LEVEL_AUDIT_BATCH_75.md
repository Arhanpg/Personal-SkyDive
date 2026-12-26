# File-level code audit — Opensky (batch 75, local model, clipboard, OCR and OpenRouter)

**Files reviewed:** `app/on-device.js`, `app/openrouter.js`, `app/paste.js` and `app/pointing.js`. Full source bodies were inspected with their call sites and focused tests.

## ZIP provenance

Each body below was extracted from the ZIP after removing only its generated static-audit header and was matched against the file manifest's original byte count and SHA-256. Its Git blob SHA-1 also matches upstream `saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e`.

| File | Original bytes | SHA-256 |
|---|---:|---|
| `app/on-device.js` | 5,833 | `30b2c9d32aaf78868a2cf697680811741bf8ae16709ab2d14cbfaf13e0ffa20e` |
| `app/openrouter.js` | 1,586 | `5d4d15e2df28061485e4a5506a2c88273aff0a4fed9697260c555dac21fd0086` |
| `app/paste.js` | 4,082 | `ef32a0bcc86ee74f988250c67fdad309abc95e590056df4b49c42dcf32e46dc1` |
| `app/pointing.js` | 7,867 | `f4e74121abae0a42dfce9b30923af4af96b1a18eecb00c6598a4e260e9a11908` |

The imported code bodies are exact archive/upstream matches; only non-executable audit headers were added.

## 1. `app/on-device.js` — private model download and local server

**Declarations:** packaged model/program constants, `needs`, `ModelServer`, and `OnDevice` download/status/cancel/start/close methods.

- Selects a platform-compatible local llama-server binary and pinned model/projector payloads. Download records include explicit lengths and digest values.
- The server is spawned with offline/no-web UI arguments, binds to `127.0.0.1`, and uses an ephemeral port. Readiness is checked before reporting the local model as available.
- Installation/status operations distinguish RAM, disk capacity, completed bytes, partial downloads, verification, cancellation and server readiness. The UI receives state/progress rather than raw model bytes.
- The code depends on the shared `download.js` implementation for resumable download and digest verification.

**Finding — High, inherited integrity gap:** `OnDevice` checks local model/projector presence and size when reporting completeness. The shared downloader also has a size-only fast path for an existing final file, returning it without re-hashing. A same-size corrupted/replaced cache can therefore be credited as already downloaded and can bypass the pinned digest check. Recommended fix: validate the SHA-256 of every existing final model/binary before marking it complete or reusing it; delete and redownload mismatches. This is the same root issue recorded in batch 70's `download.js` review.

**Additional finding — low:** the local server startup can wait for a health response, but a health endpoint that returns a very large JSON body is not explicitly size-limited. It is local-only and the process is the shipped binary, so risk is limited; a small response ceiling would harden the local IPC boundary.

**Call sites inspected:** setup UI, `app/main.js`, `app/whisper.js`, `app/download.js`, local service and voice integration.

## 2. `app/openrouter.js` — OpenRouter model catalogue/adapters

- Fetches the OpenRouter model catalogue over HTTPS, rejects redirects, and applies an eight-second deadline.
- Filters out models that do not satisfy the shared provider rules for voice, image input, text output and tool support.
- Exposes one gateway adapter for direct audio and another for local Whisper transcription.

**Finding — Medium:** the catalogue path destructures `data` from JSON and forwards it to the shared router-model filtering without first checking that it is an array or bounding its size. A malformed 200 response causes a generic exception; an unexpectedly large catalogue consumes avoidable memory/CPU. Validate the envelope and cap both bytes and entry count before mapping. The endpoint is unauthenticated; no API key is sent in this catalogue request.

## 3. `app/paste.js` — clipboard transaction and restoration

- Captures clipboard formats and contents before replacing them, with bounded reads and a timeout.
- Adds a per-operation random ownership marker, sends the paste action, and restores saved contents only if the clipboard still carries the marker owned by this operation.
- Preserves non-bookkeeping clipboard formats and handles both the normal clipboard and selection clipboard. A newer copy made by the user is not overwritten by cleanup.

**Finding:** no significant defect identified in the reviewed implementation. Retain the marker/ownership check around restoration; restoring unconditionally after a paste would clobber the user's next copy operation.

**Tests inspected/executed:** `test/paste.test.js` exercises formats, read timeouts, clipboard changes during the operation and restoration behavior.

## 4. `app/pointing.js` — OCR worker pool and unique target matching

- Decodes an image frame, enforces a four-megapixel ceiling, and delegates OCR to a worker-thread pool.
- Worker requests are identified, queued and serialized. A stalled active worker is terminated after a 700 ms deadline; abort and close paths clear pending jobs and discard late results.
- Label matching requires a unique, sufficiently confident word sequence within image bounds. OCR returns a candidate label/point; it is not an action dispatcher.

**Finding — Low, boundary hardening:** the four-megapixel check occurs after `nativeImage` has decoded the encoded image. Normal input is a locally captured screenshot and caller-controlled dimensions are checked, but a future new entry point should also impose a maximum encoded-frame size before native decoding.

**Tests inspected/executed:** `test/pointing-pool.test.js` covers worker reuse, queue ownership, deadline, abort, worker termination and cleanup.

## Verification

- All four ZIP payload hashes/byte counts and Git blob identities match.
- `node --check` passed for these four modules.
- Focused tests passed **125/125**: 57 tests across paste/OCR/download/setup cases and 68 onboarding/early-transcription tests.
- The first onboarding run exposed a test-harness omission: `docs/local.md` was absent from the temporary extraction. The file was then extracted from the archive and all 68 onboarding/early-transcription tests passed. No application change was made to accommodate the fixture.
- Provider responses, local services, downloads and clipboard behavior were mocked or simulated. No public API, model download, screen capture or native desktop input was performed.

## Batch conclusion

Four exact source modules were imported. The main high-impact finding is the inherited cached-model integrity gap: a size match alone is not sufficient evidence that a pinned model or binary is intact. The OpenRouter catalogue should also validate and bound its remote response before parsing.
