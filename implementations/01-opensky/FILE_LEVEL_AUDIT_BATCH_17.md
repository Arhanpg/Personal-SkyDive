# File-level code audit — Opensky (batch 17)

**Files covered:** app/pointer.js, app/native.js, app/linux.js.

All three original source files were imported from the uploaded opensky-main.zip into implementations/01-opensky/source/ before the comment pass. Their original ZIP member Git blob IDs were checked against the upstream source files and matched. Implementation-specific comments were added afterwards.

This audit follows the complete three source modules and the relevant test sources: test/pointer.test.js, test/linux.test.js, test/mac-typing.test.js, test/mac-scroll.test.js and test/windows-extended-keys.test.js. JavaScript syntax parsing passed after annotation. No native API, pointer, key, wheel event, app, test or live desktop session was run.

## 38. app/pointer.js

### Responsibility

Coordinates temporary borrowing of the one physical OS pointer and capture-time hiding of the Opensky overlay. It is separate from the driver: the caller supplies the platform input driver, a current cursor reader, coordinate conversion and delay. Its purpose is to let the agent click a known point while returning the pointer to where the person's hand left it.

### Constants and coordinate helper

- wheelRest = 100 is the Windows settling delay used to avoid browser/desktop apps processing a wheel event twice when the pointer was moved shortly before the scroll.
- gridPoint(bounds,{x,y}) converts normalized 0–1000 coordinates into the driver's screen pixel space. The last grid value maps to the final pixel inside the selected monitor; display origin x/y are added.

### Pointer class

- constructor({driver,cursor,toScreen,delay}) stores injected dependencies. By default toScreen is identity and delay uses Node's timer promise.
- free(check) waits until no mouse button is held. It calls the injected check() before each read, polls every 50 ms and makes at most 100 attempts (approximately five seconds). A still-held button means takeover and throws without moving the pointer.
- borrow(target,check,act,rest) performs the actual short pointer loan:
  1. calls free() to avoid borrowing during an existing drag;
  2. saves the current/home pointer position and converts the normalized target through toScreen();
  3. moves the pointer to that target;
  4. when supported, pins the pointer (Windows uses ClipCursor);
  5. waits the caller-supplied rest interval, default 15 ms, then checks cancellation/takeover and held mouse state;
  6. reads the current pointer; when the point is no longer at the requested target, it moves back to the target and repeats the safety check;
  7. invokes act(place) once and waits another 30 ms for the OS/app event to settle;
  8. in finally, unpins and reads the actual pointer location, estimates movement by the person relative to the borrowed target, and restores the original home point adjusted by that movement.
- The hand-movement estimate is clamped heuristically: a displacement over 200 pixels or a reading that is exactly back at the saved home point is treated as stale/implausible and reset to zero before restoration.

### Unseen class

- constructor({win,needed,showing,delay}) stores the Electron window, whether the platform requires it to be hidden for capture, whether it is currently showing, a delay and a concurrent-read counter.
- read(picture) calls the screenshot function directly if hiding is unnecessary, the window is not showing or it is destroyed. Otherwise:
  - the first overlapping read sets the overlay opacity to zero;
  - each read waits 120 ms for a fresh picture;
  - all reads share that hidden period;
  - the last reader to finish restores opacity to one in finally, including when a screenshot promise rejects.

### Review observations

1. The mouse is not borrowed during an existing drag. The method polls physical button state before moving; a drag that remains held for about five seconds is rejected.
2. A borrowed click is not replayed. act() is called only once. A thrown/uncertain click is propagated after finally restores the pointer, rather than retried.
3. Movement during the loan is partly preserved. The pointer is restored to home plus the measured displacement while it was at the target. The 200-pixel sanity bound avoids sending it across the desktop when the cursor reader appears stale.
4. Windows pointer pinning is exception-safe for the main action region. Once pin() has run, unpin() is called in finally for success and failure; the native driver also verifies the pointer before SendInput.
5. The pre-try initial move is a lifecycle edge. The initial driver.move(place) occurs before the try/finally region. If that move partially changes the cursor and then rejects, this method will not execute the restoration block. The driver normally throws on a failed move, but this edge should remain in mind if a platform adapter can partially move before reporting failure.
6. The hand-offset restoration is heuristic. A deliberate movement above 200 px during the short loan is discarded, and a cursor reading equal to its original position is treated as stale. This is a conservative compromise rather than a perfect reconstruction of the physical hand trajectory.
7. Concurrent capture reads do not flicker the overlay repeatedly. The read counter keeps opacity at zero until the last screenshot completes. The counter is decremented in finally.
8. Opacity hiding is not content protection. It only hides the overlay for the screenshot interval; other capture APIs/platforms may have different visibility rules.

