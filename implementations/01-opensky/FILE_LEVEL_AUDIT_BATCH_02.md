# File-level code audit — Opensky (batch 2)

This batch covers three more implementation files imported into the GitHub snapshot first in their original form, then updated with explanatory comments. Each audit below is based on direct reading of the committed implementation and the relevant upstream tests in the supplied ZIP.

**Batch scope:** 3 additional implementation files. Combined Opensky progress: 6 individually documented code files out of 671 archive entries. This remains a partial audit.

## 4. app/headless/open.js

**Role:** Implements the headless CLI's app/folder launching operation. It uses the shared folder/program allowlists from app/commands.js, plus the Windows app registry.

**Functions and behavior:**

- linuxFolder(text, name, home): scans the XDG user-dirs.dirs text for the exact directory key corresponding to the requested folder. It accepts quoted assignments, unescapes selected quoted characters, resolves $HOME/... against the supplied home directory and accepts absolute paths. Unknown keys/values return null. It parses the file as data; it does not source or evaluate it in a shell.
- folderPath(name, platform, home, env): returns the normal home directory for Desktop/Downloads/Documents/Pictures/Videos, with macOS Videos mapped to Movies. Linux reads XDG_CONFIG_HOME/user-dirs.dirs only when XDG_CONFIG_HOME is absolute; otherwise it uses ~/.config/user-dirs.dirs. Missing config falls back to the conventional directory. An existing non-file config path is rejected.
- detach(file, args, run): starts a detached child with ignored stdio, resolves when Node reports spawn, calls unref(), and rejects on a child error. Its error text uses the executable basename rather than exposing the full path.
- createOpen(options): constructs the platform strategy with injectable platform, home, environment, exec, spawn and Windows app opener.
- Returned open(name): resolves known folders and verifies the target exists and is a directory before launch. macOS uses /usr/bin/open; Windows uses explorer.exe; other platforms use xdg-open. Known Windows app IDs go through openWindowsApp; other names must exist in the shared programs table. Linux program launches delegate to driver.launch(name); macOS uses open -a; Windows launches .exe targets directly and routes protocol targets through Explorer.

**Security and reliability observations:**

1. All process execution uses execFile/spawn argument arrays, not a shell command string. The app name is checked against fixed tables before launch.
2. Folder paths are treated as data and then checked with statSync(...).isDirectory(). Failure does not cause the code to silently open a different directory.
3. XDG paths are user-configurable and may legitimately point outside the home directory; that is expected behavior. They should not be mistaken for an application-controlled allowlist.
4. The Linux app path expects a driver with a launch(name) method. Normal runner construction supplies that driver; a direct caller that constructs a Linux opener without one would fail when opening an app (folder opening does not require the driver).
5. The XDG parser deliberately supports a constrained assignment form, not the full shell language. Unrecognized/complex lines fall back to the conventional folder path.

**Related test source inspected:** The open-related section of test/headless-runner.test.js asserts Mac Videos→Movies behavior, custom XDG directory names (including Unicode/spaces), XDG_CONFIG_HOME handling, POSIX absolute-path parsing, rejection of malformed/relative/URL values, rejection of missing/non-directory destinations, fixed per-platform launch arguments, Windows app registry dispatch, and rejection of unknown app names. These tests were inspected as source but not run.

**Change made:** Added comments describing XDG parsing, per-platform folder resolution, detached process behavior and allowlisted app launch. Executable code was not changed.

## 5. app/headless/target.js

**Role:** Binds a proposed CLI action batch to the display/focus state the human reviewed. It prevents an approval typed into the terminal from being reused against a changed screen or a different keyboard target.

**Functions and behavior:**

- pointer(action) classifies click/scroll actions for coordinate and screenshot checks. keyboard(action) classifies type/press actions for focus checks.
- same(a,b) compares the serialized representation of captured values. This is used for crop and bounds comparisons.
- cancelled(signal) throws when the provided AbortSignal is aborted.
- patch({x,y}, bounds) calculates a small rectangular sample around a target in the 0–1000 coordinate space. The width/height constants correspond to an approximately 240×108-pixel sample at the screen size, capped to the normalized display dimensions.
- bindTarget(steps, screen, options) captures display bounds and cursor position, copies coordinates into unpositioned pointer steps when review mode is enabled, and records the relevant target patches.
  - An unpositioned click/scroll inherits the most recent positioned move/pointer target in the batch, otherwise it is bound to the cursor at batch start.
  - Keyboard steps require a readable focused-window identity; otherwise the batch is rejected before typing.
  - verify(step, method) rechecks screen geometry before every input. For click/scroll it also compares the current crop to the captured patch; for type/press it checks that focus remains on the captured window.
  - A changed target on a later, not-yet-started step can be returned with a retarget property so the caller can ask for a new approval. A changed target for an already-started/current step is stopped.
  - ready() waits for the terminal to stop covering the reviewed content and the prior focus/crops to return. If the prompt answer would have been typed into the same window that the approved typing targets, it refuses to proceed.

