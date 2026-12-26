# File-level code audit — Opensky (batch 4)

**Files covered:** `app/input-guard.js` and `app/headless/capture.js`.

These modules were selected from the uploaded `opensky-main.zip`. The audit is based on reading the source and the associated `test/input-guard.test.js`, `test/headless-capture.test.js` and `test/x11-capture.test.js` test sources. The source files were committed in the implementation path before their documentation-comment update.

This is a source review, not an executed test report. No operating-system input, capture command, installer, model or GitHub workflow was run.

## 8. `app/input-guard.js`

### Responsibility

This module implements input-observation and takeover checks used by desktop and headless action execution. It does not perform the mouse or keyboard injection itself. Instead, it determines whether observed user activity means the agent should pause, creates Windows input event buffers, and ensures text is sent to the foreground window that was selected before the approval wait.

### Code walkthrough

| Function / constant | Actual implementation |
|---|---|
| `limits` | Defines pointer movement thresholds: sensitive 5 logical pixels, standard 10, controller 16. |
| `pointerMode(value, platform)` | Accepts only a known mode; otherwise defaults to standard on Windows and sensitive on other systems. |
| `distance(a,b)` | Euclidean distance between two logical screen points. |
| `movedDuringAction(mode, expected, current)` | Compares movement to a fixed intended point. It does not advance the expected position, so tolerance cannot accumulate as the pointer drifts. |
| `watchMovement(mode)` | Returns a stateful callback for one model-wait interval. The first sample establishes origin and anchor. Sensitive/standard modes enforce a per-sample threshold. Controller mode can follow slow drift at up to 25 logical pixels/second, with a capped sample interval and 64-pixel outer limit. |
| `alignWindowsPointer(target,current,screen,move,mode)` | Converts a logical point to physical coordinates, moves the cursor and then requires an exact final cursor match. It can retry once when the discrepancy is still within the selected movement threshold; it never accepts an approximate click. |
| `idleKeys` | Lists virtual keys treated as stale/idle if already held before the request: lock/input-method keys, selected function/device keys and similar codes. |
| `windowsKeyboard(read)` | Wraps a Windows key-state reader. `begin()` latches pre-existing idle keys and tracks keys already down before a request; `held(key)` discounts a latched key until release/fresh press; `stuck()` detects pre-existing keys that remain down and could affect the action. |
| `windowsKeys(held)` | Iterates down virtual keys 8–222, skipping the specified controller navigation range 0xC3–0xDA. |
| `windowsTyping(held)` | Returns whether at least one qualifying non-controller key is currently down. |
| `windowsClick(point,virtualDesktop,flag,count)` | Builds a Windows INPUT buffer with one absolute pointer-position event followed by the requested button down/up pairs. The point is encoded in Windows' 0–65535 absolute range and rejected unless reverse mapping lands on exactly the requested pixel. It writes event flags and coordinates into 40-byte records. |
| `countPresses(read)` | Tracks left/right/middle/X-button press events, including a press/release that occurred between polling calls. `clicks()` samples all tracked buttons and returns the cumulative count. |
| `modifiers` / `countStrokes(held)` | Counts newly pressed non-modifier keys. Modifier-only activity is ignored; the previous down-set prevents one held key from counting repeatedly. |
| `foreground(active,check,delay,options)` | Waits up to 400 ms for Windows foreground focus to settle. A caller can identify transient windows through `passing()`; the expected window is never skipped. `check()` runs after each 5-ms wait to keep cancellation/takeover checks active. |
| `typeWindowsText(text,driver,check,delay,target)` | Normalizes CRLF/CR to LF, iterates Unicode code points, checks input state, confirms the same foreground window is still active, types one character and pauses 15 ms. A missing/changed target stops further typing. |
| `macText(text)` | Uses `Intl.Segmenter` grapheme segmentation to create macOS text-event chunks. It keeps controls/spaces with neighbors to avoid triggering buttons or double-space punctuation, groups longer text for speed, and splits exceptionally long graphemes into smaller chunks. |
| `waitForRelease(held,allowed,options)` | Waits for prompt-related keys to lift. It rejects on abort, explicit interruption, any mouse press, a new key outside the currently allowed held set, or a 600-ms timeout. It returns only when no key is down and `ready()` is true. |
| `waitForApprovalRelease(...)` | Specializes release checking to Enter plus left/right Shift/Ctrl variants used by the approval shortcut. |
| `waitForEnterRelease(...)` | Specializes release checking to the set of keys captured when Enter submitted a CLI command. |

