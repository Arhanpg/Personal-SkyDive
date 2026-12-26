# File-level code audit — Opensky (batch 10)

**File covered:** `app/controls/guard.js`  
**Original archive member:** `opensky-main/app/controls/guard.js`  
**Raw uploaded file size:** 66,264 bytes  
**Uploaded-ZIP Git blob SHA-1:** `860b8a02645e655325c4a289989be243354d27a3`  
**Import verification:** The raw file's Git blob SHA-1 was compared with the upstream GitHub file blob SHA. They matched exactly before import, verifying that the complete uploaded file—not a reconstructed excerpt—was committed. The annotated file is now in the repository.

This report follows the complete 1,678-line implementation and the test names/fixtures in `test/control-guard.test.js`, plus approval and control-map tests. The file was read in full. No tests, GUI, native input, screen capture or provider were run.

## 16. `app/controls/guard.js`

### Responsibility and architecture

This is the central desktop-action safety coordinator. It is not the low-level input driver. It binds proposed actions to the current screenshot/accessibility target, identifies whether a human review is required, confirms that the intended window/control still matches after an approval prompt, checks focus and human takeover immediately before dispatch, and interprets the screen/accessibility result after input.

It is a stateful request-scoped class. One `Guard` instance retains observations, focus snapshots, target identities, action signatures, retry blocks, pending postconditions, pointer placement and typed-message context. The caller must reset it between request lifecycles.

Dependencies are injected:
- `access`: accessibility snapshot, matching, press/activation and focus operations;
- `scope`: optional restricted shared-screen scope verification;
- `bounds`, `area`, `windowFrame`, `windowAt`, `anyFrame`: display/window geometry providers;
- `read`: screen-frame capture;
- `approve`: human approval UI/voice interaction;
- `patchMatches`: visual comparison of an observed frame/region;
- `movement`, `scrollChanged`, `untouched`, `pressed`: platform-specific dynamic-content and input/takeover measurements;
- `front`, `clicks`, `strokes`, `inFront`: foreground app/window and human-input state;
- `showLabel`, `delay`, `reviewMode`, `multiple`, `oneStep`: UI and policy adapters.

The module imports its accessibility map helpers, reference-step validator, unsupported-window-mode flag, and action consequence classifier.

### Top-level helper logic

**Review and action classification**

- `centerButton(step,item)`: true only for a plain click on a button whose requested coordinates are within one normalized unit of the observed control center. It is used to select the native accessibility activation path.
- `expectedState(step,control)`: predicts a result only for a plain click on a control with boolean state. Radio buttons/tabs should become true; checkboxes/switches/menuitems should invert. Other actions/roles have no deterministic expected state.
- `needsReview(step)`: every click-like action requires review; press requires review unless the key is in the fixed safe navigation shortcut regex; record, copy_region and type require review. It is purely action-based; the extra item argument passed by one caller is ignored by JavaScript.
- `mutates(step)`: marks clicks, type, press, scroll and open as state/focus-changing actions.
- `upToNextLook(steps)`: allows a sequence up to a later click after a mutating step, then stops before that click and returns a note. This prevents a model from choosing a new click location using a screenshot taken before a prior state-changing action.
- `signature(step,item)`: creates retry identity. A named click uses action + window ID + control ID; an unnamed click uses coordinates when finite; scroll uses delta; other actions use action + text.
- `repeats(attempt,retry)`: compares primitive signatures exactly or action objects by action and coordinates (strictly less than five normalized units per axis).
- `redrawn(step,area,lively,pressed)`: throws a target-changed error with structured metadata consumed by `lookAgain()`.

**Geometry, identity and focus helpers**

