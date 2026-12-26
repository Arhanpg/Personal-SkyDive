# File-level code audit — Opensky (batch 29, main request lifecycle pass)

**File covered:** `app/main.js` (additional pass; no new unique source file).

This pass scans top-level functions for the request lifecycle primitives that matter to correctness under asynchronous operation. It adds source comments to functions that contain controller creation, Stop/cancel, provider calls, result settlement, request identity checks or cleanup. The table is a static code index, not a test result.

## Request lifecycle function index

95 functions were identified as containing at least one lifecycle concern.

| Line | Function | Observed lifecycle responsibilities | Local call sites |
|---:|---|---|---|
| 210 | `account` | contains cancellation or Stop handling; calls or coordinates a provider/client; settles a request/result; checks request/turn identity or late results; performs cleanup/unsubscription | close, Server, async, codexModels, request, list, URL, reject, resolve, openExternal |
| 301 | `packagedWhisper` | checks request/turn identity or late results | WhisperServer, packagedPrograms, available, usePackagedWhisper |
| 388 | `problem` | contains cancellation or Stop handling; calls or coordinates a provider/client; checks request/turn identity or late results | get, end, tr, unanswered, multiple, paused, screenName, startsWith, replace, trouble, provider |
| 445 | `screenName` | checks request/turn identity or late results | options, filter, findIndex, tr |
| 465 | `focusedWindow` | checks request/turn identity or late results | focus |
| 477 | `identifyWindow` | checks request/turn identity or late results | isFocused, frontWindow, endsWith, frontNow, toString, return, focusedWindow |
| 491 | `foregroundWindow` | checks request/turn identity or late results | isFocused, identifyWindow, focusedWindow, split, screenToDipRect, getDisplayMatching |
| 594 | `x11Frame` | checks request/turn identity or late results | frame, all, some, inView, areaOf |
| 614 | `windowFrame` | checks request/turn identity or late results | x11Frame, coversAll, sharedArea, active |
| 633 | `topFrame` | checks request/turn identity or late results | frontApp, windows |
| 762 | `reviewMode` | checks request/turn identity or late results | reviewLevel |
| 773 | `canHearAnswer` | checks request/turn identity or late results | whisperLanguage, race, ready, then, delay |
| 788 | `listenForAnswer` | checks request/turn identity or late results; performs cleanup/unsubscription | languageCode, Answer, transcribe, close |
| 823 | `navigate` | contains cancellation or Stop handling; checks request/turn identity or late results | reset, tr, followScreen, isInteger, park, run |
| 893 | `tellNews` | checks request/turn identity or late results | void, ui, tr, shouldTell, installs |
| 983 | `change` | contains cancellation or Stop handling; checks request/turn identity or late results | choose, stop, refreshSettings, settings, setOption, write, schedule, applyPresence, includes |
| 1020 | `settings` | contains cancellation or Stop handling; calls or coordinates a provider/client; settles a request/result; checks request/turn identity or late results | languageCode, languageCatalog, status, provider, getVersion, installs, configured, modelSettings, credentials, hearsDirectly, reviewMode, namesShared |
| 1087 | `hearsDirectly` | calls or coordinates a provider/client; checks request/turn identity or late results | provider, return, isLive |
| 1100 | `refreshSettings` | checks request/turn identity or late results | settings, ui, send |
| 1119 | `handle` | checks request/turn identity or late results | setupHandler, ours, fn |
| 1364 | `readSavedServerKey` | calls or coordinates a provider/client; checks request/turn identity or late results | normalizeBaseUrl, readKey |
| 1458 | `canCheck` | checks request/turn identity or late results | return, reviewing |
| 1473 | `testFrame` | checks request/turn identity or late results | capture, media, throwIfAborted, createFromDataURL, isEmpty, releaseScreen |
| 1572 | `open` | checks request/turn identity or late results | show, returnToWindow |
| 1583 | `presenceState` | checks request/turn identity or late results | labels, reviewing, tr, assign, permissionState, off, includes |
| 1625 | `choose` | contains cancellation or Stop handling; checks request/turn identity or late results | stop, quit, checkForUpdates, open, openMicrophone, show, ui |
| 1647 | `show` | contains cancellation or Stop handling; settles a request/result; checks request/turn identity or late results | isDestroyed, isVisible, isFocused, await, foregroundWindow, then, identifyWindow, stop, target, noteWindow, all, bringBar |
| 1729 | `origin` | checks request/turn identity or late results |  |
| 1740 | `bringBar` | checks request/turn identity or late results | show, windowDisplay, pointerDisplay, open, getBounds, setBounds, trimBar |
| 1762 | `share` | contains cancellation or Stop handling; checks request/turn identity or late results | ready, isVisible, hide, open, restore |
| 1782 | `testSharing` | contains cancellation or Stop handling; performs cleanup/unsubscription | share, capture, inspect, close, show |
| 1815 | `voiceReleased` | contains cancellation or Stop handling; checks request/turn identity or late results | isDestroyed, active, isFocused, foreground, current, return |
| 1848 | `handBack` | checks request/turn identity or late results | isDestroyed, isFocused, now, hyprlandReleased, barReleased, letGo, origin, voiceReleased |
| 1867 | `barReleased` | checks request/turn identity or late results | isDestroyed, release, current, isFocused, delay |
| 1887 | `hyprlandReleased` | checks request/turn identity or late results | isDestroyed, activeWindow, current, isFocused, release, delay, return |
| 1916 | `barFocused` | checks request/turn identity or late results |  |
| 1942 | `release` | checks request/turn identity or late results | share, isDestroyed, isFocused, now, blur, restore, delay, hide, showInactive, letGo, origin |
| 1985 | `watchEscape` | contains cancellation or Stop handling; performs cleanup/unsubscription | isRegistered, register, now, stop, hideBar, unregister, end, tr |
| 2010 | `clearOverlay` | performs cleanup/unsubscription | isDestroyed, hide, setContentProtection, send |
| 2058 | `windowDisplay` | checks request/turn identity or late results | isFocused, inFront, throwIfAborted, topFrame, x11Frame, coversAll, all, filter, areaOf, max, min, return |
| 2112 | `inPlace` | contains cancellation or Stop handling; checks request/turn identity or late results | followScreen, run |
| 2123 | `followScreen` | checks request/turn identity or late results | multiple, windowDisplay, pointerDisplay, reviewing, idleDisplay, workOn |
| 2155 | `workOn` | checks request/turn identity or late results | shared, follow, moved, end, releaseScreen, clearOverlay |
| 2176 | `followedStep` | checks request/turn identity or late results | shared, hands, some, delay, throwIfAborted, touched, atApp, windowDisplay, isFocused, workOn |
| 2207 | `cancel` | contains cancellation or Stop handling | clearThinkingBar, reset, disarm, ui, clearOverlay |
| 2224 | `stop` | contains cancellation or Stop handling; performs cleanup/unsubscription | clear, forgetLesson, stopTrial, reset, cancel, end, close, closeLabelWorker, restore, setToolTip, unregister, ui |
| 2260 | `listeningTip` | calls or coordinates a provider/client; checks request/turn identity or late results | provider, tr |
| 2273 | `finish` | performs cleanup/unsubscription | clearThinkingBar, ranHere, paused, tr, unsure, forgetLesson, showProgress, reset, restPointer, restore, setToolTip, listeningTip |
| 2367 | `sawPointer` | checks request/turn identity or late results | strayed, now, watchPointer |
| 2380 | `pointerRests` | checks request/turn identity or late results | now, check, delay |
| 2400 | `disarm` | performs cleanup/unsubscription |  |
| 2411 | `arm` | contains cancellation or Stop handling; checks request/turn identity or late results | handBack, disarm, countInput, async, cursor, sawPointer, cancelFocus, isDestroyed, typing, typedDuringVoice, isFocused, focused |
| 2486 | `barLeaves` | checks request/turn identity or late results | coverage, getBounds, shared, leaving |
| 2508 | `capture` | checks request/turn identity or late results | monitor, throwIfAborted, screenshot, createFromBitmap, createFromBuffer, isEmpty |
| 2532 | `takeMedia` | checks request/turn identity or late results | captureMedia, read |
| 2557 | `still` | checks request/turn identity or late results | shared, monitorPixels, getSources, screenSource, isEmpty |
| 2574 | `captureMedia` | checks request/turn identity or late results | shared, fromStream, part, capture, still, capturesOff |
| 2595 | `part` | checks request/turn identity or late results | compositorDetail, jpeg, getSize, crop, floor, max, toDataURL |
| 2613 | `fromStream` | settles a request/result; checks request/turn identity or late results; performs cleanup/unsubscription | get, set, delete, reject, resolve, ui |
| 2643 | `sendMark` | checks request/turn identity or late results | send |
| 2657 | `coverScreen` | checks request/turn identity or late results | shared, isVisible, every, setBounds, multiple |
| 2670 | `mark` | checks request/turn identity or late results; performs cleanup/unsubscription | isDestroyed, coverScreen, show, monitorPixels, shared, sendMark, gridPoint |
| 2692 | `showPointer` | checks request/turn identity or late results; performs cleanup/unsubscription | isDestroyed, coverScreen, setContentProtection, show, sendMark, delay |
| 2718 | `restPointer` | checks request/turn identity or late results; performs cleanup/unsubscription |  |
| 2728 | `openProgram` | settles a request/result; checks request/turn identity or late results | includes, openPath, getPath, launch, openWindowsApp, promisify, endsWith, spawn, once, unref, resolve, openExternal |
| 2766 | `programInFront` | checks request/turn identity or late results | frontApp, toLowerCase |
| 2779 | `openLocal` | checks request/turn identity or late results | openProgram, throwIfAborted, delay, programInFront |
| 2798 | `alreadyThere` | checks request/turn identity or late results | frontApp, return, toLowerCase, replace, test |
| 2813 | `doing` | checks request/turn identity or late results | tr, replace, toUpperCase |
| 2847 | `progress` | checks request/turn identity or late results | ui, hasOwn, status, tr |
| 2861 | `clearThinkingBar` | performs cleanup/unsubscription |  |
| 2870 | `hideThinkingBar` | checks request/turn identity or late results | clearThinkingBar |
| 2884 | `countInput` | checks request/turn identity or late results; performs cleanup/unsubscription |  |
| 2900 | `act` | checks request/turn identity or late results | validate, every, includes, runBatch, add |
| 2928 | `runBatch` | contains cancellation or Stop handling; checks request/turn identity or late results | reviewing, countInput, hideThinkingBar, execute, slice, lookAgain, filter, join |
| 2969 | `windowMiddle` | checks request/turn identity or late results | focused, max, min, middle, contains, gridPoint |
| 2987 | `frontNow` | checks request/turn identity or late results | active |
| 3002 | `keyboardTarget` | checks request/turn identity or late results | throwIfAborted, inFront, settledWindow |
| 3021 | `screenForInput` | checks request/turn identity or late results | windowFrame, otherScreen, hands, inFront, throwIfAborted, isFocused, active, pressing, typing |
| 3067 | `execute` | contains cancellation or Stop handling; checks request/turn identity or late results | scopedBatch, typedDuringVoice, disarm, reset, throwIfAborted, some, includes, shared, monitorPixels, monitor, area, multiple |
| 3661 | `configured` | calls or coordinates a provider/client; checks request/turn identity or late results | Boolean, availableKey |
| 3672 | `connect` | contains cancellation or Stop handling; calls or coordinates a provider/client; checks request/turn identity or late results; performs cleanup/unsubscription | tr, configured, provider, apiKey, serviceName, prepare, reviewing, park, setToolTip, listeningTip, contains, getBounds |
| 4038 | `startListening` | contains cancellation or Stop handling; calls or coordinates a provider/client; checks request/turn identity or late results | end, tr, configured, open, hearsDirectly, whisperLanguage, requestMicrophone, reject, connect, clear, watchEscape, ui |
| 4152 | `runWorkflow` | checks request/turn identity or late results | reset, clear, workflow, getPath, every, act, runBatch |
| 4179 | `waylandCommand` | contains cancellation or Stop handling; settles a request/result; checks request/turn identity or late results | isFocused, match, includes, end, tr, cancel, ui, validate, hide, openLocal, mark, send |
| 4219 | `waitKeys` | checks request/turn identity or late results | getCursorScreenPoint, isDestroyed, isFocused, active, return, tookMouse, lifted, inFront, throwIfAborted, interrupted, typing, pressing |
| 4260 | `runBrowser` | contains cancellation or Stop handling; checks request/turn identity or late results; performs cleanup/unsubscription | reviewing, stop, ui, watchEscape, countInput, hands, throwIfAborted, return, finish, tr, browserMessage, open |
| 4329 | `forgetLesson` | checks request/turn identity or late results; performs cleanup/unsubscription | ui |
| 4341 | `showProgress` | checks request/turn identity or late results; performs cleanup/unsubscription | ui, forgetLesson, end, tr |
| 4359 | `saveLesson` | checks request/turn identity or late results | workflow, getPath, forgetLesson, end, tr |
| 4394 | `manageLearning` | contains cancellation or Stop handling; calls or coordinates a provider/client; checks request/turn identity or late results | learningCommand, stop, end, tr, reviewing, saveLesson, isWorkflow, WorkflowLesson, showProgress, configured, serviceName, provider |
| 4462 | `computerCommand` | contains cancellation or Stop handling; checks request/turn identity or late results | reviewing, stop, ui, end, tr, watchEscape, release, rested, select, finish |
| 4588 | `run` | contains cancellation or Stop handling; calls or coordinates a provider/client; checks request/turn identity or late results; performs cleanup/unsubscription | desktopCommand, end, tr, browserCommand, clear, match, pointTarget, isWorkflow, managesWorkflows, configured, ui, open |
| 4712 | `windowFor` | checks request/turn identity or late results | BrowserWindow, join, onTop, everywhere, setWindowOpenHandler, on, preventDefault, loadFile |
| 4743 | `cleanup` | contains cancellation or Stop handling; performs cleanup/unsubscription | clearThinkingBar, close, clear, reset, disarm, closeLabelWorker |

