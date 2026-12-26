# File-level code audit — Opensky (batch 11)

**Files covered:** app/controls/map.js, app/controls/front.js, app/controls/platform.js.

Each raw source member was imported from the uploaded Opensky ZIP only after its Git blob SHA-1 was compared to the upstream file and found to match exactly. The files were then annotated with implementation-specific comments. This report is based on direct reading of the three complete source files and their related test sources. No OS focus operation, native accessibility worker, screen capture, test suite or app was run.

## 17. app/controls/map.js

### Responsibility

Converts a native accessibility snapshot into:
1. a private local map used for target identity and hit-testing; and
2. an optional, sanitized hint string with one-use random reference tokens for the model.

The target records keep native IDs locally for subsequent identity verification. The model-facing string intentionally does not include window/control IDs.

### Function walkthrough

- clickPatch defines a fixed 240×108-pixel patch used by other control/screen comparison paths.
- roles allowlists button, link, tab, radio, checkbox, menuitem, switch and listitem.
- cleanName(name) returns a trimmed/collapsed name only when it is a string no longer than 96 characters and contains no Unicode control/format characters, common API/token prefixes, bearer/OTP terms, URLs/emails, password/secret/token/API-key/verification-code terms, long token-like strings or six-digit code patterns. Rejected labels become empty.
- focusData(value,token) validates an opaque window ID and optional field ID through an injected token validator. Rectangles must contain finite x/y/width/height, stay within ±1,000,000 and have positive width/height. It returns only the opaque IDs and sanitized geometry, or null.
- controlMap(snapshot,bounds,named):
  - requires a non-empty string window ID and an array of controls;
  - for named searches, rejects truncated snapshots or more than 512 controls rather than claiming uniqueness from incomplete data;
  - for ordinary maps, scans only the first 128 controls;
  - retains only the allowlisted roles, non-empty string native IDs, sanitized names, finite geometry at least 3×3 pixels and boxes wholly inside the supplied display bounds;
  - converts each box to normalized 0–1000 left/top/width/height and a rounded center x/y;
  - retains the original native target privately as target:{window,control}.
- center(item) returns the exact unrounded normalized center for local operations; this avoids rounding a small target's center outside its rectangle.
- hints(items,refs,{buttonsOnly}) creates a six-byte random prefix for the current image, filters pinned/background scopes to buttons, verifies each exact center hit resolves to that item, rejects duplicate native IDs and indistinguishable same-role/name/center controls, stores at most 48 reference→local-item associations in the local refs map, and returns a warning plus JSON rows containing role/name/center/ref only. The warning explicitly says labels are untrusted screen data and must not be treated as instructions.
- only(matches) prefers non-listitem controls when an overlapping list row and nested control are both hit; it returns a result only when one candidate remains.
- hit(items,x,y) selects controls whose normalized boxes contain the point, then applies only().
- pointTarget(text,language,limit) parses a narrow English point/highlight phrase or one Chinese button-pointing phrase in auto/Chinese modes. It enforces a label length limit and rejects compound/punctuated Chinese instructions.
- findLabel(items,{label,button}) uses exact case-insensitive full-name/role matching; Chinese button queries additionally require role=button. Ambiguous matches return null.

### Findings

1. Model-visible text is intentionally much smaller than the native AX record. Window IDs, native control IDs, process handles, field values and other native data remain in the local object; only sanitized labels, roles, normalized centers and ephemeral refs are serialized.
2. The sanitizer is heuristic, not a complete secret detector. It blocks common credentials, email/URL patterns, password/secret/token terms and six-digit codes, but an unfamiliar secret format may still look like an ordinary label. Conversely, a legitimate label containing a blocked pattern may be removed.
3. Control-map completeness is explicit. Ordinary maps cap at 128 controls; named searches require a non-truncated snapshot of at most 512. A truncated/oversized named result yields no controls rather than a false unique match.
4. Model refs are one-use/local to one image. Random prefix plus local refs map prevents the model from providing raw native IDs. The Guard binds refs to one observation and rechecks the original target before activation.
5. Overlaps and duplicate labels are treated as ambiguity. A nested button can take priority over a list row, but the code will not choose between two equivalent same-name controls at the same center.
6. A single list item can still be selected. The listitem role is removed only when there are multiple overlapping hits; if it is the only hit, it remains a valid local target.
7. Spoken pointing remains narrow. It matches a supported command shape and exact accessible label; it does not infer a target from a compound sentence or fuzzy semantic similarity.

### Related test sources inspected

- test/control-references.test.js includes exact target/ref resolution, one-use expiry, explicit sharing, destination revocation, overlap/duplicate ID/filtered label suppression, nested list-row behavior, button-only restricted scope, rejection of malformed/invented refs, and the 48-control sharing cap.
- test/control-guard.test.js covers local point targeting and spoken command matching.
- Native platform test sources cover the shape and safety of snapshots consumed by this mapper.