### Related test source inspected

test/pointer.test.js includes named cases for borrowing the mouse and returning it; honoring different rest durations before input; preserving plausible hand movement while still clicking the intended target; Stop during the loan; Stop or changed-target checks during corrective movement; a drag starting during the borrowed interval causing release/no click; a failed click not being repeated while the pointer still returns; Windows pin/unpin on success and error; stale/late cursor readings not moving the cursor across the screen; waiting for drag release and giving up without touching the pointer; hiding an overlay for screenshots only when required; restoring opacity after capture rejection and overlapping reads.

The fixture uses an in-memory mock driver and pointer state; it does not operate a real mouse. The tests were inspected but not executed.

---

## 39. app/native.js

### Responsibility

Provides the direct in-process macOS Quartz and Windows user32/SendInput drivers. No shell/helper executable is used for the actual input path. It also attaches a shared canonical shortcut sender that guarantees modifier release attempts.

### Shared mapping and helpers

- Imports Koffi for FFI and the shared input-guard functions for key/button state, Windows event construction and prompt-release gates.
- Imports normalizeShortcut() from the common command grammar.
- The keys map stores two codes per supported key: macOS virtual key code and Windows virtual-key code. Navigation keys, modifiers and punctuation are fixed explicitly; letters and digits are filled by deterministic code tables.
- quartz() or windows() is selected once based on the current platform.

### macOS driver: quartz()

Binds these ApplicationServices/CoreGraphics APIs through Koffi:
- CGEventCreateMouseEvent, CGEventCreateScrollWheelEvent;
- CGEventCreateKeyboardEvent, CGEventKeyboardSetUnicodeString;
- CGEventSetFlags, CGEventSetIntegerValueField, CGEventPost;
- CFRelease;
- CGEventSourceSecondsSinceLastEventType, CGEventSourceButtonState, CGEventSourceCounterForEventType.

Behavior:
- emit(event,place) posts an event to the requested event tap and releases its CF reference.
- typing() treats a very recent key-down event from the hardware source (less than 32 ms) as user typing; Opensky's own text path posts through the HID/source path so those generated events do not become a false takeover.
- pressing() checks left/right/other mouse button state.
- clicks() sums event counters for selected mouse-button event types; strokes() reads the keyboard event counter. The Guard compares counter deltas rather than reading key content.
- move(point) posts a mouse-moved event.
- click(point,button,count) sends a complete mouse-down/mouse-up event pair per click; right-click chooses the secondary-button event types.
- scroll(dy) sends a pixel-distance scroll event with the sign inverted to match the app's normalized scroll convention.
- key(code,down,mask) creates a key event, applies modifier flags and posts it.
- type(events) sets a Unicode string on each synthetic key-down/key-up event using UTF-16LE bytes and the HID event source.

### Windows driver: windows()

Binds the OS input/window/display APIs from user32.dll and DWM:
- physical pointer and monitor functions: SetCursorPos, GetCursorPos, MonitorFromRect, GetMonitorInfoW, GetSystemMetrics, ClipCursor;
- native input: mouse_event, SendInput;
- focus/window stack: GetForegroundWindow, SetForegroundWindow, GetTopWindow, GetWindow, GetWindowLongW, GetWindowThreadProcessId, GetGUIThreadInfo;
- keyboard layout/scancode APIs: GetKeyboardLayout and MapVirtualKeyExW;
- window state/name functions: IsWindowVisible, IsIconic, GetClassNameW, GetWindowRect;
- DWM attributes: DwmGetWindowAttribute.

