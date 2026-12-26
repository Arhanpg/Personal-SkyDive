# File-level code audit — Opensky (batch 16)

**Files covered:** `app/headless/runner.js`, `app/headless/target.js`, `app/headless/open.js`.

All three original source files were imported from the uploaded `opensky-main.zip` before adding explanatory comments. Their archive-member Git SHA-256 blob digests were verified against the locally extracted ZIP bytes. In particular, the uploaded `target.js` differs from the current upstream file; this repository contains the uploaded ZIP version, not the newer upstream variant.

This review inspected the three complete source files and `test/headless-runner.test.js` / the relevant cases of `test/headless-cli.test.js`. JavaScript syntax parsing passed after annotation. No tests, CLI command, terminal prompt, app launch or native input were run.

## 35. `app/headless/runner.js`

### Responsibility

This is the Electron-free action executor for the headless CLI. It receives a fully validated action batch, a screen adapter, a platform input driver and a verification callback supplied by the target binder. It dispatches native pointer/keyboard operations only after checking cancellation, pointer drift, exact target coordinates and (on Windows) foreground-window identity.

It deliberately rejects `copy_region` and `record`, because those depend on the full desktop app's Electron capture/clipboard path.

### Imports and action classes

- `sleep` is Node's cancellable-friendly timer promise.
- `validate` imports the shared action schema/range validation.
- `pointerMode`, `movedDuringAction`, `typeWindowsText` and `macText` import pointer/keyboard policy helpers.
- `wheelRest` is the Windows pointer-settling delay before a wheel action.
- `createOpen` creates the platform allowlisted app/folder launcher.
- `unsupported` lists `copy_region` and `record`; `marks` lists label/box/line annotation actions.

### Function walkthrough

- `toScreen(bounds,{x,y})` maps normalized x/y (0–1000) into OS-space coordinates, adds the display origin and clamps the far edge to width−1/height−1.
- `supported(steps)` validates the entire batch first, then rejects the first unsupported action. Nothing is dispatched before this function succeeds.
- `createRunner(options)` resolves pointer mode, identifies Windows and whether the driver needs the real cursor at the requested coordinate for exact click delivery. It also maintains one `busy` flag per runner instance.
- Nested `align(target,current,{send,read})` requires exact coordinate equality. It moves once, reads the actual cursor, retries one time only when the discrepancy is within the configured pointer tolerance, and throws when the cursor remains off target.
- Nested `execute(steps,signal,verify,geometry)` performs the action loop:
  - `cancelled()` throws when AbortSignal is set.
  - `send(method,...args)` calls `verify(step,method)` before every native input, checks cancellation, re-reads the physical cursor, rejects drift for exact clicks and positioned scrolls, rechecks the captured Windows key-target window for press/type, dispatches `driver[method]` and checks cancellation again.
  - `read()` obtains the screen adapter's current cursor and checks cancellation.
  - `pause(ms)` runs the injected delay and checks cancellation after it.
  - `bounds` is either the geometry captured/bound before approval or the current screen bounds. The batch does not silently switch to a new display geometry mid-action.
  - Initial `last` captures the cursor before the batch. `check()` compares later pointer reads with the last successfully dispatched position using the configured tolerance and checks `driver.typing()` for physical keyboard takeover.
  - For each step, it pins the active Windows process for keyboard actions, determines pointer-like actions, and performs a pre-step safety check except for annotations and app opening.
  - Mark actions call `onMark()` and send no native input.
  - Open actions call the verifier with method open, launch through the allowlisted open adapter and pause 220 ms.
  - Wait actions pause 400 ms.
  - Positioned move/click/scroll actions convert coordinates with toScreen(); in slow mode they interpolate 16 moves with 12-ms pauses. The cursor baseline advances only after a successful move.
  - Click actions re-read the cursor and align exactly on Windows/Linux before sending button/count arguments; right click maps to right button and double click maps to count 2.
  - Scroll actions recheck before sending the wheel delta. Windows waits `wheelRest` after pointer movement to avoid attributing the movement itself as user takeover.
  - Press actions route through the same send() verification/cancellation gate.
  - Windows typing uses `typeWindowsText()`, checking the same foreground target between characters. Linux sends one code point per helper operation; macOS uses `macText()` grapheme-aware chunks; other platforms use chunks of up to 60 code units. Each chunk is rechecked and paced by 12 ms.
  - After a completed step, the runner pauses 55 ms or 250 ms in slow mode.
- `act(steps,options)` is the public single-flight entry point. It validates the whole batch before setting busy; concurrent calls throw; busy is always reset in finally.
- Exports are `createRunner`, `supported` and `toScreen`.