**Security and reliability observations:**

1. Typing is not allowed when focus cannot be read. This is fail-closed behavior for an important class of unintended input.
2. The approval is bound to the screenshot crop and display dimensions observed before the terminal prompt. A prompt that changes screen geometry or covers the target must be dismissed/restored before execution.
3. Click/scroll target crops are captured only when review mode is enabled. With review disabled, pointer steps are not image-bound by this module, although keyboard focus tracking still applies.
4. patch() assumes valid coordinates and non-zero display dimensions; the normal action path supplies validated steps and real screen bounds. Direct external calls to the exported helper should preserve those preconditions.
5. same() uses JSON serialization, not a perceptual image similarity metric. The behavior depends on the exact deterministic representation returned by screen.crop().
6. The readiness wait has a default 15-second patience and 150-ms poll interval, and is cancellation-aware.

**Related test source inspected:** test/headless-cli.test.js contains fake-desk scenarios for positioned-coordinate inheritance, changed/covered targets, display resize, focus checks, unreadable focus after approval, post-click retarget and reapproval, and stop/takeover behavior. The tests specifically model the approval terminal covering the screen and the original target being restored. The broader headless test file also tests the relevant runner interactions. No tests were executed.

**Change made:** Added comments for the coordinate sample, binding contract, cancellation-aware screen reads, focus lookup, crop comparison, verification and restoration wait. Executable statements were not changed.

## 6. app/headless/approve.js

**Role:** Provides the terminal-based human approval gate for headless actions. It intentionally reads from the controlling TTY rather than stdin.

**Functions and behavior:**

- openTerminal(file = "/dev/tty"): opens the controlling TTY read/write, verifies it with tty.isatty(), and returns an input stream plus a synchronous write function. It returns null when the path cannot be opened or is not a terminal.
- escapeCodeUnit and printable(text): turn control/format characters into visible \\uXXXX strings while retaining newline and tab. Supplementary-plane characters are escaped as their UTF-16 code units.
- quote(text): JSON-encodes an action's text and additionally escapes selected Unicode separators/fillers so terminal output remains unambiguous and reversible.
- describe(step): emits only the fields relevant to the action: action name, normalized coordinates for pointer actions, scroll delta, and safely quoted text for type/press/open/label.
- answer(lines, signal): waits for one line, close, AbortSignal or 24-second timeout. It removes the timer and listeners on every settlement path. It also checks wall-clock elapsed time when a line arrives, so a delayed timeout callback after machine sleep does not accidentally accept a late answer.
- terminalApprover(options): creates an approval callback with injectable TTY opener and code generator. A fresh random four-digit code is shown for each request. Only the exact trimmed code approves; timeout, wrong response, closed TTY or cancellation rejects. The input stream and readline interface are cleaned up in finally.

**Security and reliability observations:**

1. Reading approval from /dev/tty rather than stdin prevents piped input from automatically approving the action.
2. Model-provided text is escaped before being displayed, including ANSI/control characters and several invisible Unicode separators. The displayed prompt includes only fields used by the relevant action, preventing irrelevant fields from injecting fake approval text.
3. The code is newly generated for each approval and the prompt refuses any text other than the exact code. There is no "yes" shortcut.
4. TTY absence is fail-closed: it throws instead of proceeding without approval.
5. **Potential Windows CLI compatibility issue to investigate:** the default path is /dev/tty, and this module contains no Windows CONIN$/console-device fallback. Unless a caller supplies a platform-specific open implementation, default terminal approval may be unavailable on a stock Windows CLI environment. The code alone shows the missing fallback; no Windows runtime test was performed.
6. The 24-second timeout is a fixed constant, not an option in terminalApprover().

**Related tests inspected:** test/headless-approve.test.js checks that only a real TTY can approve, approval requires the newly displayed code, wrong responses reject, cancellation closes the input, 24-second timeout behavior (including machine-sleep timing), AbortSignal listener cleanup, escaped control/Unicode characters and action-specific prompt fields. CLI integration tests inject accepted/denied terminal implementations. None of these tests were run in this review.

**Change made:** Added comments documenting TTY-only approval, terminal escaping, prompt construction, timeout/cancellation cleanup and per-request code verification. Executable statements were not changed.

## Verification and next work

- The original source copies of these three files were added before the annotated updates.
- The annotated versions are in implementations/01-opensky/source/app/headless/.
- The relevant test sources were read to ground these findings; tests themselves remain unexecuted.
- This audit does not yet cover app/commands.js, app/input-guard.js, app/headless/cli.js, or the remaining Opensky files.
