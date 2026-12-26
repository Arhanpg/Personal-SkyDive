# File-level code audit — Opensky (batch 15)

**Files covered:** `app/controls/review.js`, `app/controls/review-preload.js`, `app/headless/approve.js`, `app/controls/wave-view.js`.

All four original files were imported from the uploaded `opensky-main.zip` into `implementations/01-opensky/source/` before adding explanatory comments. Their original ZIP member Git blob IDs were verified against upstream before that import commit. The comments describe the actual functions and event flow; no executable behavior was intentionally changed.

This review also inspected `test/headless-approve.test.js`, `test/long-approval.test.js`, `test/approval.test.js` and the relevant cases in `test/keyboard-approval.test.js`. Test sources were read, but no test, Electron window, microphone, terminal approval or real desktop action was run.

## 31. `app/controls/review.js`

### Responsibility

Creates the native Electron approval panel and provides local screenshot-comparison helpers used by Guard. It turns a validated action proposal into a human-readable question with a preview, gathers a decision through trusted panel IPC, a registered keyboard shortcut or the optional voice listener, and resolves a promise that the Guard uses before dispatch.

It is not the action executor. The actual mouse/keyboard step remains in the runner after the approval promise resolves and Guard performs its final target/focus checks.

### Screenshot-region helpers

- `edge = 4` is the extra border included around a field region.
- `placeOf({width,height},step,area)` maps a supplied normalized field rectangle into screenshot pixels with a 4-pixel border; without an area, click-like actions use the shared `clickPatch` centered around their action coordinates. Non-click actions without a field area have no local patch.
- `around(size,point,patch)` creates a fixed-size patch around the normalized point and clamps its origin to the image bounds. If the image is smaller than the patch, the patch shrinks to fit.
- `region(frame,step,marker,area)` decodes a data URL using Electron `nativeImage`, rejects an empty image, crops the relevant region and optionally fills marker coordinates relative to the cropped bitmap.
- `patchMatches(old,current,step,area)` compares two data URLs over the same local region. A missing image, mismatched image dimensions, empty bitmap or more than the allowed count of changed pixels returns false. The threshold is capped at 320 pixels and uses a small allowance for JPEG fluctuations/caret blinking. Identical non-empty data URLs are a fast positive path.
- `apart(a,b,i)` computes RGB Manhattan difference at one pixel; alpha is ignored.
- `differs(a,b,i)` considers the pixel changed when the RGB distance exceeds 84.

### Dynamic-content analysis

The `movement(step,area,box)` factory returns a stateful frame observer. Its purpose is to distinguish a genuinely animated/lively area (video, game, moving UI) from an ordinary stable screen and isolate which portion of the target is moving.

- `small` is the 32×16 region used around a pointer when no explicit control box exists.
- `block = 8` groups pixels into 8-pixel blocks for the moving/stationary mask.
- Nested `pixels(frame)` decodes a frame, fixes the image dimensions and screenshot crop on the first valid input, identifies the inner spot (explicit accessibility box or small pointer rectangle), counts the target pixels and derives a threshold for how many pixels may change within that spot.
- Nested `blockOf(i)` maps a crop pixel to an 8×8 block index.
- Nested `same(old,now,counts,most)` checks only pixels selected by a predicate and fails when more than the allowed number differ.
- The returned observer requires three frames to form one comparison round. It checks changes across first→second and second→current frames, tracks which blocks moved, counts movement in the target spot and across the entire crop, and maintains the number of lively versus calm rounds.
- If the images are invalid, dimensions change or there is no visible change, the observer returns null. While it needs more evidence it returns undefined. Once sufficient repeated motion exists, it returns:
  - `itself`: whether the actual target spot changes;
  - `spot(old,now)`: compare only the control/text-field interior;
  - `rest(old,now)`: compare the blocks that remained stationary.
- A single calm round is tolerated because animations can briefly swing back to a similar frame. If the surface settles, the caller gets null rather than a false claim that it remains lively.

### Text-input confirmation

- `inside(size,box)` maps a normalized field area into pixels and trims 15% from each edge to exclude borders/rounded corners.
- `leftText(old,current,area,text)` checks whether typing visibly altered the intended text-field area:
  - rejects missing/identical images;
  - treats punctuation-only text separately because a dash/period can be very thin;
  - crops the same field region from both frames;
  - examines an interior vertical band, excluding the top/bottom border for normal text;
  - counts distinct changed columns and rows;
  - requires the changed width to scale with the number of non-whitespace characters, bounded by field width.
  A blinking caret alone should not be enough to confirm that a whole text payload appeared.