### Review observations

1. **Whole-batch validation precedes native input.** A malformed/unsupported later step rejects the full batch before the first click can occur.
2. **Every actual driver operation is centralized through send().** This includes move operations used for alignment, mouse buttons, scroll, keypress and each text chunk. The injected Guard verifier can stop the batch between any two native calls.
3. **Cursor takeover is measured against the last successful position.** Smooth movement advances the expected point only after the driver move succeeds. A failed move cannot shift the baseline and hide subsequent user movement.
4. **Linux and Windows require exact pointer delivery.** Their drivers click at the real cursor, so the executor re-reads and aligns the cursor before the click; macOS passes its point through its own driver path.
5. **A positioned scroll is also exact.** The wheel event is delivered at the physical pointer on all platforms. The runner verifies the requested point before sending the wheel delta.
6. **Windows keyboard actions are process/window bound.** It captures `driver.active()` at the start of each press/type step and checks it again after verification/waits, then the text helper checks it before each character.
7. **Text chunking differs by platform.** Windows uses the VK_PACKET/focus helper, Linux uses one code point per helper operation, macOS uses the shared grapheme-aware chunker, and the generic fallback uses bounded chunks.
8. **The runner does not confirm semantic outcomes.** It reports dispatch completion and relies on the Guard/CLI caller to interpret the next screenshot/postcondition.
9. **A driver promise that never resolves can still hold the batch.** This module checks AbortSignal around awaits but does not impose a timeout around arbitrary driver methods; platform driver calls must implement their own bounded cancellation/timeout behavior.
10. **`driver.typing()` is polled during cursor checks.** A platform that reports typing unreliably must be supplemented by focus/visual checks in its caller/driver. A null/false reading is not a general proof that the user did not interact.
11. **The runner accepts its own injected open adapter.** App opening is not executed through an untrusted shell command; the default adapter is created with the same platform/driver configuration.

### Related test source inspected

`test/headless-runner.test.js` contains named cases for:
- normalized coordinate mapping and edge clamping;
- rejecting a whole batch before any input when a later action is unsupported/invalid;
- pausing on pointer takeover while tolerating small jitter;
- exact Linux click point and Windows cursor realignment/retry;
- positioned scroll correction before one wheel event, Windows wheel rest timing, and refusing to correct through Stop/target change/takeover;
- rechecking a small pointer nudge during the final scroll verification;
- keyboard takeover before input and AbortSignal during move/wait;
- slow mode interpolation over 16 steps;
- macOS vs Linux/general text chunking;
- positionless clicks staying at the prior cursor;
- marks sending only onMark;
- scroll/press/open routing, single-flight batches and Windows active-window verification;
- Windows typing stopping at first target change/cancel/takeover;
- Windows allowlisted app launch, macOS Videos→Movies, Linux XDG folder resolution and rejecting non-directory/absent configured paths.

The tests use injected drivers, screens, fake waits and temporary XDG config files. They were read, not run.

---

## 36. `app/headless/target.js`

### Responsibility

Binds proposed actions to the screen and focus state observed before a terminal approval prompt. Since the controlling terminal steals focus and may cover part of the app, this module captures the pre-prompt display bounds, pointer, foreground window (when typing is present) and local screen patches. The returned binding exposes a per-input verifier and a readiness gate for when the reviewed app/screen is restored.

It is the safety boundary between `terminalApprover()` and `createRunner()`.

### Helper functions

- `pointer(action)` classifies click-like and scroll operations.
- `keyboard(action)` classifies type/press operations.
- `same(a,b)` uses JSON serialization equality for simple geometry/opaque IDs/crop data.
- `changed()` creates the standard target-changed pause error.
- `cancelled(signal)` throws when the request was aborted.
- `patch({x,y},bounds)` creates a fixed 240×108 logical-pixel patch around a normalized action point. Width/height are expressed in the 0–1000 coordinate grid.

### `bindTarget(steps,screen,{signal,review})`

1. Defines `read(promise)`, which awaits a slow screen call and immediately checks cancellation after it completes.
2. Captures the current display bounds and cursor before mapping the batch.
3. Resolves pointer coordinates in action order:
   - explicit positioned move/click/scroll steps update the latest position;
   - later unpositioned click/scroll steps inherit that latest position when review is enabled;
   - otherwise, an unpositioned pointer action is anchored to the cursor as it was before the batch, normalized against the captured bounds;
   - an initial cursor outside the primary display rejects instead of generating invalid normalized coordinates.
