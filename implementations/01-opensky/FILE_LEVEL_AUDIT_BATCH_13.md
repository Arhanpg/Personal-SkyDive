# File-level code audit — Opensky (batch 13)

**Files covered:** app/controls/mac.js, app/controls/windows-helper.cs, scripts/windows-helper.js.

The original source files were committed to the implementation tree before annotation. Their raw uploaded ZIP blob hashes were checked against the upstream repository files and matched before import. This report follows the native implementations and the relevant Mac/Windows test sources. No compiler, UI Automation helper, AX adapter, app, device input, or test was run.

## 23. app/controls/mac.js

### Responsibility

Implements the native macOS Accessibility API adapter loaded inside the worker thread. It uses koffi bindings to ApplicationServices/CoreFoundation, creates local AXUIElement references, filters eligible controls, creates opaque stable IDs and performs a final AX hit test/identity check before the one permitted native AXPress.

### Native API surface

createAdapter(lib) binds:
- Accessibility trust status (AXIsProcessTrusted);
- AX system-wide/application elements and process ID;
- per-element messaging timeout;
- attribute, multiple-attribute and child-range copies;
- system-wide hit testing and action-name retrieval/perform;
- AXValue unpacking for CGPoint/CGSize;
- CF retain/release/equality/type ID, booleans, strings and arrays.

The role map accepts buttons, links, checkboxes, tabs/tab buttons, radio buttons, menu items and switches. A separate container set allows traversal through groups/toolbars/web areas/scroll and split areas/tab/radio groups/sheets/drawers/popovers/lists/tables/outlines/rows/cells/grids/menus without exposing those containers as model controls. Window buttons with no title use subrole-derived labels such as Close, Minimize, Zoom and Full screen.

### Type and geometry helpers

- string(ref) reads only actual CFString values up to 96 UTF-16 characters and converts them to UTF-8. Malformed values return empty.
- flag(ref) accepts only CFBoolean.
- choice(ref) accepts CFBoolean or CFNumber exactly 0/1. Strings, AXValue wrappers, non-numeric values and mixed/indeterminate values remain null.
- pid(el) returns a PID only for a genuine AXUIElement.
- bounds(position,size) requires the CGPoint/CGSize AXValue types, unpacks two doubles each, and rejects non-finite/zero/negative extents.
- same(a,b) compares the exact shareable fields: id, role, name, x/y/width/height.

### Opaque identity and CoreFoundation ownership

- kept.win and kept.el retain up to four recently seen AX window/focused-element objects. remember() uses CFEqual to recognize the same object, preserves a random UUID for that object, moves it to the front, retains new objects and releases the oldest over four.
- forget() releases both retained lists.
- drop() releases the previous snapshot's retained window and every retained control AX element.
- dispose() releases focus/window caches and the saved snapshot.
- Every request has an owned array. Native Copy/Create values and temporary attribute-name CFStrings are released in a request-level finally block. Borrowed array members are not independently released.
- The adapter's native instance registers dispose() on process exit. The worker's close operation also calls it.

### Request lifecycle: run(target,press,options)

- Distinguishes focus reads (target === "focus"), snapshot reads (target === null) and a match/press against a saved target.
- Uses monotonic deadlines: 160 ms for focus and 240 ms for snapshot/match/press.
- Every native request passes through check(), which throws on AbortSignal or expired deadline. The outer catch maps failure to null for focus/snapshot and false for match/press.
- copy() invokes a Copy/Get API and owns its returned value. Missing/unsupported attributes are normal in ordinary traversal. In named traversal, unexpected AX errors throw "Incomplete AX search" because a failed element read could hide a duplicate label.
- read() uses CopyMultipleAttributeValues where available; creates/owns each attribute-name CFString and the returned array.

### Focus / background-window resolution

- hitAt(x,y) first rejects points inside the bounds of visible Opensky-owned windows. It then uses the system-wide AX hit test for the external app under the point.
- focus() either identifies the frontmost external application/window or resolves a background app under the supplied anchor point. It checks process identity, hidden/frontmost state, AX window role, owner PID and bounds; it sets short timeouts on the chosen app/window elements rather than globally altering the system-wide AX element.
- stillFocused() re-reads the current app/window and frame before returning focus metadata or using a target. A moved window, changed focus or disappeared app invalidates the operation.
- Focus output contains opaque window and field IDs plus frame/field geometry; it does not read field names, roles or values.

### Target matching and control extraction

