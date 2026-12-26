# File-level code audit — Opensky (batch 26, bar renderer function pass)

**File covered:** `app/bar.js` (same source file as Batch 23; not counted twice).

This pass adds a function/call-site index to the renderer controller after the module/bridge boundary pass. Static labels below are inferred from identifiers called within each declaration block; they are intended as a navigation aid. They do not prove behavior or replace reading a branch's actual conditional logic.

## Function inventory

| Line | Function | Parameters | Observed renderer areas | Call sites |
|---:|---|---|---|---|
| 51 | `wantedWidth` | `` | updates voice/transcript UI; updates settings/provider presentation; handles user pointer/scroll interactions | getComputedStyle, min, max, ceil, measureText |
| 68 | `resize` | `width, height` | handles user pointer/scroll interactions | send |
| 73 | `fit` | `` | handles user pointer/scroll interactions | setRoom, wantedWidth, resize, max, ResizeObserver, observe |
| 86 | `setRoom` | `` | handles DOM/window events | max, setProperty |
| 93 | `announce` | `text` | Local helper |  |
| 96 | `refresh` | `` | updates voice/transcript UI; updates settings/provider presentation; updates approval/cancel UI | trim, includes, toggle, tr, setAttribute, replaceChildren, draw, start |
| 149 | `show` | `next, text = ""` | Local helper | includes, closeSheet, announce, tr, refresh |
| 160 | `answerUpdate` | `action = "dismiss"` | Local helper | send |
| 165 | `closeSheet` | `` | Local helper | answerUpdate, replaceChildren |
| 171 | `openSheet` | `kind, ...nodes` | updates settings/provider presentation; handles user pointer/scroll interactions | answerUpdate, closeSettings, replaceChildren, filter, refresh |
| 183 | `inline` | `text` | Local helper | split, filter, map, startsWith, endsWith, h, slice, invoke |
| 204 | `reply` | `text` | handles user pointer/scroll interactions | h, split, exec, append, inline, trim, replace |
| 228 | `showReply` | `text` | updates renderer DOM state; handles user pointer/scroll interactions | reply, querySelector, openSheet, contains, append, isEqualNode, replaceWith, remove |
| 249 | `notice` | `{
  title,
  text,
  left,
  right,
  progress,
  updateRequest: request,
}` | updates progress/status presentation; updates settings/provider presentation | btn, answerUpdate, closeSheet, refresh, openSettings, invoke, send, button |
| 289 | `offer` | `data = offered` | updates voice/transcript UI; updates settings/provider presentation | trim, notice, send |
| 301 | `fail` | `e` | Local helper | notice, tr, reason |
| 308 | `finish` | `{ kind, text, notice: problem }` | updates voice/transcript UI | notice, show, announce, refresh, showReply, send, matches |
| 353 | `releaseDisplay` | `` | updates approval/cancel UI | finish, stop, getTracks, forEach |
| 365 | `reset` | `` | updates voice/transcript UI; updates approval/cancel UI | releaseDisplay, close, getTracks, forEach, stop, includes, show, refresh |
| 377 | `startVoice` | `automatic, trialId` | updates voice/transcript UI; updates approval/cancel UI | invoke, show, getUserMedia, getTracks, forEach, stop, audioFailed, send |
| 465 | `beginVoice` | `automatic = false, trialId` | updates voice/transcript UI; updates progress/status presentation; updates approval/cancel UI | closeSheet, startVoice, send, fail |
| 487 | `listenOnOpen` | `` | updates voice/transcript UI; updates settings/provider presentation; updates approval/cancel UI | includes, beginVoice |
| 505 | `typeInstead` | `e` | updates renderer DOM state; updates voice/transcript UI; updates settings/provider presentation; updates approval/cancel UI | preventDefault, show, reset, send, refresh, focus, closeSheet, lastBarButton |
| 572 | `capture` | `` | updates renderer DOM state; updates voice/transcript UI; updates approval/cancel UI; handles user pointer/scroll interactions | resolve, async, getDisplayMedia, getTracks, forEach, stop, getVideoTracks, send |
| 616 | `noteSample` | `track, previous` | Local helper | getSettings, getVideoPlaybackQuality, isSafeInteger, now |
| 641 | `waitForMonitor` | `track` | updates approval/cancel UI | withResolvers, finish, cancelVideoFrameCallback, resolve, next, requestVideoFrameCallback |
| 672 | `media` | `kind, arg, fresh = false, windowOnly = false` | updates renderer DOM state; updates voice/transcript UI; updates approval/cancel UI | releaseDisplay, capture, getVideoTracks, noteSample, now, waitForMonitor, MediaRecorder, push |
| 761 | `record` | `seconds` | updates renderer DOM state; updates voice/transcript UI; updates progress/status presentation; updates settings/provider presentation; updates approval/cancel UI | now, floor, padStart, tr, clock, min, refresh, show |

## Renderer execution notes

1. **Presentation and privileged operations remain separated.** The renderer manipulates DOM state and calls fixed `window.sky` methods through the preload bridge. It must not implement OS permissions or native input itself.
2. **Function-level comments have been added** to top-level functions/arrow helpers. Class methods/nested event callbacks remain covered by the source-level inventory from Batch 23 and by the bridge/DOM event organization in this file.
3. **Async renderer updates can be stale.** When main emits request status, approval state, screenshot availability or transcript events, renderer code must avoid applying a response to a replacement request/view.
4. **A visual control is not authorization.** The renderer may show Allow/Stop/status, but the main process and Guard remain responsible for approval and target validation.
5. **Static call-site categories are heuristic.** They classify references such as DOM, event, bridge, speech and status APIs; the implementation body is still the source of truth.
6. No browser window, DOM, microphone, speech or IPC event was executed.

## Verification

- Source file path unchanged: `implementations/01-opensky/source/app/bar.js`.
- Function/call-site comments were added without intentionally changing executable statements.
- JavaScript syntax is checked separately.
- Related source tests were inspected in Batch 23; no test was run here.