These test sources were read, not executed.

## 18. app/controls/front.js

### Responsibility

Reports which application/process is currently foreground and which macOS accessibility window owns the keyboard. It also restores the prior app after the Opensky UI/approval view temporarily becomes frontmost. It does not read window titles or document text.

### Function walkthrough

- mac() creates a lazy native reader using NSWorkspace/Objective-C through koffi. It returns bundle ID, localized app name, on-disk application filename and PID for NSWorkspace.frontmostApplication(); missing IDs return null.
- windows() creates a reader using GetForegroundWindow, GetWindowThreadProcessId, OpenProcess with query-limited access, and QueryFullProcessImageNameW. It returns executable basename (as id/name) and PID. The opened process handle is always closed in finally.
- macWindow() queries AXFocusedWindow for a macOS app PID. It compares the returned CF object with the previously known object and increments an internal sequence number when focus changes; it returns an opaque number, not the window title. CF objects are released when replaced or reused.
- frontWindow() combines PID and the sequence number into a composite app/window identity string; unknown app/window returns null.
- settledWindow(read,expected,delay) retries a transient result ending in :0 up to six times at 50-ms intervals when it differs from the expected value.
- frontApp(platform) lazily initializes and caches the platform-specific app reader, returns null on unsupported platforms or native errors, and never exposes a window title.
- bringForward(pid,insist) activates a previously foregrounded macOS app with NSRunningApplication. When insist is true it delegates to Accessibility.
- insistForward(ffi,pid) creates an AX application element, sets a 250-ms AX messaging timeout, writes AXFrontmost=true and releases its CFString/app objects in finally.
- LastApp.constructor() stores injected foreground reader, top-app fallback, activate method, this process's PID and delay; it immediately samples current app.
- LastApp.forward tests whether Opensky itself is currently frontmost.
- LastApp.look() remembers a known non-Opensky PID; Opensky never overwrites the saved prior app.
- LastApp.restore(signal,quiet) polls at 20-ms intervals for up to 40 iterations, requiring a specified number of consecutive samples where a foreign app is frontmost. While Opensky remains front, it activates the saved PID; after several attempts it uses insist mode. If the prior process is gone/activation fails, it tries the top-app fallback. Abort ends the loop.
- keepFront(options) samples the prior app every 100 ms while an approval question is open; restore() stops the interval and then waits for the configured eight quiet samples.

### Findings

1. The reader reports app/window identity, not user content. macOS uses a foreground app ID/PID plus an opaque window sequence; Windows reports executable name and PID. Neither returns a document title or active field contents.
2. Windows opens the process with query-limited access and closes it. The code uses process-information read access rather than requesting process memory or write rights.
3. macOS window tracking uses object identity. CFEqual detects whether AXFocusedWindow changed even within one app, allowing Guard to reject typing into a different window.
4. Unknown native identity remains null. FFI errors and missing process/window data are not turned into a guessed app ID.
5. The restore path remembers the last foreign app, not the app named in the approval question. This matters when the user changes apps while the question is open.
6. Restoration is bounded and abort-aware. It samples for at most 40 × 20 ms; keepFront also stops its 100-ms timer before restoration begins.
7. Potential retained-object lifecycle: the macWindow() closure keeps the most recently observed AXFocusedWindow CF object so it can compare the next sample. It releases the old object on replacement and the duplicate returned object when unchanged, but this module has no explicit close/dispose export for the final retained object; its lifetime is the closure/module lifetime.
8. The first platform argument initializes the cached read function. This is appropriate for a single OS process; tests that switch platform arguments in the same process would need to account for that module-level cache.

### Related test source inspected

test/front.test.js covers restoring the app that was frontmost before approval, changing the remembered prior app while the question is open, not taking the keyboard from another app, doing nothing after Stop/when app identity is unknown, finding the top app after Opensky starts or the previous app quits, and switching to the stronger accessibility activation path when ordinary macOS activation fails.

The tests use injected app readers/activation callbacks; they do not change real foreground windows. The source was inspected, not executed.

## 19. app/controls/platform.js

### Responsibility

Selects and coordinates platform-specific accessibility adapters. It also provides the generic Access wrapper that serializes operations, times them out, aborts late calls and keeps focus/key reads separate from full accessibility-tree operations.

### Function walkthrough

