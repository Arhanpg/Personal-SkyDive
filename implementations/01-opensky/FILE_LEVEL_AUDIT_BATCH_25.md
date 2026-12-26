# File-level code audit — Opensky (batch 25, main-process function pass)

**File covered:** `app/main.js`  
**Raw uploaded ZIP Git blob SHA-1:** `21c0788641395c04e1a776cf67cb54e109256a7d` (verified before source import).

This pass adds function-level static call-site comments to the large Electron main-process file and a channel index. The comments describe observed code areas and call names extracted from each function block; they are a navigation aid, not a claim that the JavaScript was executed. No tests or desktop runtime were launched.

## What was added

- Function comments added to 110 top-level named function declarations.
- IPC boundary comments added for 11 literal `ipcMain.handle/on/once` registrations.
- The previous Batch 22 structural report remains the import, Electron lifecycle and dependency index.

## Function/call-site index

The table records each top-level named function's source line, parameter list, code areas detected by static token inspection and a short list of call names visible in its source block. Nested methods/closures and dynamically registered callbacks may not be represented.

| Line | Function | Parameters | Observed code areas | Call-site names |
|---:|---|---|---|---|
| 205 | `account` | login | screen capture/source selection; provider/model request flow; resource cleanup/shutdown | close, Server, async, codexModels, request, list, URL, reject, resolve, openExternal |
| 247 | `setupHandler` | name, fn | renderer IPC and webContents; screen capture/source selection; provider/model request flow; voice/audio path | handle, LocalCommands, Boolean, takeProviderEnvironment, join |
| 286 | `packagedWhisper` |  | renderer IPC and webContents; voice/audio path | WhisperServer, packagedPrograms, available, usePackagedWhisper, send, isDestroyed, toBar, ui |
| 311 | `end` | kind, data | General helper | tr, ui, ended, clear, set |
| 346 | `rememberRequest` | text | workflow/numbered-control path | numberCommand, tr, replace |
| 358 | `problem` | message | provider/model request flow; approval and target verification | get, end, tr, unanswered, multiple, paused, screenName, startsWith, replace, trouble |
| 410 | `screenName` |  | General helper | options, filter, findIndex, tr |
| 425 | `focusedWindow` |  | approval and target verification | focus |
| 432 | `identifyWindow` |  | General helper | isFocused, frontWindow, endsWith, frontNow, toString, focusedWindow |
| 441 | `foregroundWindow` |  | screen capture/source selection; provider/model request flow | isFocused, identifyWindow, focusedWindow, split, screenToDipRect, getDisplayMatching, WindowOnly, getSources, all, display |
| 539 | `x11Frame` |  | request cancellation and stale-result handling; approval and target verification | frame, all, some, inView, areaOf |
| 554 | `windowFrame` |  | General helper | x11Frame, coversAll, sharedArea, active |
| 568 | `topFrame` |  | request cancellation and stale-result handling; provider/model request flow; approval and target verification; clipboard/image handling | frontApp, windows, Guard, platformAccess, behind, scrollCheck, provider, sharedArea, async, unusedSince |
| 692 | `reviewMode` |  | voice/audio path; approval and target verification | reviewLevel |
| 698 | `canHearAnswer` | signal | voice/audio path | whisperLanguage, race, ready, then, delay |
| 708 | `listenForAnswer` | { words, answer: reply, level } | voice/audio path; approval and target verification; workflow/numbered-control path; resource cleanup/shutdown | languageCode, Answer, transcribe, close, Numbers, shared, mark, act, unregister, end |
| 738 | `navigate` | command | voice/audio path | reset, tr, followScreen, isInteger, park, run, permissions, Login, Updates, stop |
| 803 | `tellNews` |  | clipboard/image handling | void, ui, tr, shouldTell, installs |
| 855 | `checkForUpdates` |  | General helper | check |
| 858 | `write` | next | General helper | stringify, randomUUID, openSync, writeFileSync, closeSync, renameSync, rmSync |
| 878 | `change` | name, value | provider/model request flow | choose, stop, refreshSettings, settings, setOption, write, schedule, applyPresence, includes |
| 910 | `settings` |  | provider/model request flow; voice/audio path; approval and target verification | languageCode, languageCatalog, status, provider, getVersion, installs, configured, modelSettings, credentials, hearsDirectly |
| 972 | `hearsDirectly` |  | provider/model request flow; voice/audio path | provider, isLive |
| 980 | `refreshSettings` |  | renderer IPC and webContents | settings, ui, send, isDestroyed, owns, fromBar |
| 994 | `handle` | name, fn | approval and target verification | setupHandler, ours, fn, fromBar, change, account, set, refreshSettings, settings, parse |
| 1030 | `remember` | step | window creation/loading/geometry; provider/model request flow; voice/audio path; approval and target verification; clipboard/image handling; resource cleanup/shutdown | setOption, write, includes, onboard, refresh, handle, async, begin, whisperReady, showHelper |
| 1229 | `readSavedServerKey` | address | provider/model request flow; voice/audio path; approval and target verification | normalizeBaseUrl, readKey, handle, async, provider, catalog, deepseekModels, account, discover, map |
| 1318 | `canCheck` |  | approval and target verification | reviewing |
| 1328 | `testFrame` | signal | screen capture/source selection; voice/audio path; approval and target verification; clipboard/image handling | capture, media, throwIfAborted, createFromDataURL, isEmpty, releaseScreen, setupHandler, async, fromBar, canCheck |
| 1406 | `position` | size | window creation/loading/geometry | getBounds, fit, keys, some, setBounds, trimBar, invalidateShadow |
| 1417 | `open` |  | General helper | show, returnToWindow |
| 1423 | `presenceState` |  | voice/audio path; approval and target verification | labels, reviewing, tr, assign, permissionState, off, includes |
| 1452 | `applyPresence` |  | General helper | apply |
| 1455 | `choose` | id | General helper | stop, quit, checkForUpdates, open, openMicrophone, show, ui |
| 1472 | `show` | { listen = true } = {} | approval and target verification | isDestroyed, isVisible, isFocused, await, foregroundWindow, then, identifyWindow, stop, target, noteWindow |
| 1525 | `hideBar` |  | request cancellation and stale-result handling; approval and target verification | hide, restore |
| 1532 | `noteWindow` |  | General helper | standing |
| 1539 | `origin` |  | General helper |  |
| 1545 | `bringBar` |  | window creation/loading/geometry; request cancellation and stale-result handling; approval and target verification | show, windowDisplay, pointerDisplay, open, getBounds, setBounds, trimBar |
| 1562 | `share` |  | General helper | ready, isVisible, hide, open, restore |
| 1577 | `testSharing` | inspect | screen capture/source selection; resource cleanup/shutdown | share, capture, inspect, close, show, delay, max, now |
| 1605 | `voiceReleased` | target, version, token | approval and target verification | isDestroyed, active, isFocused, foreground, current |
| 1633 | `handBack` |  | request cancellation and stale-result handling; approval and target verification | isDestroyed, isFocused, now, hyprlandReleased, barReleased, letGo, origin, voiceReleased |
| 1647 | `barReleased` | version, token | approval and target verification | isDestroyed, release, current, isFocused, delay |
| 1662 | `hyprlandReleased` | version, signal | approval and target verification | isDestroyed, activeWindow, current, isFocused, release, delay |
| 1686 | `barFocused` |  | General helper |  |
| 1694 | `barTyped` | { type } | General helper |  |
| 1702 | `release` |  | window creation/loading/geometry; request cancellation and stale-result handling; approval and target verification | share, isDestroyed, isFocused, now, blur, restore, delay, hide, showInactive, letGo |
| 1740 | `watchEscape` |  | General helper | isRegistered, register, now, stop, hideBar, unregister, end, tr |
| 1760 | `clearOverlay` |  | renderer IPC and webContents; screen capture/source selection | isDestroyed, hide, setContentProtection, send, source, getPrimaryDisplay, primaryScreen, screenNumber, monitorPixels, createShare |
| 1803 | `windowDisplay` | signal = guard.signal, noted = false | request cancellation and stale-result handling; approval and target verification | isFocused, inFront, throwIfAborted, topFrame, x11Frame, coversAll, all, filter, areaOf, max |
| 1852 | `inPlace` | run | General helper | followScreen, run |
| 1858 | `followScreen` | { pointer = false, idle = false } = {} | approval and target verification | multiple, windowDisplay, pointerDisplay, reviewing, idleDisplay, workOn |
| 1885 | `workOn` | display | approval and target verification | shared, follow, moved, end, releaseScreen, clearOverlay |
| 1901 | `followedStep` | action, { hand, atApp } | approval and target verification | shared, hands, some, delay, throwIfAborted, touched, atApp, windowDisplay, isFocused, workOn |
| 1927 | `cancel` | { keepWarm = true } = {} | approval and target verification | clearThinkingBar, reset, disarm, ui, clearOverlay |
| 1939 | `stop` | message = "" | approval and target verification; resource cleanup/shutdown | clear, forgetLesson, stopTrial, reset, cancel, end, close, closeLabelWorker, restore, setToolTip |
| 1970 | `listeningTip` |  | provider/model request flow; voice/audio path | provider, tr, isWorkflow |
| 1978 | `finish` | message, kind = "done" | provider/model request flow; approval and target verification; tray/menu integration; resource cleanup/shutdown | clearThinkingBar, ranHere, paused, tr, unsure, forgetLesson, showProgress, reset, restPointer, restore |
| 2058 | `watchPointer` | place | tray/menu integration | watchMovement, strayed |
| 2062 | `sawPointer` | place | tray/menu integration | strayed, now, watchPointer |
| 2070 | `pointerRests` | check | provider/model request flow | now, check, delay, strokes |
| 2085 | `disarm` |  | General helper |  |
| 2091 | `arm` |  | approval and target verification | handBack, disarm, countInput, async, cursor, sawPointer, cancelFocus, isDestroyed, typing, typedDuringVoice |
| 2161 | `barLeaves` | seen | renderer IPC and webContents | coverage, getBounds, shared, leaving, on, fromBar, get |
| 2177 | `capture` | signal | screen capture/source selection; clipboard/image handling | monitor, throwIfAborted, screenshot, createFromBitmap, createFromBuffer, isEmpty, read, takeMedia |
| 2196 | `takeMedia` | kind, arg | screen capture/source selection | captureMedia, read |
| 2207 | `releaseScreen` |  | General helper | ui |
| 2211 | `still` |  | screen capture/source selection | shared, monitorPixels, getSources, screenSource, isEmpty |
| 2223 | `captureMedia` | kind, arg | screen capture/source selection | shared, fromStream, part, capture, still, capturesOff |
| 2239 | `part` | img, kind, arg | General helper | compositorDetail, jpeg, getSize, crop, floor, max, toDataURL |
| 2252 | `fromStream` | kind, arg | General helper | get, set, delete, reject, resolve, ui |
| 2277 | `sendMark` | step, point, bounds | renderer IPC and webContents | send |
| 2286 | `coverScreen` |  | window creation/loading/geometry | shared, isVisible, every, setBounds, multiple |
| 2294 | `mark` | s, center | screen capture/source selection | isDestroyed, coverScreen, show, monitorPixels, shared, sendMark, gridPoint |
| 2311 | `showPointer` | { x, y }, point, bounds | General helper | isDestroyed, coverScreen, setContentProtection, show, sendMark, delay |
| 2323 | `tapPointer` |  | renderer IPC and webContents | send |
| 2327 | `restPointer` |  | General helper |  |
| 2332 | `openProgram` | name | approval and target verification | includes, openPath, getPath, launch, openWindowsApp, promisify, endsWith, spawn, once, unref |
| 2365 | `programInFront` | expected | screen capture/source selection | frontApp, toLowerCase |
| 2373 | `openLocal` | name, signal | approval and target verification | openProgram, throwIfAborted, delay, programInFront |
| 2387 | `alreadyThere` | name | approval and target verification | frontApp, toLowerCase, replace, test |
| 2397 | `doing` | { action, text } | screen capture/source selection; clipboard/image handling | tr, replace, toUpperCase |
| 2426 | `progress` | text | screen capture/source selection; provider/model request flow | ui, hasOwn, status, tr |
| 2435 | `clearThinkingBar` |  | General helper |  |
| 2439 | `hideThinkingBar` |  | voice/audio path | clearThinkingBar |
| 2448 | `countInput` |  | General helper |  |
| 2459 | `act` | steps, localOnly = false, checkCapture | approval and target verification; workflow/numbered-control path | validate, every, includes, runBatch, add |
| 2482 | `runBatch` | steps, localOnly, resolveStep, checkCapture | approval and target verification | reviewing, countInput, hideThinkingBar, execute, slice, lookAgain, filter, join |
| 2518 | `windowMiddle` | bounds | approval and target verification | focused, max, min, middle, contains, gridPoint, isTrustedAccessibilityClient |
| 2531 | `frontNow` |  | General helper | active, foreground |
| 2541 | `keyboardTarget` | signal, check, expected | approval and target verification | throwIfAborted, inFront, settledWindow |
| 2555 | `screenForInput` | signal | approval and target verification | windowFrame, otherScreen, hands, inFront, throwIfAborted, isFocused, active, pressing, typing |
| 2585 | `soundsClear` | signal | voice/audio path | delay, throwIfAborted |
| 2591 | `execute` | steps, localOnly, resolveStep, checkCapture, progress | screen capture/source selection; provider/model request flow; approval and target verification; workflow/numbered-control path; clipboard/image handling | scopedBatch, typedDuringVoice, disarm, reset, throwIfAborted, some, includes, shared, monitorPixels, monitor |
| 3180 | `configured` |  | provider/model request flow | Boolean, availableKey |
| 3186 | `connect` |  | renderer IPC and webContents; screen capture/source selection; provider/model request flow; voice/audio path; approval and target verification; workflow/numbered-control path; clipboard/image handling | tr, configured, provider, apiKey, serviceName, prepare, reviewing, park, setToolTip, listeningTip |
| 3540 | `startListening` | requested, automatic | renderer IPC and webContents; screen capture/source selection; provider/model request flow; voice/audio path; approval and target verification; resource cleanup/shutdown | end, tr, configured, open, hearsDirectly, whisperLanguage, requestMicrophone, reject, connect, clear |
| 3648 | `runWorkflow` | input, voice, failed | provider/model request flow; approval and target verification; workflow/numbered-control path | reset, clear, workflow, getPath, every, act, runBatch |
| 3670 | `waylandCommand` | event, input | renderer IPC and webContents; request cancellation and stale-result handling; approval and target verification; clipboard/image handling | isFocused, match, includes, end, tr, cancel, ui, validate, hide, openLocal |
| 3705 | `waitKeys` | lifted, { signal, window, releasing, ...options } | provider/model request flow; approval and target verification; workflow/numbered-control path | getCursorScreenPoint, isDestroyed, isFocused, active, tookMouse, lifted, inFront, throwIfAborted, interrupted, typing |
| 3741 | `runBrowser` | command | approval and target verification; resource cleanup/shutdown | reviewing, stop, ui, watchEscape, countInput, hands, throwIfAborted, finish, tr, browserMessage |
| 3805 | `forgetLesson` |  | General helper | ui |
| 3812 | `showProgress` |  | General helper | ui, forgetLesson, end, tr |
| 3825 | `saveLesson` | input, current | workflow/numbered-control path | workflow, getPath, forgetLesson, end, tr |
| 3855 | `manageLearning` | input, editor | provider/model request flow; approval and target verification; workflow/numbered-control path | learningCommand, stop, end, tr, reviewing, saveLesson, isWorkflow, WorkflowLesson, showProgress, configured |
| 3918 | `computerCommand` | task | renderer IPC and webContents; voice/audio path; approval and target verification; workflow/numbered-control path | reviewing, stop, ui, end, tr, watchEscape, release, rested, select, finish |
| 4037 | `run` | input, command | request cancellation and stale-result handling; provider/model request flow; approval and target verification; workflow/numbered-control path | desktopCommand, end, tr, browserCommand, clear, match, pointTarget, isWorkflow, managesWorkflows, configured |
| 4156 | `windowFor` | file, options | window creation/loading/geometry; renderer IPC and webContents | BrowserWindow, join, onTop, everywhere, setWindowOpenHandler, on, preventDefault, loadFile |
| 4182 | `cleanup` |  | window creation/loading/geometry; renderer IPC and webContents; provider/model request flow; voice/audio path; approval and target verification; tray/menu integration; resource cleanup/shutdown | clearThinkingBar, close, clear, reset, disarm, closeLabelWorker, requestSingleInstanceLock, includes, quit, whenReady |