The adapter also wraps Windows key state through windowsKeyboard(), countPresses() and countStrokes().

Important nested helpers and exposed behavior:
- cloaked(window) reads DWM CLOAKED (attribute 14); standing(window) requires visible, not minimized and not cloaked.
- className(window) reads the window class into a bounded UTF-16 buffer; rectangle() decodes signed RECT coordinates.
- monitorInfo(rect,extended) uses MonitorFromRect without nearest-monitor fallback, so the caller must identify a real containing monitor; GetMonitorInfo returns monitor geometry.
- inBrowser() identifies known Chromium/Mozilla focused GUI child classes so newline typing can avoid accidental message submission.
- key(code,down,unicode) creates one 40-byte INPUT record. Non-Unicode key events use the active window's keyboard layout to derive scan codes and set extended-key flags for navigation/Delete/Windows keys; Unicode events use KEYEVENTF_UNICODE. A SendInput failure throws.
- latest() enumerates at most 1,000 windows from the top of the z-order, skips hidden/minimized/cloaked, topmost, tool/no-activate and desktop/shell surfaces, and returns the first ordinary window owned by a different PID.
- desktop(window) identifies the Windows desktop surfaces; frameOf(window) excludes desktop/taskbar classes and prefers DWM extended frame bounds over the outer GetWindowRect.
- cursorPixels() reads signed desktop-pixel coordinates and throws on API failure.
- monitorPixels(estimate,scale) maps an Electron DIP estimate to the exact physical monitor rectangle, accepting only a rectangle whose components agree within the supplied scale tolerance. It never uses the approximate estimate as an input point.
- primaryScreen() scans up to 64 display devices and returns an index only when exactly one active primary display is found.
- screenNumber(bounds) matches exact physical monitor rectangle and device name against active Windows display enumeration, rejecting duplicates/ambiguous identities.
- leftOut(handle) detects the DWM display affinity mode intended to exclude a window from capture; resize(handle,width,height) invokes SetWindowPos with fixed flags, not a shell command.
- typing(), beginInput(), keyStuck(), pressing(), clicks(), strokes(), enterHeld() and heldKeys() expose the state the Guard/CLI needs without returning user-entered text.
- move(point) uses SetCursorPos and throws when Windows refuses it.
- pin(point) clips the pointer to a one-pixel rectangle; unpin() clears that clip.
- click(point,button,count) uses shared windowsClick() byte-buffer construction to build absolute-coordinate MOUSEINPUT records. If the pointer is pinned, it checks the actual cursor still equals the target before SendInput. It requires SendInput to accept every record.
- scroll(dy) sends one mouse wheel event using mouse_event.
- type(value) sends each UTF-16 code unit as Unicode key down/up events. For browser newlines, it invokes Shift+Enter instead of Return so a partial message is not submitted.

### Shared shortcut sender: driver.press(value)

- Normalizes the chord with normalizeShortcut(), splits on plus and verifies no more than five key components.
- All non-final components must be recognized modifiers; every key must exist in the shared map.
- Builds a cumulative modifier mask and presses chord components in order.
- A finally block releases all successfully held components in reverse order while updating the mask. It continues attempting releases even when one release operation throws; the first release error is rethrown afterwards.
- This is the common point used by the headless/desktop runner to avoid a stuck modifier after a failed native press.

### Review observations

1. Mac physical typing checks do not read the text content. They use recent hardware key-event timing and counters; generated Unicode text is posted through a separate source so it does not become a false takeover.
2. Mac click/scroll/key events are per-call native events. The emit() helper releases each CoreFoundation event as soon as it has been posted.
3. Windows input uses absolute physical pixels. The native driver and input-guard's 16-bit coordinate construction share virtual-desktop metrics; the pointer helper can temporarily pin the cursor to the exact target while sending.
4. Windows window restoration filters out shells and overlays. latest() avoids taskbar, desktop, tool windows, no-activate surfaces and Opensky's own process; frameOf() uses visible DWM bounds rather than invisible resize borders.
5. Display identity is strict. The monitor selection helper fails closed when the estimate is not a physical monitor match; primaryScreen() and screenNumber() refuse ambiguous enumeration results.
6. The browser newline behavior is deliberate. Newline inside an editor uses Shift+Enter rather than Return, preventing premature submit/send before the remainder of the text is typed.
7. Shortcut release is best-effort but exhaustive. The driver attempts to release each successfully pressed component even when a prior release operation throws, then surfaces the first release error.
8. Koffi APIs are loaded at module initialization. If the expected native symbols/permissions are unavailable, importing the driver may fail before a run begins; callers/tests need platform-specific setup.
9. monitorInfo() expects the estimate to identify a monitor already; it explicitly passes no nearest-monitor fallback. Callers must use the right bounds/scale before using cursor or screenshot mappings.
10. Native input success is not semantic success. SendInput/CGEventPost confirms dispatch to the OS event stream, not that an app accepted the click or typed content. Guard screenshot/AX postconditions are a separate layer.