- hitControl(el,x,y) compares a fresh system-wide AX hit-test result with the expected control. A direct static-text/image child of the control is allowed as its presentation label; a different interactive element, app or overlay is rejected.
- inspect(el,enqueue) checks owning PID and AX window identity; rejects hidden, disabled and AXSecureTextField elements; enqueues recognized container roles instead of exposing them; accepts only roles in the allowlist and enabled controls; reads AXWindow, AXPosition, AXSize, AXTitle and AXDescription only after the role is known; requires the same owning window and box fully inside the frame; sanitizes name through shared cleanName(), with fixed fallback names for native window buttons; and confirms the control center is still hit-tested to that exact element.
- State metadata is limited to boolean control state. Menu item uses AXExpanded; tab uses AXSelected/AXValue; checkbox/radio/switch use AXValue only through the constrained choice() parser.
- enqueue() traverses AXVisibleChildren first, otherwise AXChildren, and asks for one extra child to detect truncation. The local queue is bounded to 256 entries.
- Snapshot traversal emits at most 64 controls for ordinary snapshots, stops at its deadline, and marks truncation when the search cannot prove completeness. Named searches abort on an incomplete search rather than returning a potentially non-unique name match.
- Stable local control IDs from the previous snapshot are reused only when the same AX element is found again. The new snapshot retains the AX window/control objects until the next snapshot/drop/dispose.

### Match and press

- For matches/press, the request must reference the current saved window ID and exact control identity; the snapshot can be used for only one press.
- It looks up the original local AX element, requires a button role for press, reads the AX action names and requires the fixed AXPress action to be present.
- It re-inspects the native element and checks all returned control fields/state plus current focus/window before use.
- For press it sets the saved snapshot used flag before the final cancellation check and AXUIElementPerformAction, so a failed/uncertain activation cannot be replayed as a second press.
- It returns a boolean only; it never falls back to an unguarded pointer click.

### Findings

1. No window title or field content leaves this adapter. Focus reads only AX window/field identity/geometry. Control reads request a role-appropriate label only after the element is known to be an allowed non-editable control. AXValue is limited to a few boolean/selection states and string values are rejected.
2. AX calls are isolated in a worker and short-deadline request. The adapter checks abort/time before every native call; the parent worker can terminate the whole thread if a native call blocks.
3. The adapter keeps native references only for local verification. Public results contain UUID-like IDs and geometry; raw native pointers and AX objects never serialize.
4. A stale or changed target fails closed. Before a match/press it verifies the current snapshot, AX element equality, current owner/window, geometry, label and state. Replacement controls with the same label get a different identity.
5. The one-use press is deliberate. The used flag is set before AXUIElementPerformAction. If the native app times out/fails after the call may have started, the old target is not activated again.
6. Named lookup has stricter completeness rules. Unexpected AX read errors become an incomplete-search failure; the code will not claim a unique control based on a partial named traversal.
7. The shared cleanName filter is heuristic. It suppresses known sensitive-looking labels; it does not prove that all ordinary accessible names are safe to display.
8. The adapter supports only the listed AX role map. A control with an unsupported native role is not exposed even if it is visually actionable; the design prefers explicit support over guessing.
9. Retained focus IDs are bounded to four prior objects. Returning to a previously retained focus target can preserve its identity; after eviction, a later observation may receive a new ID, which is conservative for revalidation.
10. The code reads a handful of AX attributes. The CopyMultipleAttributeValues path can still return an error if one requested field is unsupported; named traversal treats unexpected failures more strictly than ordinary snapshot.

### Related test source inspected

test/mac-controls.test.js covers:
- stable opaque IDs and absolute logical coordinates, including negative multi-monitor origins;
- exact target matching and one AXPress only; a second press on the same snapshot is refused;
- background target anchoring without switching the keyboard focus;
- system-window button names when native labels are empty;
- omission of sensitive labels, secure/editable fields, hidden/disabled/off-window controls, and never reading AXValue on text/password fields;
- stale control/window/label/geometry/state changes and overlay hit testing;
- boolean checkbox/radio/tab/menuitem state without exposing arbitrary values;
- replacement control identity, direct-child caption handling, cancellation/lost focus and no retry after AX timeout;
- 64-control ordinary snapshots versus complete named lookup through 256-node traversal bounds;
- focus ID stability, field position changes, ambiguity, missing geometry, focus switching and AbortSignal handling;
- exclusion of Opensky-owned windows from system-wide hit tests;
- parent worker warmup, worker shutdown/dispose, fresh visible Electron window bounds and behavior after slow worker startup.

The tests inject fake koffi/CF objects and fake AX elements. Their assertions were inspected, not executed.

## 24. app/controls/windows-helper.cs

### Responsibility

Implements the standalone C# Windows UI Automation process launched by windows.js. It owns the actual UIA AutomationElement objects and exposes a small JSON-line protocol to the Node parent.

### Data types and identity