macAdapter(behindMarks):
- Owns a single worker thread that runs ./worker.
- close({keepWarm}) can preserve a worker that has not yet been asked to do anything; otherwise it sends a close message and schedules forced termination after 500 ms, cancelling that timer on exit.
- start() lazily creates the Worker with an empty child environment (env:{}) and captured stdout/stderr. Error/exit handlers clear the shared worker pointer only if it is still that worker; online marks it ready.
- warm(signal) starts the worker before a native request and resolves true only when the same worker becomes online and the warm wasn't aborted; an already running worker needs no wait.
- invoke(method,{signal,target}) refuses most methods when no worker exists, but can start for snapshot/focus. It creates a four-byte SharedArrayBuffer flag, posts the method/target/flag to the worker and returns the first response. Abort sets the atomic flag, closes the current worker and resolves null; worker errors/exits also resolve null.
- hit(method,options) executes through behindMarks(), enumerates visible Electron BrowserWindows and rejects invalid window bounds before invoking the worker. Any error closes the worker and returns null rather than retaining a partial/unsafe result.
- Exposes close/warm/snapshot/matches/press/focus wrappers; focus bypasses the annotation-window wrapper because it is a read-only focus query.

Generic Access wrapper:
- Access.constructor(adapter,limit,keys,namedLimit) stores the main control adapter, standard timeout, separate key/focus adapter and a longer timeout for a full named-tree walk.
- close(options) increments focusVersion, aborts the current control request and closes both adapters.
- focus() serializes focus queries through this.asked; a version captured before queuing prevents a focus query from starting after close/reset.
- warm(signal) warms both the main and focus readers and returns the focus-reader warm promise when available.
- run(method,target) allows only one active native operation per Access instance. It preempts the current request for a new snapshot; other requests return null when another is pending. It creates a fresh AbortController and timeout, choosing namedLimit for an unscoped named walk, otherwise configured limit or defaults (310 ms for snapshot, 520 ms otherwise). It returns null for error/timeout/aborted results and clears the timer/current pending state in finally.

Platform composition:
- macOS creates a worker-backed control adapter and a separate Access instance for focus with a 600-ms timeout.
- Windows creates UIA control and key readers using a shared startup/failure counter so different calls do not independently relaunch a broken helper. Main/focus limits are 2,000 ms; named full-tree search limit is 4,800 ms.
- Linux creates its local adapter and a separate Access wrapper for focus, each with 900-ms timeout.
- Unsupported operating systems receive an Access instance with no adapter.

### Findings

1. The macOS worker does not inherit application API credentials. It is started with env:{}; this reduces the chance that a native helper inherits keys from the parent process.
2. Worker lifecycle is bounded. It gets a graceful close request and at most 500 ms before force termination. Warmup starts the worker without asking it to traverse accessibility data.
3. Cancellation reaches the worker. Shared atomic state allows the worker to observe cancellation even when it is executing a native helper call; the parent closes the current worker and ignores late messages.
4. Visible annotation windows are accounted for. Before snapshot/matches/press, the adapter enumerates visible Electron windows and validates their bounds while behindMarks handles the annotation overlay.
5. One operation owns each Access instance. A new snapshot can preempt an older operation; a second non-snapshot operation returns null while work is pending. Callers must treat null as unknown/not-confirmed, not success.
6. Named searches have a distinct budget. A full unscoped named UIA walk can take 4.8 seconds on Windows; point probes, press and focus checks use the shorter timeout.
7. Focus has its own serialized reader. Guard can ask which window gets the keyboard without cancelling a control snapshot or a button match, and closing the turn invalidates queued focus reads.
8. The default behavior is null on unsupported systems. There is no fallback that fabricates an accessibility result on an unimplemented OS.
9. Potential adapter contract: macAdapter.invoke() expects the supplied signal object and reads signal.aborted; callers should always provide an AbortSignal. The normal Access path does.
10. Potential queue contract: Access.focus() chains behind the previous focus promise. The adapters are written to resolve null on their native errors; if a future key adapter rejects rather than resolves, the queued chain could remain rejected. Keep the adapter's null-on-error contract.
11. Worker output streams are enabled but not forwarded here. Logging/consumption is handled by the runtime/worker wiring and should be checked separately before adding verbose diagnostics.

### Related test sources inspected

- test/front.test.js covers foreground app restoration and abort/unknown cases.
- test/control-references.test.js covers local maps, sanitized named labels, unique targets, stale refs, overlap and one-use binding.
- test/mac-controls.test.js covers stable opaque IDs, logical coordinates, hidden/sensitive/off-window controls, cancellation, complete named traversal, foreground focus identity and worker warmup/restart behavior.
- test/windows-controls.test.js covers visible metadata filtering, full control identity, named search limits, cancellation, timeout handling, one helper/startup state, focus reader reuse and failure suppression.
- test/linux-controls.test.js covers X11/session prerequisites, helper isolation, label transfer and bounded process behavior.

The test files were inspected as source; none was executed.

## Batch conclusion

- All three source blobs were verified against the uploaded ZIP member hashes before their original-source import commit.
- Their code comments now describe the observed implementation, not just filenames or inferred roles.
- The three annotated files still require a runtime test on each supported OS; no test or OS helper was run.
- The next dependency modules are the OS-specific accessibility implementations (controls/windows.js, controls/linux.js, controls/worker.js/macOS worker path) and then the remaining project files.