### Related test sources inspected

- test/mac-typing.test.js loads the Mac driver against a fake Koffi/Quartz event API. It tests modifier cleanup after a failed press, text consumed one character at a time by Calculator, emoji/accents/combining/ZWJ graphemes, long-text chunk sizing, line-break/tab/space grouping and not misclassifying Opensky's synthetic typing as physical input.
- test/mac-scroll.test.js is macOS-only and intercepts the posted CoreGraphics wheel event to assert exact distance and direction for positive/negative/small/large scroll values. It does not send a live scroll to an app.
- test/windows-extended-keys.test.js loads Windows native.js against fake user32/DWM functions. It tests shell/taskbar filtering, visible/minimized/cloaked state, topmost ordinary application selection, failure reporting, secondary-monitor pointer pinning, signed physical coordinates and stale display rejection, maximized-window DWM frame bounds, Unicode SendInput events, layout-specific scancodes, browser newline behavior, exhaustive modifier release and extended navigation-key flags.
- test/share.test.js also imports the native screen-number/primary-screen helpers for display-selection tests.

The sources were inspected; the tests were not executed.

---

## 40. app/linux.js

### Responsibility

Implements Linux app launch, shortcut normalization, focus/window inspection and native input for supported desktop sessions:
- GNOME Wayland: dedicated Mutter/GNOME bridge;
- Hyprland Wayland: wtype, wlrctl and hyprctl;
- X11: xdotool.
Other Wayland compositors (for example KDE Plasma Wayland) are explicitly reported unsupported by this driver.

### Process and shortcut helpers

- run(file,args,stdin,signal) uses execFile with no shell, six-second timeout, 48-MiB output cap and AbortSignal. If AbortSignal interrupts a process, it waits for child close before rejecting so partial key sequences can finish/release. A wl-copy process has its inherited stderr pipe destroyed because the clipboard owner outlives the short-lived invocation.
- symbols maps shared key names such as Return, Tab, BackSpace, arrows, Page Up/Down and punctuation to Linux/X11 symbols.
- modifiers maps primary/ctrl, alt, shift and meta to ctrl/alt/shift/super.
- chord(value) canonicalizes key aliases through the shared shortcut normalizer, permits at most four modifiers and one alphanumeric or listed punctuation/navigation key, and throws Unsupported shortcut for malformed/unsupported combinations.

### Application launch helpers

- apps contains fixed launch commands for file manager, browser, mail, calculator, calendar, notes, Chrome/Chromium variants, music, Slack, Discord, camera, settings and text editor.
- gnomeApps changes settings to GNOME Control Center.
- desktopSettings contains fixed KDE/Cinnamon/XFCE/MATE settings executable names.
- desktopApps(env) selects Omarchy/Hyprland defaults or the current desktop's control center; unknown desktop IDs default to the GNOME-style table.
- start([bin,...args]) detached-spawns one allowlisted program with ignored stdio/no shell. It resolves on spawn and rejects with the failing binary name; the original process error is retained as cause so launch fallback can inspect ENOENT.
- launch(name,list) rejects unknown IDs, attempts fixed alternatives in table order, and advances to the next executable only for ENOENT. An installed program that fails for another reason does not cause a different application to launch.

### Hyprland focus policy strings