- `place(box,bounds)`: converts OS-space rectangles into normalized 0–1000 screen coordinates.
- `still(a,b)`: treats boxes as unchanged when x/y/w/h each differ by less than one normalized unit.
- `overlap(a,b)`: returns the clipped visible intersection of two normalized boxes.
- `sameWindow(a,b)`: considers window identity stable when either the window ID or source ID matches.
- `tiny(area)`: identifies very small field samples (under 10 units wide or 6 units high).
- `keyArea(seen,now,touched)`: decides how much of the screen must remain unchanged before keyboard input. It rejects a different window/control; can return a local field region when that region is sufficiently small and reliable; otherwise uses a stable window frame; null means broader/whole-screen evidence is needed; false means the keyboard target changed.
- `contains(box,point)` and `within(box)`: perform normalized point containment and full-screen bounds checks.
- `left(from,to)` and `elsewhereNow(from,to)`: detect moving to another window or control, with a special overlap rule for spreadsheet/cell-style editing.
- `keys(step)` and `kindOf(step)`: classify keyboard actions and form a normalized retry label.
- `clickFirst(step,oneStep)`: produces a corrective message telling the model to click the intended input field before attempting keyboard input when focus cannot be proven.

### Guard state and lifecycle

**Constructor / reset / policy**

- `constructor(options)` stores the injected adapters and calls `reset()`.
- `asks(step,item,kind)` always requires review for a numbered selection; review mode `never` disables optional approval; `matters` asks only when the consequence classifier returned a kind; other supported mode asks for all sensitive steps.
- `reset(keepAccess,options)` aborts the prior controller, creates a fresh AbortController and clears capture/observation/retry/stalled/hover/focus/target/typed/postcondition state. It closes the accessibility adapter unless `keepAccess` is requested, which supports multi-command numbered-selection flows.
- The `signal` getter exposes the current AbortSignal to helpers and native adapters.

**Typed-message and user movement context**

- `wrote(text)` remembers exact text for a later Send question only when a foreground app and the current window can be identified. It suppresses the text after repeated typing actions so the UI does not claim that a partial message is the entire message.
- `written(app,item)` returns that text only when it is under five minutes old, the app ID matches and `inWindow()` confirms the same target window.
- `inWindow(window,item)` uses the accessibility `matches` helper for an item, or a fresh map/window ID comparison when no item is given. A slow helper result falls back to focused-window identity.
- `moved()` invalidates old observation/map/focus/capture/hover/pointer-placement/background-window/typed state after the controlled desktop changes screen.
- `hands()` snapshots a monotonic timestamp plus click and key-stroke counts. A null count indicates that the platform cannot supply that signal.

### Accessibility mapping and screen observation

- `map({at,named})` captures current display bounds, optionally checks for another monitor, validates restricted scope and asks the accessibility adapter for a snapshot. It then converts the snapshot into normalized controls via `controlMap()`. Point-scoped mappings preserve the point in each target; the active window promise is separately exposed through `looked`.
- `otherScreen()` first uses a known window frame. If unavailable, it combines the current focused frame/field and a fallback any-window frame. It returns true only when evidence indicates the keyboard window is wholly outside the shared screen; ambiguous partial visibility returns null.
- `backgroundButton(step,item,observation)` permits only a plain coordinate click outside the currently keyboard-focused window, on a positively identified button whose center matches the requested point. If the target was not already mapped, it performs point-scoped mapping; it then preserves the original window/control target and anchor for later verification. It refuses any case where native activation cannot be proven.
- `focused()` reads current focus from the access adapter or windowAt fallback and combines opaque window/source IDs, scaled frame/field geometry and current human click/stroke counters.
- `focusedIn(hands)` binds focus to a screenshot moment. It may warm/retry the Windows reader; for browser/window-only results it retries field detail twice at 80 ms. If the focus answer arrives more than 400 ms late, it checks click/stroke counters and drops field certainty when human input may have changed the target.
- `saw(frame,hands)` starts a per-frame focus lookup only once, caches the result in a Map and retains at most three screenshot entries.
- `select(item)` binds a selected accessibility item to a fresh frame and confirms both its identity and its exact hit-test result. It will not replace a stale control with another same-named control.
- `point(text,language)` parses a supported local point-label phrase, finds a unique named accessibility control, confirms identity and displays a label at the control's center. It returns false for ambiguous, stale or unsupported requests.
- `observe(frame,share,named)` begins one model observation. Missing frames clear state and close access. For a valid frame it updates previous action notices, sets the screenshot/map/focus record and establishes a capture token. Named control hints are returned only when sharing is explicitly true; otherwise the map remains speculative and is not exposed.

### One-use control-reference dispatch