- ControlInfo contains opaque ID, role, name, screen bounds and nullable boolean state. Same() compares every field exactly; a name/state/geometry change invalidates the previously approved target.
- Place contains a rectangle and From(Rect) rejects coordinates outside ±1,000,000, non-finite values and dimensions under one pixel.
- FocusInfo contains opaque window ID plus frame, field, outer and DWM-visible rectangles. It has no field name/value.
- ActiveWindow.Identity(element,prefix) hashes the UIA RuntimeId using SHA-256 and a process/window prefix to produce a stable opaque control identity.
- The constructor sets per-monitor-v2 DPI awareness, resolves the foreground HWND (or a window beneath an approved anchor point), gets its PID, rejects the current Opensky process/invalid owners/inactive windows, creates the root UIA element and configures a CacheRequest for only the fields used by the adapter (role/process/password/offscreen/enabled/bounds and pattern-availability flags).

### Active-window validation and focus metadata

- Active() rechecks the original HWND. Foreground mode requires the exact foreground handle; anchored background mode requires the point still maps to that root while another window is foreground. Both require same PID, visible/enabled and non-minimized state.
- Focus(self) queries the current UIA focused element, but does not ask for its name/role/value. It returns only opaque element ID and bounds when the field belongs to a non-Opensky process and has keyboard focus. It also reads GetWindowRect and DWM extended frame bounds so the parent can distinguish invisible resize borders from visible content.
- Allowed(element) filters out controls owned by Opensky, disabled/hidden/off-screen/password elements and elements outside the root window. Editable controls are excluded. Child dialogs not belonging to the active root are not silently searched.
- Role(ControlType) maps only supported UIA ControlTypes to the cross-platform vocabulary.
- Hit(x,y,expected) requires Win32 WindowFromPoint/GetAncestor to resolve to the active root window, then resolves a UIA element at the point. It can walk at most four presentation ancestors (Text/Image/Group/Edit) so a caption/icon can be associated with its control; it never accepts an unrelated sibling/interactive target.
- State(element,role) uses TogglePattern for checkbox/switch, SelectionItemPattern for radio/tab and ExpandCollapsePattern for menuitem; absent/unknown state is null.
- Read(element) checks Allowed, supported role, positive bounds and exact center hit. List items are exposed only when their selection/invoke pattern exists; a button with TogglePattern is normalized to switch. Only the UIA Name is read, not Value/text patterns.
- Try(read,named) catches volatile UIA failures. An ordinary walk can skip a vanished control; a named walk marks itself truncated because an unreadable element may hide a duplicate.
- Done(named) enforces the shared traversal node count, depth/time limits, and ordinary snapshot result count.
- Walk(named) starts traversal at the root. Visit(parent,depth,named) walks ControlViewWalker children while applying Allowed; ordinary output caps at 96 controls/600 ms, named search at 512 nodes/3 seconds and depth 32.
- Probe(x,y) inspects only the element at one point, walks its ancestry back to the root, and returns one record. If a button lacks InvokePattern, it marks pointerOnly and does not retain an invokable target.
- Press() requires exactly one retained button target and InvokePattern; it refreshes UIA cache, rechecks Allowed, compares every ControlInfo field/state, checks enabled and active root, and invokes once.

### Helper protocol

- Helper.Main() configures UTF-8 streams, reads the first JSON request and dispatches to persistent Follow mode or one-shot Once mode. Errors exit with status 1 without printing exception text that might reveal another app's content.
- Follow(reader,line) keeps a process alive for read-only operations, but constructs a fresh ActiveWindow for each request. It supports warm/ready, focus, named snapshot or one-point probe and correlates each JSON response with its request ID. It does not cache a prior UIA tree or target across requests.
- Once(reader,request) emits ready before doing any UIA work so Node can distinguish process startup from a slow application. It returns the snapshot or point probe and, when press was requested, waits for a second line exactly equal to invoke before calling Press. This creates a separate validation/consent boundary in the parent process.

### Findings

