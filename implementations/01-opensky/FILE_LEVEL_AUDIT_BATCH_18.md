# File-level code audit — Opensky (batch 18)

**Files covered:** app/gnome.js, app/wayland.js, app/x11-keys.js.

All three source files were read from the original uploaded opensky-main.zip. Their raw ZIP-member Git blob SHA-1 hashes were calculated directly from the archive and matched the upstream source blobs before import. The sources were then committed and annotated with implementation-specific comments. This report is based on those exact ZIP contents, not the auto-commented extraction copies.

| File | Raw ZIP Git blob SHA-1 | Uploaded source bytes |
|---|---|---:|
| app/gnome.js | 5ec760b9d71d5daa77051c30089ac3178d3cf857 | 14,522 |
| app/wayland.js | 9534656f4d0ff9b5498cf441f95707e4ea02d173 | 4,362 |
| app/x11-keys.js | 424865f9f4bf08869b31248d71c4ee79a32f758c | 4,927 |

JavaScript syntax parsing passed after annotation. Test sources were inspected but not executed. No GNOME portal, Python helper, compositor command, clipboard write, keymap change or desktop input was run.

## 41. app/gnome.js

### Responsibility

Provides the GNOME Wayland screen/input driver through the system desktop portals. GNOME does not let an ordinary application freely capture the desktop or inject arbitrary input, so one isolated Python helper owns a user-approved portal session. Node communicates with it through newline-delimited JSON messages plus framed raw BGRA image payloads.

The module also identifies GNOME/Hyprland sessions that need Electron's X11 overlay backend and maps the portal-selected display/pointer coordinates into Electron's display coordinate space.

### Platform/relaunch helpers

- isGnomeWayland(env) requires WAYLAND_DISPLAY, excludes Hyprland and checks the colon-separated XDG_CURRENT_DESKTOP list for GNOME.
- usesX11Overlay(env,platform) is true only on Linux when the session is Hyprland or GNOME Wayland. This identifies the Electron overlay/window backend; it does not say the desktop input itself is X11.
- needsX11Relaunch(env,argv,platform) requests one Ozone-X11 relaunch unless the process is already being stopped or an explicit --ozone-platform option is present.
- relaunchX11(app,options) appends --ozone-platform=x11. A regular installation uses app.relaunch()/app.exit(). A packaged AppImage is started from its outer APPIMAGE path with detached spawn before the temporary mounted application exits, so the child can still access the executable and its runtime.

### Portal display mapping

- portalDisplay(displays,selected) rejects missing/unpositioned/non-finite selections and finds exactly one matching Electron display. It first tries exact geometry; then it accounts for larger GNOME text scale, where Electron divides the rectangle and rounds the result outward. It compares plausible integer GNOME drawing factors and allows at most one pixel of rounding difference. Zero or multiple matches return null.
- portalPoint(point,selected,display) converts the portal pointer's selected-monitor coordinates to the matched Electron display's screen coordinates.
- portalSource(sources,displays,selected) resolves a PipeWire portal source only when the display is uniquely identified and its ID is a valid non-negative safe integer. The display_id must match exactly one source.

### Portal class

Portal is the lifecycle owner for one system portal permission/session.

- constructor stores the injected spawn function and idle timeout (90,000 ms), pending request Map, request ID counter, pointer-touched flag, permission-token storage interface, and callbacks for unexpected session end.
- open() is the explicit permission entry point: it sets allowed and calls resume().
- resume() refuses when allowed is false, returns the in-flight opening promise if one exists, otherwise calls connect(). A failed still-current opening closes the Portal; an obsolete failure is not allowed to close a newer session.
- connect() creates a unique turn identity and waits for any earlier helper to exit before opening a replacement. It constructs a minimal child environment containing PATH plus only HOME/USER/language/display/Xauthority/D-Bus/XDG/locale/PipeWire settings. Provider keys and arbitrary parent environment are not inherited.
- The helper path resolves gnome-portal.py from the project app directory and adjusts app.asar to app.asar.unpacked for packaged resources.
- It starts /usr/bin/python3 with -I -B and stdin/stdout/stderr pipes. The isolated interpreter avoids loading user-site Python packages or writing bytecode.
- It waits for a ready event before treating the helper as connected. It then sends start with the saved permission token unless skipRestore says not to reuse one; the returned monitor bounds become this.bounds.
- A rejected/missing Python executable is translated into an install-python3 hint. stderr is held only in a 2,000-character rolling buffer so missing python3-gi/portal namespace errors can be mapped to a useful package hint. Other details are not passed through as raw window content.
- The stdout parser accepts both JSON lines and subsequent binary frames. A JSON header that declares width/height/bytes must use safe integers, positive dimensions, exactly width*height*4 bytes and no more than 256 MiB. The parser buffers split/coalesced pipe chunks and resolves the matching request only after the complete frame bytes arrive.
- JSON event handling:
  - ready resolves the initial connection handshake;
  - token saves the reusable portal permission token and clears skipRestore;
  - incomplete clears only the same saved token that this connection tried to restore, with a fail-safe skipRestore flag if settings access fails;
  - closed ends sharing;
  - ordinary request responses are routed by ID through settle().