### Findings

1. **Pointer acceptance is deliberately stricter during actions than during a model wait.** The action helper compares against an intended point and never adopts a near miss. The wait helper has a controller-specific slow-drift allowance but keeps a fixed origin limit.
2. **Windows mouse clicks carry their own coordinates.** The event builder validates the exact integer pixel after 16-bit absolute encoding. A changed virtual desktop or unrepresentable pixel rejects the action rather than clicking a rounded neighbor.
3. **Pre-existing key states are treated differently from fresh presses.** The baseline latch is intended to avoid false takeover from hardware/input-method keys that were already reported down. It does not make those keys safe for typing: `stuck()` remains available because a held key can still alter the text.
4. **Windows controller keys are excluded from typing detection, not all mapped keys.** The test explicitly confirms that a keyboard key still counts even when gamepad key states are also present.
5. **Text input is foreground-window bound.** The Windows helper rechecks the selected target before every character and waits briefly for transient focus changes. It does not continue typing after the active window changes.
6. **Mac chunking relies on Unicode grapheme segmentation.** The implementation keeps emoji/combining/ZWJ graphemes together unless a single grapheme exceeds the event length assumption. It also intentionally avoids sending line breaks/tabs as stand-alone events.
7. **Release gates have required dependencies.** `waitForRelease` expects a non-null AbortSignal with `throwIfAborted()` and an `interrupted()` function in its options. Callers must supply these; the signature does not make them optional.
8. **Controller drift thresholds are asymmetric in time.** The sample interval used for allowance is capped at 150 ms, so a long event-loop pause does not create an unlimited movement allowance; the outer 64-pixel bound still applies.

### Related tests inspected

`test/input-guard.test.js` contains explicit cases for controller-key exclusion, absolute-coordinate mouse input on a multi-monitor virtual desktop, Unicode Windows typing, CRLF normalization, takeover/Stop/focus-change interruption, approval and Enter key-release handling, malformed pointer-mode defaults, pointer threshold/diagonal distance behavior, controller drift and Windows exact-pointer realignment. The remainder of the test file also exercises mouse press edge counting and non-modifier stroke counting. The test source was read; tests were not run.

## 9. `app/headless/capture.js`

### Responsibility

This module provides the CLI's Electron-free display geometry, pointer, foreground-window and screenshot interface. It selects an OS/session-specific backend and returns JPEG data URLs for full frames and PNG data URLs for crops. It is intentionally separate from the UI app's capture mechanism.

### Code walkthrough

| Function / helper | Actual implementation |
|---|---|
| `run(file,args,signal)` | Executes a helper with `execFile`, raw Buffer stdout, 15-second timeout, 64-MiB max buffer and AbortSignal. It normalizes cancellation, missing executable and a specific PowerShell security-software block; other failures return a generic session/permission message. |
| `guard(exec,signal)` | Wraps the injected executor with a cancellation check immediately before launching the capture command. |
| `jpeg(buffer)` / `png(buffer)` | Encodes raw buffers as image data URLs. |
| `fit(width,height)` | Scales a frame so its longest side is at most 1440 pixels without enlarging smaller images. |
| `region(rect,width,height)` | Maps a normalized 0–1000 rectangle into an image's pixel space and clamps it inside the display, retaining at least one pixel per dimension. |
| `windowId(value,format)` | Returns a backend-formatted, nonzero window ID or null when no valid foreground ID can be read. |
| `x11(exec,env)` | Rejects Wayland and missing DISPLAY. Uses xdotool for display geometry, cursor and active-window ID. Uses ffmpeg x11grab for a single screenshot/crop and disables drawing the mouse cursor. |
| `hyprland(exec,env)` | Reuses the Linux driver for monitor bounds/cursor. Uses hyprctl JSON active-window address for focus and grim to capture the named monitor in logical layout coordinates. |
| `quartz()` | Uses koffi FFI to ApplicationServices/CoreGraphics for primary display bounds and cursor location; releases the created CGEvent in finally. |
| `pngSize(buffer)` | Reads PNG width and height from the IHDR byte offsets used by the macOS resize decision. |
| `scratch(work)` | Creates a unique temporary folder and recursively deletes it in finally. |
| `mac(exec,cg)` | Combines CoreGraphics point geometry with screencapture and sips. Full frames become JPEG quality 78 and are resized only when longer than 1440 pixels; crops are captured as PNG through a temporary file. |
| `user32()` | Uses koffi to load user32, attempts per-monitor-v2 DPI awareness, reads desktop metrics and reads the real cursor with GetCursorPos. |
| `shot(kind,rect)` | Generates the PowerShell/System.Drawing screenshot or crop script. It uses the primary screen, builds a Bitmap, copies screen pixels, resizes full frames to 1440 maximum and encodes JPEG quality 78; crop mode saves PNG. |
| `windows(exec,win)` | Invokes powershell.exe with NoProfile/NonInteractive and the generated script. It accepts only base64-looking stdout before decoding; geometry and cursor come from the injected user32 adapter. Crop coordinate fields are coerced to finite numbers before script construction. |
| `createScreen(options)` | Dispatches to macOS, Windows, Hyprland or X11. Unsupported operating systems throw. Linux chooses Hyprland based on HYPRLAND_INSTANCE_SIGNATURE; otherwise it uses X11. |

