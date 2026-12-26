# File-level code audit — Opensky (batch 72, OCR worker, local services and login startup)

**Files reviewed:** `app/label-worker.js`, `app/label.js`, `app/local-services.js` and `app/login.js`.

## ZIP provenance

| Source | Bytes | ZIP SHA-256 |
|---|---:|---|
| `app/label-worker.js` | 3,753 | `febdb4d1a6582be79ade3e11d397b9624021f57abb84513a2c0dba590c289428` |
| `app/label.js` | 1,943 | `e4315cc9f590350ac424d0f1bf5e61bb6ad17d0b27da5045243cd95b14f68979` |
| `app/local-services.js` | 14,677 | `d7a4c6afebb6ef1d81d1ecdceac59f87e2fc47d0d352d90c70ec8530a98a15ff` |
| `app/login.js` | 7,480 | `849d53e843ffa5155d82b5d328b52f1b68eed9803fad9035fa0d5bfb0407b636` |

All four archive payloads match the manifest byte counts and SHA-256 digests. Their Git blob SHA-1 values also match the upstream `saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e` file blobs exactly. Only non-executable audit headers were added.

## 1. `app/label-worker.js` — OCR worker and local Tesseract lifecycle

**Declarations:** `mask`, `createEngine`, `getEngine`, `resetEngine`, `run` and `handle`.

- The worker imports local Tesseract WASM and pinned English traineddata; it does not download the OCR engine/model at runtime.
- `mask()` converts native BGRA pixels to grayscale, builds a summed-area table and applies a local contrast test to isolate bright text from darker/color surfaces.
- `getEngine()` coalesces model initialization into one promise and reuses the engine. `run()` clears the OCR image after each job and destroys/recreates the engine after recognition failures.
- Worker messages are serialized through a promise queue. OCR results are returned to the caller and are not executable commands by themselves.

**Input bound and caller relationship:** `app/pointing.js` checks image geometry and rejects frames above four megapixels before creating/posting work to this worker. The worker is still a local IPC boundary and should retain caller-side dimension checks if reused through a different entry point.

**Finding — low: direct exported helper concurrency is less strict than the worker queue.** Normal worker messages are serialized, but `run()` and `getEngine()` are exported for tests/other callers. Concurrent direct calls can share the same mutable Tesseract instance. Preserve serialization at the public call boundary if new direct callers are added.

## 2. `app/label.js` — label and caption layout

**Declarations:** `inside`, `bubble`, `pointer`, `placeLabel`, `placeCaption`.

- Dynamic text is written using `textContent`; direction is set to `auto` for multilingual labels.
- The pointer graphic is a fixed SVG path; the Windows viewBox variant aligns the stroked peak with the native pointer target.
- Labels are placed above or below their target depending on viewport space; captions are placed under the marked item or above it when necessary.

**Findings**
1. **Low — extremely small viewport bounds.** `inside()` uses a minimum inset of 8 px; when the available maximum is below 16 px, its minimum/maximum clamp bounds invert. Ordinary desktop viewports are much larger, but a constrained test window can produce an off-viewport label. Handle a tiny viewport explicitly.
2. **Low — oversized label text can exceed the available width.** Placement clamps the label's left edge but does not itself constrain/wrap the label's width. CSS is expected to provide a practical line-wrap limit.

No direct renderer-only unit test for this file was found. The caller and overlay paths were inspected.

## 3. `app/local-services.js` — local model and speech endpoints

**Declarations:** `endpoint`, `usePackagedWhisper`, `canPreviewSpeech`, `WhisperUnavailable`, `get`, `localModel`, `studioId`, `studioModel`, `verifyOllama`, `ready`, `localSetup`, `whisperReady`, `discover`, `speechWindow`, `expectLanguages`, `likeliest`, `transcribe` and `timeoutError`.

- Only fixed service names map to `127.0.0.1` endpoints. Ports come from environment variables but are checked as decimal port values and range-limited to 1–65535.
- Requests reject redirects and use short health/discovery timeouts. No hosted fallback or API key is sent.
- Ollama model identifiers are filtered; remote/cloud markers are rejected and `/api/show` must report vision capability. Studio discovery checks ownership, model ID and vision support.
- Packaged Whisper failure is closed rather than silently switching to another endpoint. Transcription validates the configured language, bounds the request time, creates a local WAV multipart request and cleans model output before returning it.
- WAV-header inspection is applied only to the expected mono PCM16/16 kHz format before calculating the local Whisper context window.

**Findings**
1. **Low/medium — response JSON is not body-size limited.** Local services are loopback-only and time-bounded, but a broken or hostile local service can still return a very large JSON response to `get()`. Add a modest response byte ceiling for metadata/health results.
2. **Low — transcription assumes a data-URL string.** The caller currently supplies a WAV data URL. The function decodes the substring after the first comma without validating the prefix or imposing a separate encoded-input size limit. Keep that caller contract explicit and consider checking the prefix/size at this boundary.
3. **Positive — redirect refusal and loopback construction are centralized.** Do not allow arbitrary host configuration or a hosted fallback to creep into this module.

**Tests/call sites inspected:** `test/local-services.test.js`, `test/pointing-pool.test.js`, `app/pointing.js`, `app/local-vision.js`, `app/main.js` and the voice providers. The OCR pool tests enforce the four-megapixel image cap, cancellation, queue cleanup and worker recreation.

## 4. `app/login.js` — start at login

**Declarations:** `quote`, `entryValue`, `command`, `program`, `disabled`, `owned`, `Login`.

- Windows/macOS delegate to Electron login-item APIs; Linux writes a freedesktop autostart desktop entry under the XDG config home.
- The Linux entry quotes Exec arguments, escapes reserved characters and percent signs and writes an Opensky ownership marker.
- `entry()` uses `lstatSync`, rejects symlinks and checks the marker before enabling, repairing or deleting a file. Foreign entries and disabled entries are left untouched.
- AppImage repair updates only an owned active entry whose referenced file disappeared; it preserves the rest of the file and fails safely.

**Finding — low: symlink protection has a narrow TOCTOU race.** The code checks a path with `lstatSync` and later writes/removes by path. Another same-user process with write access to the XDG directory could replace the file with a symlink between those operations. This is a local same-user race, not a remote boundary; an exclusive temporary file and atomic rename/no-follow open would harden it.

## Verification

- Four archive payloads match both manifest SHA-256 and upstream Git blob bodies.
- `node --check` passed for all four modules.
- Focused tests passed **36/36** across `test/local-services.test.js` (9), `test/login.test.js` (14) and `test/pointing-pool.test.js` (13).
- Tests use temporary files, fake local services and worker mocks. No real screen OCR model, microphone, native accessibility permission or OS login item was operated.
- No full application build or end-to-end desktop test was run.

## Batch conclusion

Four exact source files were imported. OCR callers enforce a four-megapixel bound, while the worker itself remains a local worker-thread boundary; local services use localhost-only URLs and reject redirects. Low-risk hardening opportunities are recorded for worker concurrency, very small overlay viewports, local JSON/input bounds and a same-user login-entry race.