- barRules contains a bundled Lua policy for Opensky's own bar: no animation/focus-follows-mouse and a controlled initial-focus rule for the specific XWayland window title/flag.
- quietBar reuses those rules with a temporary no-initial-focus mode, then disables it after 400 ms.
- giveBack(window) creates a fixed Lua sequence that remembers the cursor, focuses either a known window address or last window, and moves the cursor back if it was inside the now-focused window. It is intended only for trusted internal focus restoration.
- These are fixed app-owned policy fragments, not arbitrary model strings.

### Session construction: linux(env,exec,keys)

1. If isGnomeWayland(env) is true, use gnome() and adapt its launch and shortcut methods. GNOME key actions validate the shared chord before forwarding the key array.
2. Otherwise identify:
   - hypr: HYPRLAND_INSTANCE_SIGNATURE present;
   - x11: DISPLAY present, not Hyprland, no WAYLAND_DISPLAY and XDG_SESSION_TYPE empty or x11;
   - unsupported: a Wayland display is present but not Hyprland/GNOME.
3. supported() throws an explicit "requires GNOME, Hyprland or an X11 session" error before unsupported input operations.
4. dispatch(expr,...options) runs a Hyprland dispatcher and requires exact "ok".
5. script(lua,signal) runs a bundled Hyprland Lua block with a signal and also requires exact "ok".
6. hyprWindow(signal) reads hyprctl -j activewindow, parses JSON and returns only validated PID, opaque 0x address, optional xwayland boolean and frame geometry. It deliberately does not return the active window title.
7. target(window) builds the stable local PID:address identity while excluding Opensky's own PID.
8. hyprMonitor(signal) reads hyprctl -j monitors and requires exactly one active output. It converts monitor physical dimensions into logical width/height using scale and rotation metadata.
9. hyprWindowAt(signal) combines active-window identity and monitor geometry for the Guard/target binder.
10. x11Focus(signal) uses xdotool getwindowfocus -f, rejects reserved XIDs 0/1 and validates a 32-bit unsigned ID.
11. windowAt(signal) obtains the focused child and the outer window geometry; it rereads focus afterwards and returns null if the keyboard focus changed during the geometry query.
12. The returned driver exposes session flags, the matching app launcher, typing(), keyboard-target/window/frame functions, approval key support, activeWindow, release, cursor/monitor/screenshot and input methods.
13. Hyprland approval keyboard support reports whether the active target is XWayland; X11 uses its normal keyboard path.
14. release(signal,window) restores the last/target window through the fixed giveBack() Lua helper only on Hyprland.
15. Hyprland provides steady() and quiet() bar-rule installation methods; X11/other sessions do not expose them.
16. cursor() parses JSON cursor position; monitor() returns the validated single output; screenshot() uses grim for the chosen output.
17. move({x,y}) requires safe integer coordinates. Hyprland uses a validated numeric dispatch expression; X11 calls xdotool mousemove.
18. click(_,button,count):
    - Hyprland calls wlrctl pointer click once per requested count;
    - X11 uses xdotool click with --clearmodifiers, repeat count, a short single-click delay and fixed left/right button IDs.
19. scroll(dy) maps the requested amount through shared scrollSteps(). Hyprland calls wlrctl; X11 uses xdotool wheel buttons, with --clearmodifiers.
20. press(value,signal,expected) validates the chord first. Hyprland rechecks PID/address against expected before wtype and maps super to logo; X11 uses xdotool with cleared modifiers. If a cancelled X11 command may have left a partial chord, it explicitly key-ups the key and modifiers without the cancelled signal.
21. type(text,signal,expected,check):
    - Hyprland optionally runs caller check, reads the current active window, requires same expected target and known XWayland state, then refuses typing into an XWayland app; supported native Wayland typing is sent through wtype stdin.
    - X11 delegates to the spare-key helper for character-layout needs and invokes xdotool type via stdin with modifier-clearing/delay. It passes AbortSignal through the helper path.

### Review observations