### Preview generation

- `pictureOf(step,frame,item)` generates the approval image:
  - Click-like actions crop the fixed click patch around the target and return marker coordinates. When an accessibility item is available, marker width/height correspond to the mapped control dimensions so the panel can ring the control rather than only the pointer.
  - `copy_region` crops the requested rectangle and scales it to a compact preview (320 pixels wide or 180 high depending on aspect).
  - Other actions do not include a screenshot preview.

### Approval promise and window lifecycle

`approve(proposal,tr,options)`:

1. Extracts step/frame/signal and rejects immediately with false when the signal is already aborted or another review panel is pending.
2. Determines platform-specific shortcut label (Command+Shift+Return on macOS, Ctrl+Shift+Enter elsewhere) and builds the question using the locally observed target/app/effect/text.
3. Generates the screenshot preview and chooses the display work area and panel anchor (bar center/top if supplied, otherwise the primary display).
4. Creates a transparent, frameless, non-resizable, non-focusable, always-on-top, skip-taskbar BrowserWindow with a sandboxed/context-isolated preload and background throttling disabled.
5. Defines a `trusted(event)` predicate requiring that the BrowserWindow still exists, the sender is the review webContents, and the sender frame is exactly its main frame.
6. `respond(event,answer)` accepts only trusted panel IPC:
   - calls the external onClick callback with a positive boolean;
   - Stop rejects the approval with reason stop and invokes onStop;
   - any non-true answer rejects;
   - Allow resolves only after the content was marked read and at least 400 ms have passed since the panel was displayed.
7. `reached(event)` marks that the details have been scrolled to the end; only the trusted main frame can set this.
8. `painted(event,size)` waits until the preload reports its measured DOM height, sizes/clamps the panel, shows it inactive, records the visible timestamp and registers the global shortcut. It then starts the optional voice listener.
9. Shortcut behavior:
   - before the text is marked read, a press scrolls the detail text to the next page;
   - repeated presses inside one second also scroll rather than allow;
   - only a non-repeated press after read completes can allow.
10. Voice behavior:
   - a negative answer cancels;
   - a positive answer can allow only when `words.spoken` is true and details are read;
   - the question builder suppresses voice approval for hand-required actions, while a spoken refusal may still cancel.
11. `finish(answer,why)` is the single settlement path. It clears the 24-second timer, removes the AbortSignal listener and IPC listeners, unregisters the shortcut, closes voice, destroys the panel, updates visibility callbacks, calls onEnd and resolves true only when the answer was positive, the panel was ready and the signal was not aborted.
12. The panel denies window opens and navigation, uses content protection and platform visibility helpers, and loads only the local `review.html`. Preload errors, renderer exits, close, load failures and AbortSignal all route to cleanup.

Exports are `approve`, `patchMatches`, `leftText`, `movement`, `reviewing()` and `reviewCount()`. `reviewing()` reports the singleton pending panel; `reviewCount()` is incremented for each panel lifecycle so callers can invalidate stale screenshot/zoom bindings.

### Review observations

1. **The model cannot answer the review through its own tool payload.** Approval comes from main-frame-authenticated panel IPC, a locally registered global shortcut, or the injected spoken-answer callback. The source checks sender and senderFrame before accepting panel messages.
2. **Long details must be read to their end.** The preload sends `opensky:read` only after its scroller reaches the bottom. The main process then waits another 400 ms before a positive button/shortcut answer can resolve the promise.
3. **A shortcut is also a reading mechanism.** Before read completion, Command/Ctrl+Shift+Enter pages through the details; repeated presses inside one second continue paging and do not approve.
4. **Voice is not an approval bypass for hand-required actions.** The listener may still hear a refusal, but positive voice answers only call finish when the question's `spoken` property is true and the user has read the details.
5. **Only one review panel can be pending.** A second request resolves false while `pending` is occupied. This avoids two competing approval windows/shortcut registrations.
6. **The review surface is protected from capture.** `setContentProtection(true)` asks the OS to exclude the question from ordinary screen capture. Actual enforcement varies by platform and capture API; it should not be described as a universal privacy guarantee.
7. **UI navigation is local-only.** The panel denies new windows and prevents navigation, and text is assigned in the preload through textContent rather than HTML injection.
8. **The action itself is not performed here.** A positive answer is only authorization to continue; the caller still has to revalidate target, focus and input state before dispatch.
9. **The pixel comparison is local and heuristic.** It helps detect target redraws/typed-text changes without model upload, but a changed/animated screenshot can still be ambiguous. Null/false should remain “not verified”, not “success”.
10. **Potential lifecycle edge:** `finish()` sets `pending = null` before the panel is destroyed, which prevents late events from the closing window from affecting a later review. The `trusted()` check also requires the panel still not be destroyed.
11. **Potential shortcut-registration edge:** a failed `globalShortcut.register()` leaves `registered` false; the panel can still be approved through its visible buttons or eligible voice route. It does not treat failed shortcut registration as permission.
12. **No unit test here exercised actual Electron content protection or OS shortcut delivery.** The long-approval tests fake Electron BrowserWindow/globalShortcut and validate the logical paging/answer state machine.