- ended() checks the current turn, preserves the first failure reason, closes the session and notifies the unexpected-end callback. Late child output from an obsolete turn is ignored.
- rest() starts/restarts the 90-second inactivity timer; expiry disconnects the session and releases the portal resource.
- settle(message,image) looks up the pending request by ID. Unknown keyboard layout is converted into a paused/user-facing error; other errors reject; successful frame response includes the attached image.
- send(op,values) allocates a local request ID, stores resolve/reject in the Map and writes one JSON line to the helper.
- call(op,values) requires the same allowed/current opening promise, resets the idle timer and sends one operation.
- close(message) disables future reconnect and delegates cleanup to disconnect().
- disconnect(message) clears timers and all active turn/session references before teardown, closes stdin for a contacted helper, schedules SIGKILL after three seconds if it does not exit, kills an uncontacted helper immediately, rejects all pending request promises and clears the Map.

### GNOME runner adapter

gnome(options) adapts Portal into the platform interface used by the rest of Opensky:

- Exposes gnome=true and windowTypes so the bar is a utility window and the overlay is a toolbar.
- typing() exposes the portal's physical-input touched flag.
- open(), ready() and close() manage the permission/session lifecycle.
- release() clears the touched flag and asks the portal to settle the event that started the command; reviewed() marks an action as reviewed.
- cursor() gets the portal pointer and refreshes touched; monitor() returns the portal-approved monitor.
- leaving(area) tells the helper the bar is leaving a screen area so the next screenshot can exclude the transition frame.
- screenshot() returns the portal's raw BGRA frame.
- move(), click(), scroll(), press(), typable(), type() and paste() issue correlated portal operations. press() maps canonical shortcut names to the XKB symbols table; scroll() converts distance into 100-unit steps.

### Findings

1. **The GNOME path is consent-based and session-scoped.** The user approves the desktop portal, and one helper process holds that session. It is not implemented by calling arbitrary desktop-wide APIs from the Electron process.
2. **The helper environment is intentionally narrow.** It does not inherit API keys, provider environment variables, arbitrary PATH settings or AppImage library overrides. This reduces credential leakage and avoids the AppImage runtime shadowing system Python modules.
3. **Permission-token restoration is conditional.** A token is stored for a later launch, but an incomplete/expired grant can clear only the token used by that current connection. Late replies are protected by turn identity.
4. **Frame payloads are validated before allocation/attachment.** Width, height and byte size must be safe, internally consistent and below the 256-MiB limit; incomplete frames cannot resolve a request.
5. **The stdout protocol is mixed-mode.** JSON messages are newline-delimited, but image bytes follow a header as a separate raw frame. The incremental parser is necessary because Node stream chunks do not preserve message boundaries.
6. **Stop cannot reopen sharing.** allowed is set only by open(); close() resets it before disconnect. Old child events and late requests are rejected by the turn identity.
7. **Idle sharing expires.** After 90 seconds without portal operations, rest() disconnects the session. A later explicit action can reopen it and obtain a new GNOME permission if needed.
8. **Display mapping requires a unique monitor.** Larger-text rounding is supported, but an ambiguous display/source never resolves to the first item in a list.
9. **Raw BGRA is intentionally preserved for the capture caller.** This backend avoids a lossy encode/decode step inside the portal adapter, but the upstream screenshot consumer must understand the raw image format.
10. **Potential helper dependency:** gnome-portal.py and its Python GI/PipeWire/portal packages are required runtime components. The JavaScript source alone does not establish that these system packages are installed.
11. **The helper is started with an absolute Python executable path.** This is deterministic, but a distribution that installs Python elsewhere must satisfy the expected /usr/bin/python3 path or the adapter fails closed with an install hint.
12. No real portal dialog, screen share, permission token, PipeWire frame, pointer or keyboard action was used in this audit.

### Related test source inspected