- `bind(frame,dispatch)` binds a returned dispatch closure to the exact capture token and screenshot. The closure checks request abort and capture identity before every use; it cannot be reused for another observation.
- Its internal `target()` resolves a ref from the capture's local refs map and converts it into a normalized click/effect step at the observed control center.
- `run(steps,region)` rejects stale/reused capture tokens. For a valid single reference step it rechecks native accessibility identity, privately attaches the chosen target as `capture.goal`, then dispatches through the normal click guard path. Non-reference batches are split through `upToNextLook()` and dispatch only the pre-click segment.
- `run.forComparison()` converts a reference into a local click-step signature for provider repeat filtering without sending raw ref identifiers to the input executor.
- `run.unsent()` exposes whether the call ended before a dispatched action was sent.

### Postcondition tracking and cached frames

- `notice(frame)` evaluates the awaited callback from a later frame. When an effect is confirmed, it clears uncertainty/retry flags; only a certain outcome clears the retry/stalled history.
- `uncertain` is true while a postcondition callback remains outstanding and the request has not marked it lost.
- `late()` gives delayed application changes up to one second to appear using repeated screen reads; it sends no new input.
- `takeFrame()` consumes the cached frame only if it is less than 180 ms old.

### Pre-dispatch validation: `before(step,check,options)`

This is the main execution gate. It performs the following sequence:

1. Clears stale frame cache/aim state and checks AbortSignal; rejects raw control references, unverified dependent mutations and keyboard input after an unresolved pointer/user takeover.
2. Resolves the target item from the current observation map and exact normalized point. If the action belongs to a control-reference dispatch, it verifies that the goal/capture/item are still the same.
3. In restricted scope, only centered native button clicks are accepted and background operation is refused. Background mode routes through `backgroundButton()`; point-scoped target entries are not accepted as ordinary foreground clicks.
4. For mutating steps, stores an action signature, blocks near-repeats or previously stalled actions (including repeated typing and same-direction scroll), and halts after three stalled records.
5. Determines whether the action needs review. A coordinate move with an observation checks its hover patch and returns early. Non-click safe actions can return early after optional condition recheck.
6. Checks caller conditions, captures or reuses the relevant frame, obtains focus for keyboard actions, and associates an observation if none exists.
7. Resolves the current foreground app and consequence category via `cost()`. It asks when `requireReview` or configured `asks()` says so. Approval proposal carries step, observed item, frame, AbortSignal, kind, app, confirmed prior typed text and `needsHand()`.
8. After approval, waits 85 ms, re-runs takeover check, confirms the same foreground app and—when the question quoted prior text—the same typed-message window.
9. Captures the before-state and, for unapproved/non-background plain clicks on an accessibility target, creates a click watcher. Then it waits for the target frame/focus to settle: focus can be retried twice, key area must remain unchanged, pointer target patch must match, and animated content can use `lively()` / `watchPlace()`.
10. Rechecks caller-supplied conditions and verifies the original target/focus before dispatch. Reference clicks receive an additional final accessibility identity/hit-target check.
11. If there is no accessibility item, returns the frame/optional focus baseline for later comparison.
12. For a centered button, it uses native accessibility `press` rather than a pointer. A 35-ms polling interval runs takeover checks during potentially slow native activation. The helper's `pointer` result is accepted only with a subsequent watcher/target check; `unsent` cannot silently become a second click; unknown/time-out results stop with an explicit no-second-click error. Successful activation returns `{pressed:true,hands}`.
13. For a non-centered/non-native target, returns the prepared before-state for the higher-level pointer input path.

### Pre-dispatch repaint/takeover helpers

- `watchClick(check)` captures Windows foreground-window identity and click/stroke counters. Its returned callback rejects if the window or counters changed. Platforms without both counters get no such watcher.
- `painted(before,step)` handles a transient repaint/hover state only when a watcher exists. It rechecks the original accessibility target before and after another frame; it never substitutes a different control.
- `watchPlace(before,step,area)` samples an appropriate box/field/pointer region through the injected movement comparator, once per step. It does not send input.
- `lively(before,step,now,area)` determines whether an animated surface genuinely changed or whether the target identity remains stable. For sensitive/non-ordinary actions, it also requires the original native target still to match.
- `quietSince(since)` asks the platform adapter whether the user has been inactive since a timestamp. A positive answer arriving more than 50 ms after the local request start is downgraded to null because it may refer to a later moment.