4. Finds the first click-like/open step. It records the subsequent steps as eligible for a retarget boundary; before that mutating boundary, a mismatch rejects the full batch.
5. `focus()` reads an opaque foreground-window ID and treats failure/missing identity as unknown. The request abort is rechecked after the read.
6. If any step types/presses a key, it captures the focused window. A missing focus ID stops the batch before any approval/typing.
7. For review-enabled pointer steps, it builds a target patch and captures the original crop into an `expected` map. `look(step)` captures the current crop; `shown(step)` checks equality with the expected crop.
8. `display()` compares current display bounds to the original captured bounds and rejects if the display changed.
9. `restored()` confirms the same focused window for keyboard actions and checks all captured target crops are visible/unchanged.
10. `mismatch(step)` returns the normal changed error except for a not-yet-started step after the first click/open. In that one case it returns a retarget marker so the caller can rebind and approve the unexecuted suffix.
11. Returns:
    - `steps`: coordinate-bound steps;
    - `bounds`: captured display geometry;
    - `verify(step,method)`: called before every native action. It verifies display bounds first, then requires the same foreground window for keyboard operations or the same screenshot patch for guarded click/scroll operations. A move is not marked started because it sends no action to the target itself;
    - `ready({patience,interval,onWait})`: after terminal approval, rejects if focus cannot be read or if the approval terminal itself is still the window that would receive typing. It then checks cancellation/display/restoration repeatedly until the target window and screen patches are back, or the patience deadline expires. onWait fires once when the user first needs to wait.
12. The CLI caller uses a default patience of 15 seconds and a 150-ms polling interval; the function parameters allow an injected timing policy.

### Review observations

1. **Coordinates are bound before the person answers.** An unpositioned click is not recomputed from the cursor after the approval prompt, which would otherwise let cursor movement silently change what the action means.
2. **Keyboard actions require readable focus even when the review prompt is disabled.** Without a foreground-window ID, typing cannot be safely associated with a target and is rejected.
3. **The terminal cannot become the typing destination.** After approval, ready() explicitly refuses when the current focused window is the same window recorded for keyboard input (the CLI terminal), and also refuses an unreadable focus response.
4. **Display geometry is stable across the prompt.** The exact bounds object is compared on each pre-input verify and while waiting for restoration. A resized/moved/reconfigured display invalidates all normalized points/patches.
5. **Target patches provide visual occlusion checks.** A covered or changed target cannot be accepted merely because the same application/window is focused.
6. **Retargeting is limited to the post-click/open suffix.** A click/open may change what a later step targets; only a future unstarted step can trigger a new approval segment. A mismatch on already-started/current or pre-mutation work is a hard pause.
7. **The patch equality is pixel/data-url equality as returned by screen.crop().** It is not a semantic accessibility match. The Guard performs separate native identity checks for controls in the desktop app; the CLI path relies on a small screenshot patch plus foreground identity.
8. **The readiness wait is bounded.** The caller can wait up to 15 seconds by default. A screen that never returns to the same patch is not treated as restored.
9. **JSON serialization equality assumes stable field order.** The current values are plain bounds/focus/crop representations, so the contract is manageable; future adapter changes should keep them deterministic.
10. **Target references are local closures, not model-supplied native IDs.** The model receives no raw control object from this module; the binder stores only screenshot crops/opaque window ID and bound coordinates.
11. **Potential display identity limitation:** display restoration is compared using the bounds returned by screen.bounds(), not an explicit display ID/scale/rotation token. The capture adapter and higher-level caller must ensure those bounds are sufficient for the CLI's primary-screen binding.
12. The imported ZIP version differs from the current upstream `target.js`; this audit and committed code intentionally follow the user-uploaded archive version.

### Related test source inspected

`test/headless-cli.test.js` exercises the binder through the public CLI:
- model click location bound to the cursor before approval;
- later unpositioned click inheriting a prior move in the same batch;
- resize/display changes during approval sending nothing;
- typing waiting for focus to return from the terminal;
- unreadable focus and typing into the approval terminal rejected before input;
- covered click target waiting until visible again;
- focus moving away mid-batch stopping remaining typing;
- other-computer approval behavior, launcher leaving terminal focused, and unreadable focus after approval;
- keyboard actions after open/click stopping when focus or target changed;
- changed next-click target causing fresh approval;
- cancellation during geometry/screenshot capture and next request waiting for an earlier batch to unwind.

The tests inject fake screen/focus/driver/terminal adapters; none was executed.

---

## 37. `app/headless/open.js`