test/gnome.test.js includes cases for GNOME/Wayland session detection; overlay window types; unique secondary-display/source matching; larger GNOME text scale and pointer conversion; portal pointer/key-layout validation; unknown layout handling before paste; token reuse and environment filtering; failed token persistence; incomplete/late grant not erasing a different choice; bar-leaving notification; settle/review behavior; malformed portal responses and pending frame rejection; stream frames split across chunks followed by a response; declined/stopped sharing and retries; missing system-package diagnostics; idle timeout; Stop before/during portal startup; waiting for prior helper exit; killing a helper that ignores Stop; unexpected share end; and the GTK wheel forwarding behavior.

test/linux-launch.test.js also exercises the AppImage relaunch path, regular Linux launch safety and Ozone-X11 relaunch decisions. These tests use mocked child processes/portal responses and selected platform-specific cases; they were inspected but not run.

---

## 42. app/wayland.js

### Responsibility

Provides an explicitly opt-in, local-only action path for Niri and Sway Wayland. It intentionally does not provide generic mouse/keyboard automation because focus observation cannot guarantee atomically which window will receive a key event. It accepts only scroll and full-screen copy_region.

### Functions

- scrollSteps(dy) rounds a non-zero requested scroll to 100-unit steps while preserving direction and always returns at least one step for non-zero input.
- focused(node) searches the Niri/Sway tree recursively, including floating_nodes, and returns a node only if focused===true and it has a PID.
- waylandCommands(env,exec) is enabled only when OPENSKY_WAYLAND_LOCAL equals "1" and WAYLAND_DISPLAY exists. It requires exactly one of niri/Sway and the matching socket environment variable; it rejects Hyprland and GNOME.
- read(request,signal) queries niri msg -j or swaymsg -r -t with AbortSignal and parses JSON. Parse errors are sanitized to a generic session error rather than exposing a private window title.
- active(signal) reads the current focused window and validates its integer ID/PID; Niri also requires is_focused===true.
- target(signal) requires exactly one logical/active output, obtains active focus, excludes Opensky's own process and returns the local output/id/PID identity.
- send(step,previous,signal,hide):
  1. checks AbortSignal;
  2. rejects everything except scroll or copy_region;
  3. allows copy_region only when it means the entire 0,0,1000,1000 screen;
  4. checks that the IPC socket belongs to Opensky (the current active PID must be process.pid);
  5. hides the bar through the supplied callback;
  6. waits 50 ms and rechecks the original output/window/PID;
  7. for scroll, sends wlrctl pointer scroll using scrollSteps();
  8. for copy_region, captures PNG from the original output with grim, rechecks focus/output after capture, rejects empty images and passes the image bytes to wl-copy.
- Exports waylandCommands and scrollSteps.

### Findings

1. **This is not a general automation backend.** It deliberately cannot type, press keys or click; it only handles local scrolling and full-screen copy.
2. **Explicit opt-in is mandatory.** OPENSKY_WAYLAND_LOCAL=1 is required, plus unambiguous Niri/Sway session/socket variables.
3. **Exactly one output is required.** Multiple displays or ambiguous output selection are refused rather than inferring which monitor to target.
4. **It never forces focus back.** It checks the current active window before and after hiding the bar and before the clipboard write; if focus/output changes, it refuses.
5. **The screenshot-to-clipboard operation is ordered carefully.** It rechecks after grim and before wl-copy, so a Stop or window change during capture will not intentionally replace the clipboard.
6. **Window titles are not included in parse errors.** Malformed compositor responses yield a generic error.
7. **Potential tiny race:** like most external-process workflows, a user could change focus in the interval between the final target check and the actual wlrctl/wl-copy process dispatch. The implementation narrows this interval but does not possess an atomic compositor transaction for focus plus input.
8. No compositor IPC, screenshot, scroll or clipboard write was executed.

### Related test source inspected

test/wayland.test.js checks the explicit opt-in/session/socket rules; ensuring this local-only path does not grant the model-facing driver Wayland input; rejection of ambiguous displays/stale focus/session mismatch; rejection of partial captures before hiding the bar; sanitized malformed IPC errors; fixed-argv scroll/capture on one output; and ensuring a focus change or Stop during capture does not replace the clipboard.

These tests use injected fake compositor replies and command executors; no actual Niri/Sway session was used. They were inspected, not run.

---

## 43. app/x11-keys.js

### Responsibility

Allocates temporary X11 keyboard mappings for Unicode characters that are not present in the current keyboard layout. It prevents xdotool from borrowing a temporary mapping, sending a key and removing that mapping before a busy app has resolved the keysym.

### Functions and algorithm