1. The helper does not send accessible field values. It caches control type/process/password/offscreen/enabled/bounds and patterns, reads only the control Name and limited boolean states, and never uses a text Value pattern.
2. Window and control identities are opaque. Runtime IDs are hashed with process/window context; an identical caption or control on another window is not treated as the same target.
3. Background target support is point-bound. A background click can be observed only at an anchor point; the root must remain under that point and still be visible. The helper does not make background windows generally actionable.
4. Foreground focus is exact. Before invocation, the helper rechecks foreground/root, same PID, visible/enabled/not minimized and same control details. Changes after a screenshot fail closed.
5. No accessibility InvokePattern means pointerOnly, not immediate pointer input. The parent must perform its own revalidation and approved pointer action.
6. Traversal limits exist at multiple layers. Ordinary controls <=96 and <=600 ms; named search <=512 visited nodes, depth 32 and <=3 seconds; individual native point/ancestry probes have their own depth caps.
7. UIA provider errors are treated differently for ordinary versus named search. Ordinary snapshots may skip a stale control; named search marks truncated to avoid false uniqueness.
8. The ready handshake separates startup from UIA delay. This supports the parent adapter's late/unsent semantics and prevents a timeout from being interpreted as permission for a second click.
9. The Once protocol has a deliberate one-shot boundary. The native button is not invoked merely because the helper was asked to check a press. A separate invoke line arrives from the parent only after target/takeover validation.
10. The helper is built AnyCPU, but the script uses Framework64's compiler. The executable is marked /platform:anycpu; Windows packaging and runtime architecture remain build/release concerns.
11. Potential security boundary: the C# protocol itself accepts process IDs/flags/opaque IDs from its stdin; its caller is the local Node adapter. It should not be exposed as a network service or directly to renderer/model input.
12. It doesn't sign the executable in this file. The release comment says shipped binaries are signed, but this source build script compiles and stamps output without an Authenticode verification step. Release signing/integrity must be handled elsewhere.
13. Potential error visibility tradeoff: helper exceptions are intentionally suppressed to avoid leaking other apps' details. This reduces diagnostics; only exit state/unknown is returned to the parent.

### Related test source inspected

test/windows-controls.test.js exercises the Node protocol with a fake child and, on Windows only, uses the actual built helper. It verifies process launch arguments, minimal environment, helper startup/ready/stuck states, matching full identity, stale/changed target rejection, one-shot native press, pointerOnly result, no replay, named traversal limits, focus helper warmup/cancellation/idle termination, request-ID correlation, and DWM frame correction.

The C# helper is compiled by the Windows-only test setup; the test file was read but no helper was compiled or run here.

## 25. scripts/windows-helper.js

### Responsibility

Builds the developer Windows helper binary if the operating system is Windows and the cached executable does not match the current source/build stamp.

### Function walkthrough

- Imports spawnSync, createHash, fs and path helpers.
- Resolves the C# source at app/controls/windows-helper.cs.
- build() returns immediately on non-Windows.
- On Windows it resolves the expected executable through windows.helperPath() and a sibling .build stamp.
- Computes SHA-256 over the C# source bytes followed by this build script's own source bytes.
- If the executable and stamp exist and the stamp equals that digest, returns the existing path without recompiling.
- Otherwise it resolves Framework64 .NET v4.0.30319, creates the output directory and synchronously runs csc.exe with /target:exe, /platform:anycpu, optimized build, warnings-as-errors and UTF-8 compiler output.
- References WPF/WindowsBase, UIAutomationTypes, UIAutomationClient and System.Web.Extensions assemblies, then compiles the C# source.
- Throws on compiler launch/error or non-zero exit status. On success it writes the digest stamp and returns the output path.
- Direct execution prints the resulting helper path or a Windows-only message.

### Findings

1. No compiler runs on macOS/Linux. The module returns before resolving Windows-specific dependencies.
2. The cache stamp covers both C# source and build script. Changes to either force a new build.
3. The stamp is not a signature or binary hash. If an executable is replaced while the matching stamp remains, this code will accept the existing file. It does not validate Authenticode or hash the resulting binary.
4. The compiler is invoked synchronously with a fixed path and argument array. It does not use a shell or concatenate a command string.
5. Compilation errors include compiler stdout/error text. The helper runtime itself suppresses exception content; this build script may show compiler diagnostics.
6. The build uses Framework64's compiler with AnyCPU output. Packaging/release must ensure the correct compiler/Framework components are present and the resulting helper works on each supported Windows architecture.
7. No timeout is set on spawnSync. A hung compiler could block the calling build/start process. This is a build-time observation, not a behavior tested here.
8. No build was run in this audit. A source/build review does not establish that the C# project compiles or that the Windows helper is signed/installed correctly.

### Related test source inspected

The Windows control test imports scripts/windows-helper.js in its setup to obtain the helper path for Windows-only integration tests. I did not find a dedicated test that verifies the stamp contents, tamper detection or compiler argument list. No test/build command was executed.

## Batch conclusion

- Three original sources were imported first and their raw uploaded ZIP blob IDs matched the upstream Git blob IDs at import time.
- All three now contain actual code-specific documentation comments.
- mac.js and scripts/windows-helper.js passed JavaScript syntax parsing. The C# file was not compiled.
- No native helper, build compiler, app, accessibility service, UIA action or test was run.
- Opensky progress is now 25 individually reviewed source files out of 671 archive entries. Continue with remaining platform adapters, input drivers, Electron main/renderer, providers, tests, docs, scripts, design and assets; do not mark the ZIP complete yet.
