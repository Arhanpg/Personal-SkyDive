# File-level code audit — Opensky (batch 79, onboarding sky, voice meter, window-only mode and workflow learning)

**Files reviewed:** `app/sky.js`, `app/wave.js`, `app/window-only.js` and `app/workflow-learning.js`.

## ZIP provenance

The four archive bodies match the original file manifest's SHA-256/byte counts and upstream Git blob identities at `saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e`.

| File | Original bytes | SHA-256 |
|---|---:|---|
| `app/sky.js` | 6,301 | `3fe10fed4f9545df7f439cce9e6d0e9dab469c4064864db2e8584fac254f7ccb` |
| `app/wave.js` | 3,374 | `c6daa632797cff3aa5743c3035d6d6efd98e6b937a739835da535cc1540aa509` |
| `app/window-only.js` | 4,869 | `fd5b3d5c9b28f94a14815186f7456f419766b276cd675a52f0dbd6c6f9f886a4` |
| `app/workflow-learning.js` | 3,352 | `10445953a9623b75109ea0925c2dd78e3a409fb8b919adf101cdfe06d8ba55f8` |

Only the non-executable audit header is added to the original source bodies.

## 1. `app/sky.js` — animated onboarding background

- Builds a layered sky gradient, stars, mountain ridges, cloud textures and a horizon using fixed geometry/color arrays and deterministic noise helpers.
- A `Sky` instance animates the transition between setup milestones, pauses while the document is hidden and respects reduced-motion preferences.
- Canvas backing resolution is fixed at 720×596 CSS pixels and scales by device-pixel ratio capped at 2. No screen capture, network, IPC or pointer APIs are used.

**Finding:** no material security issue was identified. There is no explicit teardown method for the document visibility listener, but the class is instantiated once for the setup window and the browser context is destroyed with that window. A future multi-instance use should add a listener teardown.

## 2. `app/wave.js` — voice waveform and PCM loudness

**Declarations:** `hash`, `noise`, `ridge`, `drawWave`, `Wave`, `measureAudio` and `loudness`.

- The waveform is a decorative, animated ridge whose level is smoothed between received microphone samples.
- `measureAudio()` reads only complete little-endian PCM16 samples from the exact supplied ArrayBufferView byte offset and length. It does not accidentally include unrelated bytes before/after a sliced view.
- DPR is capped at 2; drawing is bounded by the canvas's current client size. Reduced-motion preference freezes the animation time.

**Finding:** the drawing routine returns when the canvas width is zero, but assumes a usable height once width is nonzero. The setup layout supplies a fixed CSS canvas height; if the helper is reused with a zero-height canvas, it should return before drawing. This is a minor robustness case.

## 3. `app/window-only.js` — single-window isolation boundary

**Declarations:** `requireWindow`, `sameRect`, `windowNumber`, `scopedText`, `scopedBatch` and class `WindowOnly`.

- Selecting a target clears any previous session, obtains the current foreground window and checks the user-supplied token, positive native ID and frame/display geometry before publishing the pin.
- Window source enumeration must return exactly one `window:<id>:0` match. It never picks by window title, source order, screen crop or an ambiguous match.
- Every capture/read and subsequent driver operation revalidates foreground token, native ID, rectangle, display ID, scale and rotation. Late enumeration results are discarded when the mode is disabled or the session token changes.
- The scoped action allowlist accepts labels/lines/boxes/waits, coordinate clicks, plain typing without control characters, and a narrow list of navigation keys. It rejects app opening, scrolling, global key combinations, data export, recording, double-click and pointer fallback.
- macOS text is segmented by grapheme and split into UTF-16 units no longer than the native event limit.

**Findings**
1. **Positive — exact-window revalidation is performed after asynchronous enumeration and after reads.** This is the most important security boundary in single-window mode; do not simplify it to matching title/PID alone.
2. **Low — helper methods rely on caller validation for some step fields.** `scopedBatch()` checks click coordinate finiteness but not normalized screen bounds, and it permits a `type` string of any length. The main `validate()`/driver path remains authoritative for bounds and input-size limits. Keep the helper behind that caller validation.

**Tests inspected/executed:** `test/window-only.test.js` covers stale focus, duplicate/window source mismatch, source ambiguity, Stop during a pending read, geometry changes, keyboard segmentation and rejection of unsupported actions.

## 4. `app/workflow-learning.js` — privacy-preserving lesson builder

**Declarations:** `learningCommand`, the fixed shortcut `phrases` map and `WorkflowLesson`.

- Only the typed bar command can initiate learning/review/cancel operations; malformed reserved prefixes are still recognized so they are not sent to the AI model.
- Workflow names use a restricted identifier grammar and 48-character limit.
- A click is stored as a `{{control}}` placeholder; typed content becomes `{{text}}`; safe known shortcuts can be retained as fixed phrases. Raw coordinates, control names, text input, key sequences not in the fixed vocabulary and model reply data are not stored.
- Any unsupported or overlong step invalidates the whole lesson instead of dropping the step and shifting later actions. The number of steps is limited by shared `maxSteps`.

**Finding:** no material issue was identified. The final workflow definition is only a draft string; `app/workflows.js` validates it again before saving and requires new values/controls on replay.

## Verification

- All four ZIP SHA-256 values and original byte counts match their source manifest; raw ZIP Git blob IDs match the upstream source.
- `node --check` passed for all four modules.
- Focused tests passed **40/40** across `test/wave.test.js` (3), `test/window-only.test.js` (9) and `test/workflows.test.js` (28).
- Workflow tests run with temporary directories, fake control maps and a simulated desktop guard. No actual window capture, X11 or native desktop input was used.
- `sky.js` is a decorative canvas renderer and was statically reviewed; no dedicated canvas-renderer test was found.

## Batch conclusion

Four exact source modules were imported. The strongest design is the one-window pin-and-revalidate boundary; it verifies the same native window before and after asynchronous work, rather than trusting a title or the source list order. Workflow learning similarly stores templates, not private replay content or old screen coordinates.