### Related test source inspected

- `test/long-approval.test.js` compiles the real `review.js` with a fake BrowserWindow, fake IPC and deterministic clock. It asserts that shortcut presses page long text before reading, held/repeated keys never approve unread details, and a short text needs only one press after read.
- `test/keyboard-approval.test.js` exercises higher-level app/Guard focus transfer, bar focus, handoff, Stop and stale-window behavior around approval. It uses mocked native/input adapters, not the real platform GUI.
- `test/approval.test.js` covers the proposal text and spoken-answer question contract consumed by this module.

These tests were inspected; none was executed.

---

## 32. `app/controls/review-preload.js`

### Responsibility

A minimal sandboxed preload bridge for `review.html`. It populates the approval UI, renders the preview/ring, detects when the user has read the full details and emits narrow IPC messages to the main process.

### Function walkthrough

- `get(id)` resolves a fixed DOM element from the packaged review HTML.
- The `level` IPC listener dispatches a DOM CustomEvent containing only the numeric audio level; it does not receive a transcript or approval boolean.
- `frame(image,marker)` scales a cropped preview to 320 pixels wide, vertically positions it so the marked control is visible and sizes/positions the ring based on the control dimensions, clamped between 40 and 300 pixels.
- The one-time `proposal` listener:
  - sets document locale and platform class;
  - assigns title/details/waiting/how/Cancel/Allow/Stop labels via textContent or attributes, never innerHTML;
  - hides empty details and hides the wave meter when spoken approval is unavailable;
  - loads the screenshot data URL and waits for decode; a failed/empty image sends a negative review answer and returns;
  - installs a `read()` function that unlocks Allow and notifies main only when the detail scroller is within 2 pixels of the bottom;
  - attaches buttons for allow/cancel/stop and sends IPC only when `event.isTrusted` is true;
  - reports the measured main panel height with `opensky:painted`;
  - registers the scroll handler and supports page-scroll IPC, which advances by nearly one visible panel height;
  - performs an immediate read check so short content can be marked read without requiring an artificial scroll.

### Findings

1. All model/action strings are assigned with textContent, not interpreted as HTML.
2. Allow starts disabled in the packaged HTML and is enabled only after the detail scroller reaches the end.
3. The renderer's `event.isTrusted` check is an additional guard, not the only one. Main also checks that the sender is the review panel's main frame.
4. Preview failure rejects the review before it becomes visible.
5. The page event only scrolls details. It does not itself approve; the main process tracks read state and the shortcut repeat interval.
6. The preload exposes a narrow event protocol rather than a generic `ipcRenderer` API to the page. The only messages are for level, proposal, paging and review lifecycle.

### Related test source inspected

`test/long-approval.test.js` covers main-process paging and read gating. The keyboard/approval tests cover the surrounding trust/visibility behavior. The test source was inspected, not run.

---

## 33. `app/headless/approve.js`

### Responsibility

Implements human approval for the headless CLI using a controlling terminal. It deliberately does not read approval from stdin, so a piped request, model response or launched application's input cannot satisfy the approval prompt.

### Function walkthrough

- `openTerminal(file="/dev/tty")` opens the controlling terminal read/write, verifies the file descriptor with `tty.isatty()`, closes a non-terminal descriptor and returns a dedicated TTY ReadStream plus synchronous writer. Any open failure returns null.
- `escapeCodeUnit(u)` converts a UTF-16 code unit into a reversible `\uXXXX` sequence.
- `printable(text)` escapes Unicode control/format characters before terminal output. Newlines/tabs are preserved; supplementary-plane control characters are encoded as both surrogate code units.
- `quote(text)` JSON-stringifies literal text and additionally escapes Unicode line/paragraph separators and invisible Hangul fillers, keeping the displayed text reversible.
- `pointer(action)` identifies move/click/scroll actions whose normalized x/y coordinates are relevant.
- `describe(step)` includes only action-specific fields the runner will use: normalized pointer coordinates as screen percentages, scroll delta, or quoted text for type/press/open/label. Extra unrelated properties are ignored.
- `wait = 24000` sets the maximum response window.
- `answer(lines,signal)` waits for one line, close, cancellation or timeout. It checks Date.now() against the captured start time so sleep/wake cannot turn an expired answer into a valid one. A single settlement function clears the timer and removes AbortSignal/line/close listeners.
- `terminalApprover({open,code})` returns the approval callback:
  1. rejects an already aborted request before opening a TTY;
  2. opens the controlling terminal and fails closed if it is unavailable;
  3. generates a new four-digit numeric code for this prompt;
  4. creates a readline interface on the TTY stream (not process.stdin);
  5. writes the exact validated action summary and asks the user to type the code and press Enter;
  6. rejects when the 24-second window expires, terminal closes, signal aborts or the answer differs;
  7. always closes readline and destroys the TTY input in finally.