1. No shell is used for Linux input/launch. Native helpers use fixed executable names and argument arrays; typed content is passed through stdin or dedicated APIs.
2. Abort handling considers partially emitted key events. The execFile wrapper waits until the child has closed before rejecting an abort, giving the helper time to finish/release any key sequence it had already started.
3. GNOME Wayland is a distinct implementation. It does not fall back to X11 tools just because DISPLAY or XWayland exists.
4. Hyprland is stricter about monitor topology. This particular input helper requires exactly one active output; multi-output sessions are rejected instead of guessing which coordinate space a click should use.
5. Window titles are omitted from Hyprland focus records. The module exposes only PID, address, XWayland flag and geometry; malformed JSON returns unknown rather than echoing private titles.
6. X11 focus is read directly rather than inferred from the window manager active-window property. It verifies focus again after geometry is collected to avoid associating a key target with a window that lost focus mid-query.
7. Wayland XWayland text entry is refused under Hyprland. If a target is an XWayland client, the type path throws rather than risking layout corruption or sending text elsewhere.
8. Hyprland release is not a generic focus switch. It returns focus to a specific compositor address or the prior last window, then restores the cursor only when it was over the target window. The code should only ever receive internally observed addresses.
9. App fallback is deliberately narrow. Chrome/Chromium aliases are tried only when a candidate executable is missing; an installed app that cannot start is not bypassed by launching another browser.
10. The Lua strings are part of the trusted input surface. The current callers use fixed bundled snippets and validated values; do not broaden these APIs to accept raw model-generated Lua.
11. Potential X11 environment edge: when a process has neither a recognised X11 display nor a Wayland display, unsupported is false and some X11-backed methods may still try xdotool before receiving a helper/session error. Supported-session detection is explicit for other Wayland compositors; environment/setup errors remain a separate runtime check.
12. No command result proves the app handled the event. The driver sends input; Guard/capture postconditions remain responsible for verifying that the target actually changed.
13. No Linux input, terminal command, GUI app launch, compositor Lua or clipboard operation was executed in this audit.

### Related test sources inspected

- test/linux.test.js covers session selection (native X11 vs other Wayland), X11 focus/window geometry validation, Hyprland active-window and monitor validation, single-output requirement, focus release/cursor restoration, Opensky bar rules, native Wayland text target identity, Stop during focus lookup, rotated/fractional-scale monitor coordinates, integer-only dispatch and text-over-stdin, X11 command isolation, modifier clearing on click/wheel, cancelled shortcut release, meta-to-logo/super mapping, rechecking Hyprland focus after a slow guard, Chrome/Chromium fallback rules and desktop-specific Settings launching.
- test/mac-typing.test.js loads the Mac driver against a fake Koffi/Quartz event API. It tests modifier cleanup after a failed press, text consumed one character at a time by Calculator, emoji/accents/combining/ZWJ graphemes, long-text chunk sizing, line-break/tab/space grouping and not misclassifying Opensky's synthetic typing as physical input.
- test/mac-scroll.test.js is macOS-only and intercepts the posted CoreGraphics wheel event to assert exact distance and direction for positive/negative/small/large scroll values. It does not send a live scroll to an app.
- test/windows-extended-keys.test.js loads Windows native.js against fake user32/DWM functions. It tests shell/taskbar filtering, visible/minimized/cloaked state, topmost ordinary application selection, failure reporting, secondary-monitor pointer pinning, signed physical coordinates and stale display rejection, maximized-window DWM frame bounds, Unicode SendInput events, layout-specific scancodes, browser newline behavior, exhaustive modifier release and extended navigation keys.
- test/share.test.js also imports the native screen-number/primary-screen helpers for display-selection tests.

These tests were inspected as source; none was executed.

## Batch conclusion

- The three original driver files were imported first; their uploaded ZIP blob identities matched the source files used for import.
- Implementation-specific comments were added to pointer, Quartz/Windows native and Linux session drivers.
- All three annotated JavaScript files passed syntax parsing.
- The relevant pointer, Mac typing/scroll, Windows extended-key and Linux session test sources were inspected but not executed.
- No live cursor/keyboard/wheel input, application launch, X11 command, GNOME bridge, Hyprland Lua or native Koffi call was run.
- Opensky progress is now 40 of 671 archive entries. The remaining 631 entries in Opensky and the other nine uploaded projects are pending.