### Changed-target recovery: `lookAgain(error,ran)`

This handler accepts only errors carrying the structured `redrawn` metadata created by the pre-dispatch checks. It refuses recovery when there is no observation, two re-look attempts have already been used, approval was already answered, a control-reference goal is active or restricted scope is enabled. It then:
- checks the person stayed in the same focus/input state;
- waits for a screen patch to become calm (maximum 1.2 seconds/10 polling intervals) unless the surface is known to be lively;
- marks the current/remaining action suffix as skipped;
- records whether a new click is required to restore keyboard focus, clearing some repeat state only for unnamed targets;
- invalidates cached/newest frames so the next model decision must use a fresh image;
- marks the provider capture as unsent only when all prior steps were non-mutating or the unplaced click is the only exception;
- returns an explicit message describing which steps ran, what was skipped, whether a click is required and that already-run steps must not be repeated.

### Focus helpers and forward/recheck

- `stayed(step,seen,since)` checks current focus/window identity. For keyboard steps it additionally checks the key area and human click/stroke counters; if those counters are unavailable, it uses the platform's untouched query.
- `stays()` returns a cheap callback for multi-chunk text: if the person clicks after typing began, the next chunk throws takeover.
- `cameForward(before,step)` updates focus after a window is brought forward and narrows ordinary click verification to a small region around the requested point, then delegates to recheck.
- `recheck(before,step,area)` re-verifies target accessibility identity, screen patch/lively state and the originally observed focus/window frame. A late AX response is accepted only in a restricted case (no custom confirmation/verify, no boolean state expectation, and same focused window). If visuals/identity/focus no longer support the original action, it stops.

### Hover capture

- `hover(step,{hover})` captures up to four frames, 100 ms apart, until the target-area hover appearance stabilizes. It records the target point and frame.
- `hoverFrame(point)` returns that frame only when the next action uses nearly the same point (under five normalized units per axis).

### Post-dispatch result handling: `after(step,more,options)`

This is the other main safety gate. It runs only for actions classified by `mutates()`. It:
1. clears request screenshot/typing state as appropriate, tracks whether a click/open places the pointer for the next input, and invalidates prior typed text unless the action is type/scroll;
2. captures the current screen and current click/key counters, with caller-supplied takeover checks before and after capture;
3. detects whether the clicked local target patch, scroll result or text field changed; takes a second look after 120 ms when the first sample appears unchanged;
4. optionally waits for app launch/focus/animation/tab painting to settle with bounded polling (the loop limits vary by action: open, local click, final look or late keyboard result);
5. predicts deterministic post-click state for radio/tab/checkbox/switch/menuitem controls and asks the native accessibility layer to confirm the expected state; a missing/unconfirmed state becomes a hard unverified result;
6. infers whether the user used the keyboard/mouse since the action, whether a click arrived, whether the keys are still in the intended window, whether the focus was lost, and whether the next action would be sent to another field/window;
7. updates pointer placement, strayed/lost/unplaced/unseen/unverified flags, awaited postcondition callback, retry and retryPoint signatures, stalled-action history, cached frame, current observation and focus snapshot;
8. returns explicit safety text for uncertain clicks, no visible change, failed/unconfirmed toggle, unsafe scrolling, or skipped dependent actions. It intentionally does not assume a timed-out/ambiguous click succeeded and block blind repeated input.

### Review observations / limitations

