# File-level code audit — Opensky (batch 22, main-process structural pass)

**File covered:** `app/main.js`  
**Source:** uploaded ZIP version imported into `implementations/01-opensky/source/app/main.js`. The raw ZIP Git blob SHA-1 was verified as `21c0788641395c04e1a776cf67cb54e109256a7d` before the import.

This is the first structural pass over the main-process composition root. It documents the privileged execution boundary, major dependency groups, all literal IPC channels and top-level declaration inventory extracted from the complete source. A separate request/action trace is still required because this is a large file with many asynchronous branches. No application, native input, provider, screenshot, or test was run.

## Responsibility

`main.js` is the Electron main-process composition root. It creates and owns privileged desktop windows, application lifecycle, renderer IPC, providers/credentials, native OS integrations, screen capture, speech, workflows and request execution. It joins the feature modules rather than reimplementing their low-level algorithms.

The key trust boundary is that renderer content uses the restricted methods exposed by `preload.js`; it must not receive direct `ipcRenderer`, generic channel selection or Node.js globals. Main-process handlers remain responsible for validating renderer arguments and checking the current app/request state before performing OS operations.

## Dependency inventory

The source imports **70 distinct modules**. They are grouped here by module family (the table lists literal require paths in source order):

- `electron`
- `./linux`
- `./native`
- `./gnome`
- `node:fs`
- `node:path`
- `node:crypto`
- `node:child_process`
- `node:util`
- `node:timers/promises`
- `node:net`
- `./languages`
- `./commands`
- `./windows-apps`
- `./realtime`
- `./gemini`
- `./local-vision`
- `./minicpm`
- `./vercel`
- `./deepseek`
- `./local-services`
- `./whisper`
- `./codex`
- `./openrouter`
- `./openai`
- `./trustedrouter`
- `./providers`
- `./controls/outcome`
- `./window-only`
- `./diagnostics`
- `./options`
- `./connections`
- `./trouble`
- `./ai`
- `./hotkey`
- `./connector`
- `./on-device`
- `./setup-window`
- `./presence`
- `./gateway-url`
- `./updates`
- `./permissions`
- `./bar-bounds`
- `./visibility`
- `./pointer`
- `./browser`
- `./browser-commands`
- `./controls/guard`
- `./controls/detail`
- `./controls/answer`
- `./controls/front`
- `./controls/forward-mac`
- `./controls/numbers`
- `./controls/platform`
- `./controls/map`
- `./pointing`
- `./workflows`
- `./workflow-learning`
- `./controls/review`
- `./paste`
- `./share`
- `./windows-capture`
- `./login`
- `./certificates`
- `./proxy`
- `./input-guard`
- `./idle`
- `./x11-idle`
- `./i18n`
- `./controls/window-mac`

This inventory is useful for dependency tracing; it does not mean every imported dependency is invoked on every request. Many platform-specific modules are loaded conditionally/lazily.

## Electron lifecycle registrations

- Line 4213: `app.whenReady().then(() => {`
- Line 4303: `app.on("browser-window-focus", refresh);`
- Line 4362: `app.on("activate", (_, visible) => {`
- Line 4366: `app.on("second-instance", (_, argv, _cwd, data) => {`
- Line 4415: `app.on("will-quit", () => {`

The module-level startup/activate/quit handlers determine when windows and platform resources are created, restored or disposed. They should be reviewed together with app-level single-instance and platform-specific relaunch logic rather than treating a window close as an unconditional process exit.

## IPC channel inventory

The following literal `ipcMain` channels were extracted from the complete source. This is an index, not a substitute for auditing each handler's validation and side effects.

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

The preload bridge is the renderer-facing allowlist. Every channel should have a matching narrow preload method; no renderer should be able to invent a channel name or submit arbitrary privileged actions outside the typed request surface.

## Top-level declaration inventory

This index records top-level function, class and arrow-function declarations with their source lines and parameter heads. Class methods and nested callbacks are not included in this table; those are part of the deeper control-flow pass.