### Findings

1. **Cancellation is checked at two layers.** `guard` checks before each capture helper launch, while `run` forwards AbortSignal into execFile and maps an aborted command to Cancelled. This protects the case where monitor/geometry discovery was in flight when a request was stopped.
2. **The X11 and Hyprland coordinate systems are deliberately aligned with input drivers.** X11 uses display geometry at origin 0,0; Hyprland reuses the project's Linux driver and its logical monitor origin. Captures omit the mouse cursor.
3. **The macOS backend separates coordinate and image operations.** CoreGraphics supplies logical point coordinates; screencapture handles frame/crop acquisition; sips converts the full frame to the model-sized JPEG. Temporary PNG/JPEG files are removed by scratch() even after a capture error.
4. **The Windows backend uses physical pixels.** user32 requests per-monitor DPI awareness so system metrics/GetCursorPos align with the native input driver; PowerShell separately marks itself DPI-aware before querying PrimaryScreen and copying pixels.
5. **PowerShell crop injection is narrowed to numeric values.** windows.crop() coerces x/y/w/h and rejects non-finite input before calling shot(). The script generator itself interpolates only those numeric values, not arbitrary model text.
6. **The Windows crop path does not call the shared region() clamp.** It calculates crop origin and size in PowerShell. Negative or out-of-range finite values are not explicitly rejected by windows.crop() itself; normal callers are expected to use the validated action/target coordinate flow. Direct callers of createScreen().crop() should not assume it performs the same full bounds validation as the X11/macOS/Hyprland region() path.
7. **The Windows script captures the primary screen.** Unlike the Hyprland backend, it does not enumerate a multi-monitor target display in this code path. The user32 bounds are also the primary/system metrics rectangle. Multi-monitor behavior should therefore be checked against the Windows input helper before assuming all displays are captured.
8. **Output is treated as untrusted until checked.** Windows PowerShell output must match a base64 character pattern before decoding. The specific anti-malware block maps only when the expected FullyQualifiedErrorId line is present; a mere mention of that identifier in stderr is not sufficient.
9. **Temporary-file cleanup is centralized.** The macOS screenshot/convert operations use a unique directory and finally removal, limiting leftover screen content on normal success/error paths.
10. **The adapter does not itself enforce screenshot-sharing consent.** It captures the primary display/current session once called; higher-level approval and mode/permission logic must determine when capture is permitted.

### Related tests inspected

`test/headless-capture.test.js` directly tests normalized scaling and crop clamping; X11 geometry/cursor/focus/ffmpeg arguments; refusal of plain Wayland or missing DISPLAY; Hyprland monitor/focus/grim behavior; macOS CoreGraphics points, screencapture/sips resizing and scratch cleanup; Windows PowerShell capture, DPI marker and finite crop values; malformed output, known AV block mapping, cancellation priority and cancellation during geometry setup. The test uses fake command executors and fake screen/native adapters, so those cases can be tested without launching actual capture tools.

`test/x11-capture.test.js` covers the separate X11 visual smoke-check utility and requires a controlled Xvfb environment; that is not the same as the headless capture backend unit test. No test was executed in this audit.

## Batch conclusion

- Both files are present under `implementations/01-opensky/source/`.
- Implementation-specific explanatory comments were added without intentionally changing executable statements.
- Syntax parsing passed after annotation (syntax-only, not runtime verification).
- Related test sources were inspected, but no test command, desktop capture, pointer/key action or application was run.
- Next Opensky files to review should include `app/commands.js` and `app/headless/cli.js`; they define the action grammar and connect these lower-level helpers into the end-to-end headless request lifecycle.