## Required end-to-end invariants

1. **One active request identity.** A completion callback must only settle the request/turn that created it; a late result from an old request must not mutate the current bar/desktop state.
2. **Stop must reach all layers.** The AbortSignal or equivalent interrupt should stop provider streaming, action execution, capture, audio and pending native helper work; a single renderer Stop button is not enough.
3. **Cancellation before side effects.** Each action callback must check abort/current request immediately before the native operation, not only when the model call starts.
4. **Cancellation after awaits.** Every awaited capture/provider/permission/focus lookup must be followed by a request-identity check before it can dispatch input or report a successful result.
5. **One settlement per request.** Done, error, cancel and app shutdown can race. The request resolver/settle function should be idempotent and ignore already-replaced work.
6. **Cleanup must match ownership.** Timers, event listeners, BrowserWindows, provider streams, speech listeners, child processes and capture sessions should be released by the request/app that created them.
7. **No stale screen/target reuse.** A new frame or target observation invalidates old close-up/reference dispatch handles. A cancelled request cannot consume a later request's frame.
8. **No result means no assumed action success.** Timeouts/late replies from native helpers must not trigger a duplicate click or convert an unknown action into a success result.

## Review limitations

- This scan focuses on top-level function bodies. Class methods, nested callbacks and handlers defined inline inside object literals require their own dedicated review.
- The lifecycle labels are based on token presence, not full control-flow proof.
- The main process is not executed; this report cannot establish that AbortSignal is actually honored by each imported provider/native adapter in practice.
- The previous Batch 22/25/27 reports contain the dependency, top-level function and IPC channel inventories.

## Batch conclusion

- Additional request-lifecycle comments were added to 95 top-level functions in `app/main.js`.
- The report maps controller/cancel/provider/settlement/current-request/cleanup usage to local call sites.
- A complete manual review of every class method and nested handler remains open; do not mark this large file fully audited yet.