| Line | Kind | Name | Parameters (prefix) |
|---:|---|---|---|
| 197 | arrow | `tr` |  |
| 199 | arrow | `provider` |  |
| 202 | arrow | `namesShared` |  |
| 205 | function | `account` | login) { |
| 207 | arrow | `client` |  |
| 209 | arrow | `list` |  |
| 247 | function | `setupHandler` | name, fn) { |
| 277 | arrow | `packagedPrograms` |  |
| 286 | function | `packagedWhisper` | ) { |
| 302 | arrow | `toBar` |  |
| 303 | arrow | `ui` |  |
| 306 | arrow | `status` |  |
| 311 | function | `end` | kind, data) { |
| 335 | arrow | `trace` |  |
| 346 | function | `rememberRequest` | text) { |
| 352 | arrow | `paused` |  |
| 358 | function | `problem` | message) { |
| 406 | arrow | `primary` |  |
| 410 | function | `screenName` | ) { |
| 425 | function | `focusedWindow` | ) { |
| 432 | function | `identifyWindow` | ) { |
| 441 | function | `foregroundWindow` | ) { |
| 489 | arrow | `multiple` |  |
| 492 | arrow | `shared` |  |
| 499 | arrow | `apiKey` |  |
| 501 | arrow | `monitorPixels` |  |
| 513 | arrow | `sharedArea` |  |
| 514 | arrow | `areaOf` |  |
| 527 | arrow | `coversAll` |  |
| 539 | function | `x11Frame` | ) { |
| 542 | arrow | `inView` |  |
| 554 | function | `windowFrame` | ) { |
| 568 | function | `topFrame` | ) { |
| 665 | arrow | `forward` |  |
| 692 | function | `reviewMode` | ) { |
| 698 | function | `canHearAnswer` | signal) { |
| 708 | function | `listenForAnswer` | { words, answer: reply, level }) { |
| 738 | function | `navigate` | command) { |
| 742 | arrow | `token` |  |
| 752 | arrow | `permissionState` |  |
| 803 | function | `tellNews` | ) { |
| 855 | function | `checkForUpdates` | ) { |
| 858 | function | `write` | next) { |
| 878 | function | `change` | name, value) { |
| 910 | function | `settings` | ) { |
| 972 | function | `hearsDirectly` | ) { |
| 980 | function | `refreshSettings` | ) { |
| 988 | arrow | `fromBar` |  |
| 993 | arrow | `ours` |  |
| 994 | function | `handle` | name, fn) { |
| 1025 | arrow | `onboard` |  |
| 1030 | function | `remember` | step) { |
| 1119 | arrow | `prepare` |  |
| 1229 | function | `readSavedServerKey` | address) { |
| 1256 | arrow | `openMicrophone` |  |
| 1318 | function | `canCheck` | ) { |
| 1328 | function | `testFrame` | signal) { |
| 1401 | arrow | `trimBar` |  |
| 1406 | function | `position` | size) { |
| 1417 | function | `open` | ) { |
| 1423 | function | `presenceState` | ) { |
| 1435 | arrow | `off` |  |
| 1452 | function | `applyPresence` | ) { |
| 1455 | function | `choose` | id) { |
| 1472 | function | `show` | { listen = true } = {}) { |
| 1525 | function | `hideBar` | ) { |
| 1532 | function | `noteWindow` | ) { |
| 1539 | function | `origin` | ) { |
| 1545 | function | `bringBar` | ) { |
| 1562 | function | `share` | ) { |
| 1577 | function | `testSharing` | inspect) { |
| 1600 | arrow | `rested` |  |
| 1605 | function | `voiceReleased` | target, version, token) { |
| 1606 | arrow | `current` |  |
| 1608 | arrow | `active` |  |
| 1633 | function | `handBack` | ) { |
| 1647 | function | `barReleased` | version, token) { |
| 1648 | arrow | `current` |  |
| 1662 | function | `hyprlandReleased` | version, signal) { |
| 1663 | arrow | `current` |  |
| 1686 | function | `barFocused` | ) { |
| 1694 | function | `barTyped` | { type }) { |
| 1702 | function | `release` | ) { |
| 1740 | function | `watchEscape` | ) { |
| 1760 | function | `clearOverlay` | ) { |
| 1770 | arrow | `screenSource` |  |
| 1799 | arrow | `pointerDisplay` |  |
| 1801 | arrow | `barDisplay` |  |
| 1803 | function | `windowDisplay` | signal = guard.signal, noted = false) { |
| 1832 | arrow | `overlap` |  |
| 1846 | arrow | `atPointer` |  |
| 1850 | arrow | `idleDisplay` |  |
| 1852 | function | `inPlace` | run) { |
| 1858 | function | `followScreen` | { pointer = false, idle = false } = {}) { |
| 1885 | function | `workOn` | display) { |
| 1901 | function | `followedStep` | action, { hand, atApp }) { |
| 1903 | arrow | `touched` |  |
| 1927 | function | `cancel` | { keepWarm = true } = {}) { |
| 1939 | function | `stop` | message = "") { |
| 1970 | function | `listeningTip` | ) { |
| 1976 | arrow | `ranHere` |  |
| 1978 | function | `finish` | message, kind = "done") { |
| 2032 | arrow | `cursor` |  |
| 2043 | arrow | `tookMouse` |  |
| 2050 | arrow | `samePlace` |  |
| 2058 | function | `watchPointer` | place) { |
| 2062 | function | `sawPointer` | place) { |
| 2070 | function | `pointerRests` | check) { |
| 2083 | arrow | `typedDuringVoice` |  |
| 2085 | function | `disarm` | ) { |
| 2091 | function | `arm` | ) { |
| 2099 | arrow | `id` |  |
| 2161 | function | `barLeaves` | seen) { |
| 2177 | function | `capture` | signal) { |
| 2192 | arrow | `media` |  |
| 2196 | function | `takeMedia` | kind, arg) { |
| 2207 | function | `releaseScreen` | ) { |
| 2211 | function | `still` | ) { |
| 2223 | function | `captureMedia` | kind, arg) { |
| 2239 | function | `part` | img, kind, arg) { |
| 2252 | function | `fromStream` | kind, arg) { |
| 2277 | function | `sendMark` | step, point, bounds) { |
| 2286 | function | `coverScreen` | ) { |
| 2294 | function | `mark` | s, center) { |
| 2311 | function | `showPointer` | { x, y }, point, bounds) { |
| 2323 | function | `tapPointer` | ) { |
| 2327 | function | `restPointer` | ) { |
| 2332 | function | `openProgram` | name) { |
| 2365 | function | `programInFront` | expected) { |
| 2373 | function | `openLocal` | name, signal) { |
| 2387 | function | `alreadyThere` | name) { |
| 2397 | function | `doing` | { action, text }) { |
| 2426 | function | `progress` | text) { |
| 2435 | function | `clearThinkingBar` | ) { |
| 2439 | function | `hideThinkingBar` | ) { |
| 2448 | function | `countInput` | ) { |
| 2459 | function | `act` | steps, localOnly = false, checkCapture) { |
| 2482 | function | `runBatch` | steps, localOnly, resolveStep, checkCapture) { |
| 2486 | arrow | `token` |  |
| 2515 | arrow | `contains` |  |
| 2518 | function | `windowMiddle` | bounds) { |
| 2522 | arrow | `middle` |  |
| 2529 | arrow | `trusted` |  |
| 2531 | function | `frontNow` | ) { |
| 2536 | arrow | `inFront` |  |
| 2541 | function | `keyboardTarget` | signal, check, expected) { |
| 2555 | function | `screenForInput` | signal) { |
| 2585 | function | `soundsClear` | signal) { |
| 2591 | function | `execute` | steps, localOnly, resolveStep, checkCapture, progress) { |
| 2612 | arrow | `area` |  |
| 2616 | arrow | `checkDisplay` |  |
| 2633 | arrow | `checkPoint` |  |
| 2646 | arrow | `check` |  |
| 2688 | arrow | `relocated` |  |
| 2755 | arrow | `x` |  |
| 2782 | arrow | `checkKeys` |  |
| 2794 | arrow | `both` |  |
| 2825 | arrow | `starts` |  |
| 2854 | arrow | `clicking` |  |
| 2868 | arrow | `verify` |  |
| 2985 | arrow | `send` |  |
| 3180 | function | `configured` | ) { |
| 3186 | function | `connect` | ) { |
| 3220 | function | `prepare` | ) { |
| 3232 | function | `showStop` | ) { |
| 3241 | arrow | `check` |  |
| 3255 | function | `lookLate` | token) { |
| 3262 | function | `offerStop` | token) { |
| 3377 | arrow | `end` |  |
| 3540 | function | `startListening` | requested, automatic) { |
| 3648 | function | `runWorkflow` | input, voice, failed) { |
| 3670 | function | `waylandCommand` | event, input) { |
| 3705 | function | `waitKeys` | lifted, { signal, window, releasing, ...options }) { |
| 3711 | arrow | `interrupted` |  |
| 3741 | function | `runBrowser` | command) { |
| 3752 | arrow | `check` |  |
| 3805 | function | `forgetLesson` | ) { |
| 3812 | function | `showProgress` | ) { |
| 3825 | function | `saveLesson` | input, current) { |
| 3855 | function | `manageLearning` | input, editor) { |
| 3918 | function | `computerCommand` | task) { |
| 4037 | function | `run` | input, command) { |
| 4156 | function | `windowFor` | file, options) { |
| 4182 | function | `cleanup` | ) { |
| 4301 | arrow | `refresh` |  |
| 4339 | arrow | `toggle` |  |
| 4379 | function | `displayChanged` | _, display, metrics) { |

## Initial review observations

1. **This file is an integration boundary, not a standalone implementation.** The action policy and platform behavior are delegated to focused modules already audited in this folder: Commands, Guard, Providers, pointer/native/Linux input, headless runner, control map, screen capture, workflows, speech and browser helpers.
2. **Main-process IPC is security-sensitive.** A renderer event can eventually affect the microphone, screen, clipboard, filesystem, browser, foreground window or physical input. Each handler needs explicit argument/range checks and current-request validation; preload's narrow bridge is only the first layer.
3. **Async request ownership matters.** Stop, app quit, provider errors and screen/window changes can race in-flight model and native operations. The main-process code must bind completions to the current request/turn so late promises cannot complete or act on a replacement request.
4. **Platform modules are selected conditionally.** GNOME portal, Hyprland/X11, Windows native input, macOS Quartz/AX and headless CLI do not share identical capabilities. Main-process orchestration must not expose an unsupported action simply because a renderer button exists.
5. **A window lifecycle event is not equivalent to request completion.** Hiding/parking the bar, closing a BrowserWindow and quitting the Electron app are distinct lifecycle states; native sessions and pending work require explicit cleanup.
6. **This pass inventories the entire file but does not yet claim every nested callback/handler has been semantically reviewed.** The next pass should trace the request lifecycle, Stop/cancel, provider construction and model/tool response path, followed by window creation, IPC argument validation, screen/voice and shutdown paths.
7. **No runtime claim:** the file was not launched, built or executed. This review did not make a provider request, open a native helper, record audio or touch the user's desktop.

## Batch conclusion

- `app/main.js` is committed and annotated at the module/lifecycle/IPC boundaries.
- This report inventories 70 distinct required modules, 11 literal IPC channel registrations and 187 top-level declarations.
- The file is a large orchestration target; continue with a second function-by-function control-flow pass before marking it fully audited.
- JavaScript syntax is checked separately; tests and runtime behavior were not executed.
