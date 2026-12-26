# File-level code audit — Opensky (batch 73, local vision and menu renderer)

**Files reviewed:** `app/local-vision.js`, `app/menu-preload.js`, `app/menu.html` and `app/menu.js`.

## ZIP provenance

| Source | Bytes | ZIP SHA-256 | Imported upstream body |
|---|---:|---|---|
| `app/local-vision.js` | 20,761 | `268122a6d2d755f6a9cd436f136bf63bc2a1ce776e2b048220759aa5337cff37` | Upstream snapshot differs |
| `app/menu-preload.js` | 288 | `510bd3ee6c0794f9acf569117814cafce467c13a9b25181ee9c0fce6bc359e9a` | Exact |
| `app/menu.html` | 499 | `64697da6ce4b46238c1466e3951275fa6470200bb3fd688298cab9f00a703178` | Upstream snapshot differs |
| `app/menu.js` | 1,687 | `ff0b4d34df07a369cec523f79faec02a0f9b14f8386e3fe432902606a48ee19c` | Exact |

All four archived source files were independently checked against their ZIP manifest SHA-256 and original byte counts. The menu preload and renderer JavaScript also match their upstream Git blob bodies exactly. For transparency, the imported `local-vision.js` and `menu.html` are the upstream `saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e` snapshots, which differ from the ZIP members; their audit headers say so. The archived originals remain identifiable by the hashes above.

## 1. `app/local-vision.js` — local-only AI vision controller

**Declarations:** local response-schema builders `format`, `at`, `step`, `strict`, the `sorting` prompt/example set, `stuck`, `marker` and class `LocalVision`.

- Supports the local Opensky server, MonstarX Studio and Ollama. All base endpoints resolve through the loopback-only `local-services` helper.
- Local vision replies are constrained to either a text answer or at most one action step in a turn. The schema varies based on whether a connection supports references or zoom.
- Before the private model plans actions, a lightweight sort distinguishes answer-from-screen questions from requests to act. Text-only follow-up conversation is separately routed and cannot click.
- Screen images are checked as data-image strings and passed to the selected local endpoint. A 120-second model deadline is applied; slow image reads can trigger smaller subsequent frames.
- Model-generated steps are parsed, schema-checked and resolved by `View.resolve()`. Invalid plans can be corrected once before acting; repeat/stuck detection prevents uncertain click loops. The view is refreshed after each successful action.

**Findings**
1. **Low/medium — response size is not explicitly bounded in this client.** `complete()` calls `response.json()` after a 120-second timeout. Loopback-only access narrows exposure, but a misbehaving local model server could return an unexpectedly large JSON body. Use a bounded response reader before parsing.
2. **Low — history is count-limited, not byte-limited.** `answer()` keeps the last eight text messages, but individual answer lengths are not clipped here. If an upstream local model can emit a very large response, retained history can grow correspondingly. Consider a per-message character ceiling.
3. **Positive — action authority stays in the view layer.** The local LLM's JSON never becomes an IPC action directly; `View.resolve()` remains the last policy gate.

## 2. `app/menu-preload.js` — narrow menu IPC surface

- Exposes only `items(callback)`, `size(height)` and `choose(id)` through `contextBridge`.
- The exposed bridge does not expose Node.js, raw `ipcRenderer` or arbitrary channel selection.

**Finding:** the bridge methods do not validate callback payloads or argument ranges themselves. That responsibility must remain in the main process; the main menu handlers are covered by the presence tests and enforce the known menu item IDs and height range.

## 3. `app/menu.html` — constrained tray-menu document

- Loads only local CSS and scripts and uses a self-only default Content Security Policy.
- Defines one labelled menu container; no remote content or dynamic inline script is introduced.

**Finding:** no significant issue was identified in the imported document. Since the ZIP and imported upstream HTML differ, compare the archive's actual HTML changes before treating either revision as the authoritative shipped menu page.

## 4. `app/menu.js` — accessible menu renderer

- Receives menu state through the preload bridge and builds the header, status and button/line items through the shared UI helper.
- Menu choices send only the chosen item ID back through `menuBridge.choose`.
- Keyboard navigation supports Escape, arrows, Home/End and single-character type-ahead. The renderer reports its measured height to the main process.

**Findings**
1. **Low — renderer assumes the offered list is nonempty.** Arrow navigation computes modulo `list.length`; an empty list can lead to an invalid focus target. The main process currently guarantees an exit option (tested), but a defensive empty-list guard would keep the renderer resilient if that contract changes.
2. **Positive — action identity is not derived from button text.** The handler returns the item ID supplied by main, rather than converting arbitrary display text into a command.

**Tests inspected:** `test/presence.test.js` (menu content and lifecycle, identifier allowlist, popup recreation, stale-load handling and fallback). No dedicated browser-renderer test was found for `menu.js`; the renderer was read statically.

## Verification

- All four ZIP payload SHA-256/byte-count checks passed.
- Git blob parity is exact for `menu-preload.js` and `menu.js`; the other two imported file bodies are labelled upstream snapshots.
- `node --check` passed for the two JavaScript modules (`menu-preload.js` and `menu.js`); HTML was reviewed as a static document.
- Focused tests passed **42/42**: 31 local-vision tests and 11 presence/menu-lifecycle tests.
- Tests used fake local model responses and mocked Electron/menu IPC. No local inference model, screen capture, OS tray or live desktop action was run.

## Batch conclusion

Four application paths were source-reviewed. The two JavaScript menu bridge/rendering files are exact archive imports. The HTML and LocalVision source imports are explicitly marked as upstream snapshots where the archive body differs. The main points to keep are local-only inference, the View policy gate and the main-process guarantee that menu IDs are allowlisted.