- Exports `terminalApprover`, `openTerminal`, `describe` and `printable`.

### Review observations

1. **Piped stdin cannot approve an action.** The prompt is read from `/dev/tty`, independently of the CLI's stdin command stream.
2. **Approval requires an exact fresh code.** “y”, “yes”, a previous code or any other string is refused. Each prompt generates a new code.
3. **The timeout is checked against wall-clock time as well as setTimeout.** If the computer sleeps and the timer callback is delayed, an answer arriving after 24 seconds is still rejected.
4. **No terminal means no action.** If the controlling TTY cannot be opened or is not a TTY, the approver throws before any input can be sent.
5. **The prompt prints only validated action fields.** A click's hidden text/delta fields cannot add instructions; scroll shows its coordinate and delta; type/press/open/label display the quoted payload.
6. **Terminal control characters are escaped reversibly.** Newlines/tabs are left as structure where expected, while control/format/invisible characters are made visible so a payload cannot clear/overwrite/reorder the prompt.
7. **Cancellation cleanup is complete.** Each settle path removes the AbortSignal listener and line/close listeners and clears the timer. The TTY stream is destroyed in the caller's finally.
8. **Platform limitation to verify:** the default path is `/dev/tty`. That is the normal controlling-terminal path on Unix-like systems; a native Windows terminal generally uses a different device name. Unless the CLI injects a Windows-specific `open` function, headless approval on Windows will fail closed with “need approval in a terminal”. This is a compatibility limitation, not an unsafe fallback.
9. **The random code is not a cryptographic user identity check.** It is a one-prompt freshness challenge to prevent pre-entered/piped text and accidental input from answering, not an account-authentication mechanism.
10. No terminal prompt or code was opened/generated during this audit.

### Related test source inspected

`test/headless-approve.test.js` specifically checks:
- real TTY requirement and rejecting a normal file/pipe;
- rejecting when no TTY exists;
- exact current code required;
- cancellation during prompt;
- 24-second timeout and sleep/wake timing;
- removal of AbortSignal listeners on allow/refuse/close/cancel/already-aborted paths and repeated prompts;
- escaping ANSI/control sequences, Unicode line separators/Hangul fillers and supplementary-plane control characters;
- showing only fields each action actually uses.

The suite was inspected; it was not executed.

---

## 34. `app/controls/wave-view.js`

### Responsibility

A minimal UI bridge for the approval panel's audio-level visualization.

### Implementation

- Creates one `Wave` instance attached to the fixed `#wave` element.
- Listens for the DOM `level` CustomEvent emitted by `review-preload.js`.
- On each event it starts the waveform view and updates its display with the event's numeric detail.
- It receives no audio samples, transcript, yes/no result or approval state.

### Findings

1. This is presentation-only. It visualizes the numeric level callback but cannot answer an approval question.
2. The actual audio capture/transcription and answer decision are in the separate `Answer` class; the UI meter is not an alternate approval channel.
3. Its only dependencies are the page's `Wave` implementation and the fixed DOM event/element contract.

No dedicated unit test for this 3-line bridge was found; the answer/audio tests cover the upstream level callback. No test was run.

---

## Batch conclusion

- Four original sources were imported first; their uploaded ZIP blob IDs were verified against the upstream Git blob IDs at import time.
- Implementation-specific comments were added to all four files.
- All four annotated JavaScript files passed syntax parsing.
- Test source was inspected, but no test suite was executed.
- No Electron review window, global shortcut, microphone, speech listener, TTY prompt, approval code, mouse/keyboard input or app was run.
- Opensky progress is now **34 of 671 archive files**. The other 637 entries in the Opensky ZIP and all nine remaining project archives are still pending. This is not a completed Opensky import/audit.