1. **The Guard is deliberately fail-closed on stale references and screen/identity changes.** The same-named control is not silently replaced after the approval screenshot; it uses the original target window/control identity.
2. **Human review is not just a button-name check.** It combines configured review mode with the local cost classifier, control scope, input/action type, exact target, app identity and whether the target remains visually/native-identical.
3. **A model's `confirmed` flag or text cannot grant permission.** The guard only uses the injected approval result and local target checks.
4. **A safe review mode does not make click dispatch unguarded.** Clicks still enter the target/identity and pre/post verification path even when `asks()` returns false; that setting suppresses the optional approval prompt, not the input safety checks.
5. **The current `needsReview` helper is action-only.** It accepts one parameter and ignores the extra item passed in `before()`; control identity/effect is evaluated in the separate `cost()` call.
6. **Native accessibility activation has a strict fallback policy.** Only a centered observed button can use `access.run("press")`; pointer fallback is allowed only when the helper explicitly reports pointer/unsent and the guard can install a final click watcher. Timeouts/errors do not trigger a second click.
7. **The native press poll is bounded by the adapter promise, not an internal hard timeout in this method.** The surrounding access helper must enforce its own timeout/abort contract; the guard polls takeover every 35 ms while it waits.
8. **Platforms with missing human-input counters use broader visual/untouched checks.** Null counters are not treated as proof of no activity.
9. **The dynamic-content path is conservative.** For lively screens it tries an injected movement comparison and keeps accessibility identity; a permanently moving video/game may prevent a stable approval target and require a pause.
10. **Look-again recovery is bounded.** It is not an automatic retry of the action: it sends no input, skips the remainder and forces a fresh screen observation. It can happen at most twice for an observation lifecycle.
11. **Retry detection is based on action signatures and stalled outcome records.** It stops repeated/nearby unconfirmed clicks, same-direction scrolls and repeated typing patterns; a new confirmed result resets the stored stalled history.
12. **Postconditions are not uniformly binary.** Some platforms can confirm through accessibility state, some through visual patch comparisons, and some can only return unknown. The code keeps a separate unverified state rather than treating unknown as success.
13. **The screenshot/focus cache is bounded but stateful.** It retains only three focus lookups in `sights`, a capture token for one model response and a recent frame under 180 ms. Callers must call `reset()`/new observation at the right lifecycle boundary.
14. **Potential cross-platform identity nuance:** `sameWindow()` regards IDs as the same if either `window` or `source` matches. This accommodates platform backends with different ID semantics, but callers must ensure those identifiers are stable within their own namespace.
15. **Potential API contract nuance:** `quietSince()` returns true only when the platform's untouched answer is true and the local response arrives quickly; otherwise it returns false/null. The calling paths treat null as uncertainty and false as activity, so the adapter's return values need to preserve that contract.
16. **The Guard itself does not create screenshots or activate native controls.** A missing or misconfigured adapter can reduce capability or cause safe failure; the full system safety depends on correctly wired access, focus, scope, screen, approval and input adapters.

### Related test source inspected

`test/control-guard.test.js` is a direct integration-style fixture suite around `Guard`. The named cases cover:

- named/control-map eligibility and keeping native target identities private;
- explicit label sharing and revoking it when custom destinations change;
- local point detection without waiting for the helper, optional labels, and identity rechecks;
- Chinese point/label resolution and rejection of ambiguous/stale/compound requests;
- approval of centered navigation buttons and blocking native input after focus/window change;
- preventing model text or a `confirmed` flag from self-approving an action;
- approval-mode migration, `matters/all/never` behavior and forced workflow approvals;
- rejecting changed targets and refusing pointer fallback after a failed/uncertain native press;
- foreground/background button path constraints, control identity and pointer-only restrictions;
- state sharing restrictions and verifying expected toggle state plus visible response;
- Windows repaint/hover handling, original-checkbox checks, no second click, and last-handoff validation;
- repeated/near-coordinate action blocking and no-progress/stalled batches;
- aborted/empty reads, late screen updates, unrelated motion and blinking caret not falsely confirming a click;
- typing after an arrived click while preventing duplicate click/typing, waiting for the click effect to draw, and tab/document paint timing;
- cancellation/Stop during approval, focus lookup, window settle and app launch;
- timeouts cancelling slow native requests and discarding late results;
- open aliases and local command behavior without review.

The test source was inspected, including its individual test names and Guard call sites. The tests were not executed.

## Batch conclusion

- The full 66,264-byte original file was committed before annotation. Its blob hash matched the uploaded ZIP member exactly at import time.
- Explanatory comments were then added to the module, helper functions and Guard's principal methods. Executable logic was not intentionally changed.
- The annotated file passed JavaScript syntax parsing; no runtime or behavioral tests were executed.
- This is a detailed review of this large file, not completion of the 671-file Opensky ZIP. The next dependency is to inspect platform/AX adapters used here (`controls/map.js`, `controls/platform.js`, `controls/front.js`, `controls/outcome.js`, `controls/windows.js`, `controls/linux.js` and `controls/mac.js`) and then continue through every remaining source/test/config/asset file.