## IPC channel index

| Line | Registration | Channel |
|---:|---|---|
| 2174 | on | `result` |
| 3467 | handle | `settings` |
| 3484 | on | `resize` |
| 3495 | on | `stop` |
| 3501 | on | `quit` |
| 3504 | on | `hide` |
| 3508 | on | `audio` |
| 3515 | handle | `voice` |
| 3623 | on | `warm` |
| 3946 | on | `command` |
| 3968 | on | `next` |

## Review notes

1. **The main process is the privileged orchestrator.** Renderer requests, provider callbacks, native input, screen capture, approval and application lifecycle converge here.
2. **IPC channel names are an explicit contract.** They should match only the methods exposed by preload. A channel comment is not itself validation; the handler body must still verify payload shape, current sender and active request.
3. **Asynchronous work must be request-scoped.** A provider reply, image capture, permission dialog or native helper may complete after Stop/replacement; completion callbacks must compare against the current request/turn before changing state or sending input.
4. **A user-visible state transition is not permission.** The main process and Guard must remain authoritative even when the bar renderer reports an approval, selection or status update.
5. **The static call-site topics are heuristic.** They classify recognizable imports/identifiers; the source function remains the authority for exact semantics.
6. **No runtime claims:** syntax parsing is checked separately; no Electron app, provider client, native driver, screenshot, microphone, browser, clipboard or app launch was used here.
7. **Remaining follow-up:** continue by reviewing IPC handlers and request lifecycle in logical groups (request creation/cancel, provider/model response, approval/Guard, capture/voice, workflow/browser and shutdown), then compare each exposed bar-preload method against the literal channel table.

## Batch conclusion

- Function-level navigation comments and IPC channel comments have been added to `app/main.js`.
- 110 top-level function declarations and 11 IPC registrations were indexed.
- This is the second pass on main.js; it should be marked fully audited only after the deeper request/handler branches above are reviewed.