- symbol(character) returns the Unicode code point for Latin-1/basic characters and the X11 Unicode keysym encoding (0x01000000 + code point) for larger characters.
- scripts maps legacy XKB group IDs to Unicode script ranges (Japanese, Arabic, Cyrillic, Greek, Hebrew and Thai).
- scriptOf(character) finds the legacy layout group associated with a character.
- layout(server) sends the X11 GetKeyboardMapping request through the injected x11 server, reads the keycode range and returns a Map from keycode to its symbol levels.
- give(server,key,value) sends ChangeKeyboardMapping for one keycode. It writes the temporary symbol into base/Shift levels so Caps Lock/Shift cannot change the result.
- done(server) sends a synchronization request (GetInputFocus) so prior keymap changes have been processed by the X server.
- spareKeys(options) creates the X11 connection wrapper and tracks:
  - given: characters temporarily assigned to keycodes;
  - known: current keyboard symbol set;
  - spare: unused keycodes available for assignment;
  - timer: delayed restoration.
- present(character) reports whether the exact symbol or matching legacy script group already exists.
- look(server) reads the current mapping, drops old assignments that another app/layout has overwritten, removes currently assigned symbols from the free set, and retains one genuinely spare keycode for xdotool itself.
- assign(text):
  - extracts distinct non-control characters;
  - returns immediately when they are already typeable;
  - otherwise allocates unused keycodes, reusing the oldest mapping not needed by the current text when spare keys run out;
  - writes mappings and synchronizes the server;
  - waits the configured settle period (default 20 ms) when new mappings were made;
  - if the X server did not answer, clears cached keymap knowledge and lets ordinary xdotool typing proceed without claiming a custom mapping is ready.
- later() resets a one-second delayed timer (default rest=1000 ms) so the app has time to consume the final key event before restoration.
- takeBack() re-reads the active keymap and restores a key only when it still contains the exact symbol Opensky assigned. If the user/layout/app changed that key in the meantime, it is left alone. It then clears the local assignments and synchronizes the server.
- The returned async wrapper cancels any pending restoration, calls assign(text), invokes the supplied type callback with the wait/result flag, and always schedules later() in finally.

### Findings

1. **Temporary keymap changes remain active throughout typing.** This is designed to avoid a race where xdotool assigns and removes an X11 keysym too quickly for an application to resolve it.
2. **The allocator leaves a key free for xdotool.** It reserves one unused keycode rather than consuming every empty slot.
3. **Existing assignments are reused.** The oldest mapping not needed by the current text may be reassigned when spare physical keycodes are exhausted.
4. **The keymap is checked again before restoration.** Opensky clears only keycodes that still contain its own temporary keysym; user/layout changes are preserved.
5. **An unavailable X11 server does not block ordinary typing.** If the helper cannot answer, the cache is invalidated and the caller can use the normal xdotool path.
6. **Restoration is delayed one second by default.** This gives the receiving application time to resolve the last synthetic key event; a later request can cancel and replace that timer.
7. **Potential keymap-wide impact:** X11 keyboard mapping is a server-level resource, not a private per-window setting. The helper changes only carefully selected currently-unused keycodes and later restores them, but the temporary mapping exists for other X11 clients during the interval. The short lifetime, free-key selection and exact restoration check are important.
8. **Potential limited spare-key capacity:** when all candidate spare keycodes are occupied by mappings needed in the current text, assign() may stop assigning further uncommon characters and allow the normal xdotool path to handle them. It does not overwrite a mapping still needed by the same text.
9. **The module does not type by itself.** The caller provides the actual typing callback; this helper only arranges keymap entries and tells the callback whether it had to wait for them.

### Related test source inspected

test/x11-keys.test.js uses a local mock X server implementing keyboard-map requests. It checks that an uncommon character keeps its assigned key through the typing callback, that more characters than free keys reuse the oldest no-longer-needed key, that an intervening keyboard layout change is preserved, and that typing can continue without an X server answer while Stop/target-change checks still happen before the callback. The mock tests verify that temporary mappings are removed after the configured delay.

These tests use a synthetic X11 protocol server on localhost; they were inspected but not executed.

## Batch conclusion

- The exact raw ZIP source versions were confirmed using blob hashes computed directly from opensky-main.zip. Current upstream file history/branches were not used as a substitute.
- Implementation-specific comments were added to GNOME portal lifecycle, Niri/Sway local-only commands and X11 spare-key mapping.
- All three annotated JavaScript files passed syntax parsing.
- The dedicated GNOME, Niri/Sway and X11 keymap test sources were inspected but not run.
- No portal permission, PipeWire session, GNOME screen share, compositor IPC, keymap mutation, clipboard write or live input occurred.
- Opensky progress is now **43 of 671 archive entries**. The other 628 Opensky entries and all nine remaining project archives are still pending.