### Responsibility

Provides the headless CLI's allowlisted application and virtual-folder launcher. It shares the program/folder IDs with `app/commands.js`, so the command parser and launcher agree on accepted names. It does not pass model text through a shell.

### Functions

- `folderNames` maps the five virtual folders to conventional names: Desktop, Downloads, Documents, Pictures and Videos.
- `launchers` maps macOS to `/usr/bin/open` and Windows to `explorer.exe`; Linux defaults to `xdg-open`.
- `linuxFolder(text,name,home)` parses the quoted XDG user-directory file as data:
  - derives the relevant XDG key (DOWNLOAD is the special key for downloads; other folders uppercase);
  - scans lines for a quoted XDG setting;
  - decodes only the documented quote/backslash/dollar/backtick escapes;
  - accepts `$HOME/...` relative paths or absolute paths;
  - does not source/evaluate shell text and returns null for unsupported expansions.
- `folderPath(name,platform,home,env)` resolves the conventional folder fallback. macOS maps videos to Movies. Linux chooses absolute XDG_CONFIG_HOME or `~/.config`, reads `user-dirs.dirs` when it exists and uses the matching parsed path or fallback. A non-file config path returns null.
- `detach(file,args,run)` spawns a detached child with ignored stdio and no shell. It resolves on spawn and unreferences the process so the CLI does not wait for the launched app to exit; it reports only the executable basename on failure.
- `createOpen(options)` chooses platform and dependencies and returns `open(name)`:
  - virtual folders are resolved locally, checked with statSync to ensure the result exists and is a directory, then opened with macOS `open` or detached explorer/xdg-open;
  - Windows registry apps use `openWindowsApp(name)`;
  - unknown app IDs throw Unsupported app;
  - Linux registered apps are passed to the native driver `launch(name)`;
  - macOS selects the app launch target from the shared program table and uses `open -a target`;
  - Windows executable targets are detached directly; URI/non-executable targets are passed to explorer.
- Exports are `createOpen` and `linuxFolder`.

### Review observations

1. **The launcher is allowlist-based.** It does not take an arbitrary model string as an executable path or shell command; it accepts only internal app/folder IDs from shared tables.
2. **No shell is used.** Both execFile and spawn use argument arrays. Folder paths and model-controlled app names are not interpolated into a shell string.
3. **Linux folder names follow desktop XDG preferences.** If Downloads/Pictures/etc. are customized, the configured directory is used instead of a hard-coded English subfolder. Fallback is conventional home-relative directory.
4. **The XDG file is parsed as inert text.** Unsupported variable expansion/relative path forms return null/fallback; shell substitution or command execution is not possible through this parser.
5. **A configured folder must exist and be a directory.** If the parsed path is invalid or file/missing, the function fails closed rather than silently opening a different folder.
6. **The launch process is detached.** The CLI resolves when the OS has spawned the application; it does not wait for the GUI app process to exit.
7. **Windows app registry is a distinct path.** Store/system apps route through the project's registered app activation helper; ordinary app IDs use the shared program table.
8. **Potential launch-success ambiguity:** `detach()` resolves on the spawn event, not when the launched application has opened the requested window/folder. The caller's short post-open pause is not proof the correct app is visible; subsequent screen/focus checks are still required.
9. **Platform-specific folder fallback:** macOS Videos maps to Movies; Windows and Linux use Videos unless the Linux XDG file says otherwise.
10. No app, folder, URI or subprocess was launched in this audit.

### Related test source inspected

`test/headless-runner.test.js` includes test cases for:
- macOS Videos→Movies mapping;
- Linux folder discovery when the desktop renamed Downloads/etc.;
- parsing POSIX paths even when tests run on Windows;
- rejecting a configured folder that does not exist/is not a directory;
- fixed per-platform app tables and ensuring no shell launch.

`test/headless-cli.test.js` covers CLI-local open commands, provider-free built-ins, app launch routing and cancellation/target checks around open.

The tests were inspected, not executed.

## Batch conclusion

- All three original sources were imported from the uploaded ZIP. Their Git SHA-256 blob digests match the archive bytes; `target.js` was imported from the ZIP rather than the newer upstream version.
- Implementation-specific comments were added to the runner, target binder and app launcher.
- All three annotated JavaScript files passed syntax parsing.
- Related test sources were inspected but not executed.
- No CLI request, terminal approval, app/folder launch, screenshot, keyboard input or pointer action was run.
- Opensky progress is now **37 of 671 archive entries**. The remainder of this ZIP and all nine other project archives remain pending.
