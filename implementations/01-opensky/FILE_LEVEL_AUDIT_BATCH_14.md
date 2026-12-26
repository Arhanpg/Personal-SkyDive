# File-level code audit — Opensky (batch 14)

**Files covered:** `app/controls/detail.js`, `app/controls/outcome.js`, `app/controls/numbers.js`, `app/controls/forward-mac.js`, `app/controls/window-mac.js`.

All five original source files were imported into `implementations/01-opensky/source/app/controls/` before the documentation-comment pass. This report is based on the actual file contents and the related tests/callers in the supplied Opensky snapshot. The JavaScript source was syntax-parsed after annotation. No tests, app, screen capture, accessibility operation, mouse action or Mac window activation was run.

## 26. `app/controls/detail.js`

### Responsibility

Binds one zoom/detail request to the exact screenshot observation and display configuration that authorized it. It provides compositor-side crop generation and a guarded wrapper that exposes a single action-dispatch path plus a one-use zoom operation.

### Implementation walkthrough

- `jpeg(img,quality,edge)` reads the native image dimensions, downscales only if its longest side is greater than `edge`, preserves aspect ratio, encodes with `toJPEG(quality)` and returns a JPEG data URL.
- `compositorDetail(img,box)` first encodes a resized full-context frame (JPEG quality 78, longest edge 1440). It calls `detailRect()` to validate/map the requested normalized region against the original compositor image, crops the original pixels (not the already-downscaled overview), encodes the crop at JPEG quality 92 and returns `{image,frame,region}`. The region metadata is expressed in normalized 0–1000 coordinates corresponding to the actual integer-pixel crop.
- `displayKey({id,scaleFactor,rotation,bounds})` serializes the properties used to bind a screenshot to one display: display identity, scale factor, rotation and exact bounds.
- `bindScreen(frame,options)` captures the display identity and Guard observation context and creates a callable wrapper around `guard.bind(frame,dispatch)`.
  - The callable delegates action batches only after checking that the original display configuration remains the same.
  - Its `zoom(box)` path validates the requested region, checks the same display, original frame identity, Guard observation/revision, approval/review state and that no review is in progress before asking the injected media provider for a zoom capture.
  - It then verifies that the original region still visually matches in the detailed capture. A stale/different target causes the zoom image to be discarded.
  - A valid detail frame is associated with Guard's newest observation/focus cache so subsequent model actions use the more detailed view.
  - The dispatch closure and zoom helper share the same observation authorization; once one path consumes or invalidates it, the other cannot be reused as a separate authorization.

### Findings

1. **A zoom is not a free-standing screenshot request.** It is bound to a prior screenshot/Guard observation and display identity. This prevents a delayed model tool call from zooming a different screen after a monitor change or replacement observation.
2. **The crop is taken from original compositor pixels.** The full context image is reduced to 1440 maximum edge, but the detail crop is drawn from the original image and encoded at quality 92. This preserves detail better than cropping the resized overview.
3. **The display key contains more than a display ID.** Scale factor, rotation and exact bounds all participate; moving/resizing/rotating/scaling a display invalidates the binding even if its numeric display ID remains stable.
4. **Review activity blocks a zoom request.** The wrapper checks whether a review is active and whether the review count has changed, and it verifies that the same target region is still visible before committing the detail frame.
5. **A bad detailed image is not attached to Guard.** If the crop is invalid, capture returns unusable data, the frame is outdated or the visual patch changed, the method rejects and keeps the old observation.
6. **The code does not dispatch the pending desktop click from the zoom handler.** The model gets the detail image, inspects it and later issues a separately bound action.
7. **The output region is based on integer crop geometry.** The returned normalized region may differ slightly from the originally requested normalized rectangle because the compositor crop must land on integer pixels. Callers/tests must use that returned region to interpret the actual crop.

### Related test source inspected

`test/detail.test.js` covers original-pixel crop-before-resize behavior on a 4K compositor image, quality 78 overview versus quality 92 detail crop, invalid-region rejection, one-use sharing between zoom and action binding, and invalidation on display ID/rotation/scale/bounds changes, review start/count changes, replacement Guard observation/reset, and target mismatch during capture. It also tests that the gateway and Guard agree on a pixel on a scaled secondary display. The test source was inspected, not executed.

---

## 27. `app/controls/outcome.js`

### Responsibility

Determines whether a scroll caused actual vertical content movement in the region around the wheel pointer. It avoids treating clocks, caret blinking, hover changes or unrelated desktop redraws as evidence that a scroll succeeded.

The algorithm compares raw RGBA screenshots locally and returns a boolean. It does not upload images or call a model.

### Constants and geometry

- `common = 40`: a row fragment with more than 40 possible matching offsets is too ambiguous to contribute.
- `enough = 100`: target amount of weighted changed fragments for a confident decision.
- `still = 2`: weighted stationary evidence used to detect a pane boundary.
- `cursor`: margins around the action point and optional user's physical cursor where the mouse arrow/text cursor overlay can contaminate the pixels.
- `scrollMoved(a,b,{x,y,dy,mouse})` rejects missing frames, normalized coordinates outside 0–1000, zero scroll delta, mismatched image dimensions, dimensions smaller than 32, or byte arrays that are not exactly width×height×4.

### Row-signature and translation matching

- The nested `pixel(point)` converts normalized 0–1000 coordinates to image pixel coordinates.
- The algorithm chooses a narrow strip width `max(8,floor(width/34))`, a point gap `max(1,floor(width/16))` and a sample count based on the strip width.
- `column(frame,left)` samples one vertical strip into grayscale row signatures. It alternates RGB channels across sample positions to distinguish color changes and applies a 1:2:1 three-row blur to tolerate small resize/interpolation shifts.
- `difference(from,row,to,other,limit)` accumulates absolute row-signature error and exits once it exceeds the allowed matching error.
- `flat(from,row)` detects near-uniform horizontal fragments by comparing sampled values three points apart. Flat separators/textures are weak evidence because they match too many positions.
- `places(from,to,row,change)` searches vertical offsets within the current pane bounds. High-change rows use a proportional error threshold; low-change rows use a tighter minimum. It ignores very small offsets, gathers matching shift candidates and returns null if more than 40 offsets fit.
- `worth(from,row,fits)` gives flat rows only 0.1 weight and divides a row's vote among its candidate offsets so repeated patterns do not dominate.
- The algorithm keeps arrays for weighted offset votes, distinct column bitmasks, vertical-band bitmasks and before/after row weights.

### Pane discovery and evidence

- `look(left,bit)` compares one strip before/after around the pointer and optional physical mouse location. It ignores rows within the overlay-contamination margins.
- It walks both upward and downward from the pointer, classifies rows as changed or stationary, and uses stationary evidence to infer top/bottom pane boundaries. It collects changed row candidates and computes translation votes in both directions (new row mapping to old row and old row mapping to new row).
- When a strip detects a smaller scrollable pane than the full screen, its stationary edges narrow the searchable region. Adjacent columns can be scanned on both sides; the search stops when the region is out of bounds, the strip indicates stationary content, or enough evidence has accumulated.
- If the pointer-centered strip is clearly stationary, `scrollMoved()` returns false early rather than attributing a neighboring pane's movement to the action.
- Search bounds near the pointer are widened to pane top/bottom when the strongest changed rows suggest that content has passed an edge.
- `several(bits,least)` counts distinct set bits. The final confidence score requires more than one independent column and at least three distinct vertical bands.
- `best(direction)` chooses the strongest candidate offset in one direction, adds the immediately adjacent offset to tolerate half-pixel movement and normalizes its vote by the amount of still-comparable content.
- Finally it compares the best result in the requested `sign(dy)` direction with the best opposite-direction result. A scroll is accepted only when forward score is at least 5, its share of available evidence is at least 0.4, and its weighted score is over three times the opposite-direction score.

### Image adapter

- `scrollCheck(nativeImage)` decodes each data URL using Electron's NativeImage helper, returns image size and bitmap bytes, and exposes a callback that passes the decoded frames and action metadata into `scrollMoved()`.
- Empty/unreadable NativeImage results become null and therefore fail closed.

### Findings

1. **The detector looks for translation, not general image change.** A changed clock, blinking caret, hover state or unrelated window does not automatically count as a successful scroll; it needs matching row fragments displaced vertically in the requested direction.
2. **It uses multiple independent evidence dimensions.** The same offset needs support across multiple sampled columns and at least three vertical bands, reducing false matches from repeated horizontal lines or one static graphic.
3. **It searches for a scrollable pane rather than assuming the whole display scrolls.** Stationary rows above/below the wheel help find a smaller list/document area and constrain the comparison region.
4. **The pointer can be an overlay artifact.** The detector excludes sample rows around the action pointer and optional user pointer. This protects evidence from the mouse arrow and I-beam cursor that remain stationary while the underlying content moves.
5. **Long scrolls have fewer comparable pixels.** The final share is normalized by the actual before/after evidence still inside the pane, rather than relying only on raw match count.
6. **Direction is explicit.** Movement in the opposite direction is computed independently and can veto a positive result.
7. **This is heuristic image matching, not semantic scroll verification.** Very sparse pages, repeated patterns, animated content, content that changes while scrolling, or a pane that moves only a few pixels may return false. False means “not enough evidence,” not necessarily “the OS wheel event failed.”
8. **Input image validity is strict.** Both images must be equally sized RGBA buffers. Resized/cropped frames with different dimensions cannot be compared.
9. **The byte-level algorithm is computationally local.** It samples narrow columns and row signatures rather than comparing all pixels in the full frame. The largest search distance is bounded at 88% of image height.

### Related test source inspected

`test/action-outcomes.test.js` exercises local scroll movement, stationary/unchanged frames, directional mismatches, a small scrollable pane, multiple columns/vertical bands, cursor overlay exclusion and malformed/different frame dimensions. Other action/Guard tests use the `scrollCheck()` adapter to ensure a scroll that lacks sufficient visual evidence is not blindly treated as confirmed. The test source was inspected, not executed.

---

## 28. `app/controls/numbers.js`

### Responsibility

Parses local “show numbers / click number N / hide numbers” commands and manages the temporary numbered-control overlay. It uses the local accessibility control map and retains the exact target objects for a short lifetime so selecting a displayed badge can be revalidated by Guard.

### Vocabulary and number parsing

- Imports `chineseCommands` and `spoken` from the shared local command module, and `hit()` from the accessibility map.
- `words` contains English number words zero through nineteen plus twenty/thirty/forty and their one-through-nine combinations.
- `numerals` additionally recognizes number-like words such as fifty, sixty, seventy, eighty, ninety and hundred so an out-of-range/incomplete number phrase can be rejected rather than treated as an unrelated label.
- `added` tracks conjunction/extra-action words such as and/or/then/plus/again/also/before/after/button(s); those can make a phrase an extended or compound selection rather than a single exact number.
- `chinese` contains single Chinese digits and the supported forms for ten/twenty/thirty/forty plus units.
- `limit=48`; `lifetime=20000` ms.
- `selection(value,names)` accepts a 1–2 digit decimal or exact match in the selected number-word array, and returns only an integer 1–48. Invalid values return 0; zero is deliberately the local “recognized but invalid” sentinel.
- `names(value)` finds the first token that is neither a known number nor digits. It classifies a named target only when that token resembles an alphabetic word or a digit+suffix and is not one of the extra-action words.
- `numberCommand(input,active,language)`:
  - In auto/Chinese language modes, handles exact show/hide-number phrases and exact click-number prefixes; active-overlay Chinese click phrases not matching the number form return 0 to block model guessing.
  - In English it uses `spoken()` normalization, parses show/hide numbers and the exact click / click number prefix.
  - Hyphens in the numeric phrase are converted to spaces before parsing.
  - Valid 1–48 returns an integer.
  - If overlay is inactive and phrase is a likely named target (for example “click three dots” or “click one of the results”), the parser returns undefined so ordinary command/model handling can continue.
  - If overlay is active, or the phrase starts with an explicit number/out-of-range form/number word, malformed or extended choices return 0. A bare “click” while active also returns 0.

### Number badge layout

- `layout(items,{width,height},buttonsOnly)` sorts accessibility items by top then left.
- It converts normalized 0–1000 control rectangles into logical pixels and maintains:
  - already placed badge points, to avoid nearby collisions (`crowded()`);
  - all mapped control rectangles, to avoid placing a badge over another control (`free()`).
- When `buttonsOnly` is true, it ignores any role other than button.
- It rechecks that `hit(items,item.x,item.y)` returns the exact current item before assigning a badge; an ambiguous or stale center is skipped.
- For each item it tries badge-sized placements left, right, below and above. The first point wholly on screen and not crowded/overlapping any control is chosen.
- If none fit, it falls back to the clamped upper-left corner. It skips the fallback if it would collide with a prior badge.
- It stores a badge point and its corresponding original item, stopping at 48 targets.
- It returns parallel `points` and `targets` arrays; their index relationship is the selection contract.

### `Numbers` lifecycle

- `constructor({guard,size,show,hide,click,expire})` stores the Guard, current display-size callback and UI/action/expiry callbacks; initializes a revision counter.
- `active` is true only while a target list is present.
- `clear(keepAccess)` increments revision even when no badge is visible, invalidating a still-pending map request. If active, it clears the expiry timer, drops target references, hides the overlay and closes Guard's accessibility adapter unless `keepAccess` is set.
- `run("show")`:
  1. clears the previous list and remembers the new revision/AbortSignal;
  2. asks Guard for the current accessibility map;
  3. ignores the result if Stop/clear/replacement changed the signal/revision;
  4. lays out badge positions, restricting to buttons when the current Guard scope requires it;
  5. returns a message when no supported controls exist;
  6. retains the original target objects, sets an expiry timestamp and 20-second timer, displays the badge coordinates and tells the user how to select/hide.
- `run(number)`:
  1. resolves the stored target only if the command is an integer and the 20-second deadline has not expired;
  2. missing/expired selection clears the overlay and returns “No matching number” (or “Numbers hidden” for hide);
  3. before awaiting Guard, it calls `clear(true)` to consume the overlay while preserving the existing accessibility references;
  4. calls `guard.select({...item,number})` so the exact control/window identity is revalidated;
  5. checks AbortSignal and revision again after the async selection;
  6. invokes the injected click callback at the target's normalized center and returns “Done”.

### Findings

1. **The numbered overlay is a convenience layer, not a direct coordinate clicker.** It stores original accessibility targets and uses `guard.select()` before the later action.
2. **The list expires after 20 seconds.** A badge retained visually or by a delayed model response cannot be used after the deadline; clear hides and releases the target list.
3. **Revision protects asynchronous show operations.** If a map is still loading when the user hides/changes the overlay or the request is reset, the late map does not create badges for an obsolete screen.
4. **Invalid number-like phrases are intercepted locally.** When the overlay is active, malformed/compound/out-of-range numeric input returns 0 rather than falling through to a model that might click an arbitrary visible element.
5. **Named target phrases can still use ordinary handling when the overlay is inactive.** For example, “click three dots” should not automatically mean the third badge if no numbered overlay exists.
6. **Badge placement is deterministic and collision-aware.** It checks the exact center hit, tries four positions around the control, keeps badges on screen and avoids overlapping controls/other badges.
7. **Layout and selection share array order.** Each displayed point corresponds to the item at the same index. If caller code reordered points without targets, the click could target the wrong control; the class keeps them together in the layout return value.
8. **The original target references survive overlay hiding.** `clear(true)` is important: the overlay is consumed before Guard.select() so the review UI can be hidden, but the accessibility adapter remains open long enough to verify the exact native element.
9. **Potential timer race is guarded by revision and expiry.** A timer can call clear/expire while an async map is pending; the revision check prevents the map from reviving an expired overlay.
10. **The number command itself is bounded.** Only 1–48 can be selected, matching the maximum layout targets.

### Related test source inspected

`test/numbers.test.js` covers English/Chinese command parsing, valid/invalid number words, malformed/compound/out-of-range phrases, named-target phrases being left to ordinary handling when inactive, active-overlay interception, deterministic badge placement, collision avoidance, button-only mode, 48-item cap, 20-second expiry, stale map completion, Stop/revision invalidation, exact Guard.select target, preserving the accessibility connection only for selection and hiding/clearing behavior. The tests were read but not executed.

---

## 29. `app/controls/forward-mac.js`

### Responsibility

Raises a standard background macOS window before a pointer action when the first mouse click would otherwise only activate/bring the window forward. It deliberately leaves menus, palettes and helper windows out of this pre-activation path.

### Functions

- `accessibility()` lazily binds the AX APIs it needs (system-wide element, element at point, focused/frontmost app, attribute reads, attribute set/action calls, CF retain/release/string helpers). CFString attribute/action keys are cached locally.
- `open(pid,{x,y},front)`:
  - performs a system-wide AX hit-test at the intended screen point;
  - resolves the AXWindow attribute for the hit element and its owner PID;
  - requires the AX subrole to be one of AXStandardWindow or AXDialog;
  - returns a scoped object holding the app/window AX references and a cleanup closure;
  - its `inUse()` compares the current foreground app PID and current AXFocusedWindow against the retained target window (not just the same app);
  - its `raise()` requests AXRaise and AXMain on that exact window, and requests AXFrontmost on the application when needed;
  - `close()` releases every CF object created during lookup.
- `bringForward(pid,{x,y},front)`:
  - opens the candidate and closes it in finally;
  - returns false when no supported window can be resolved or it is already the exact frontmost/focused target;
  - otherwise requests raise and polls at 25-ms intervals up to 20 times for the exact PID/window identity to become frontmost;
  - waits another 60 ms for the app event loop to settle;
  - performs a fresh topmost-at-point check to ensure the same external window is still under the intended point.
- The helper returns whether the window came forward. It does not dispatch the intended click; the caller must continue through Guard and the normal approved action path.

### Findings

1. **Only standard windows/dialogs are programmatically raised.** Menus, popovers and palette/helper subroles are excluded because their activation semantics differ and the first click may be intended for them.
2. **Window identity is stricter than process identity.** If the same application has multiple windows, bringing the app forward is not sufficient; the exact AXFocusedWindow must equal the target.
3. **It rechecks the point after activation.** An app can change layout when brought forward; the helper checks topmost window at the intended point before allowing the next guarded click.
4. **It never performs the click itself.** This avoids treating a window-activation operation as successful completion of the model's desired action and prevents blind replay.
5. **CF object cleanup is explicit.** The candidate AX refs and created strings are released even when polling/raise checks fail.
6. **The helper is bounded.** At most 20×25 ms plus a 60-ms settle delay are spent waiting for restoration; failure remains false so the caller can handle the changed target.
7. **Potential native AX failure behavior:** unsupported/failed lookups return false (or no candidate) rather than raising an arbitrary window. This is a safe no-op, but means a valid window that lacks the needed AX metadata may require normal user-driven activation.

### Related test source inspected

`test/mac-forward.test.js` covers standard window/dialog selection, ignoring menu/palette roles, already-frontmost detection, exact AXFocusedWindow identity rather than PID-only matching, stale window after raise, rechecking the topmost window at the target point, cleanup and bounded polling. Tests were inspected but not run.

---

## 30. `app/controls/window-mac.js`

### Responsibility

Provides public macOS window-server metadata used by background-window and topmost-window checks. It intentionally reads only process owner, window number, layer and frame geometry. It does not retrieve window titles, icons, screenshots or thumbnails.

### Functions

- `createReader()` lazily binds CoreGraphics APIs/constants for `CGWindowListCopyWindowInfo`, CFArray/CFDictionary access, CFNumber/CFString conversion and release.
- Its nested `integer(info,key)` reads a CFNumber as a signed 32-bit integer or null.
- The returned reader enumerates on-screen windows, filters to the requested owner PID(s) and layer zero, extracts window number and bounds, validates the rectangle and releases the copied CFArray in finally. If an expected candidate has malformed geometry, it returns null rather than a partial stack.
- `find(wanted)` is a lazy singleton wrapper around the native reader.
- `windows(pid)` returns public geometry/number records for windows owned by one PID.
- `topApp(own)` returns the owner PID of the topmost on-screen layer-zero window that is not one of Opensky's own processes; failures/empty stacks return null.
- `createHit()` binds AppKit's `windowNumberAtPoint:belowWindowWithWindowNumber:` selector using Objective-C runtime messaging. It converts screen y from CoreGraphics top-left coordinates to AppKit's bottom-up main-display coordinates, asks for window number zero (topmost) and returns a number or null.
- `topAt(point,own)` gets the AppKit hit-test number, obtains the WindowServer list for non-Opensky layer-zero windows and returns only the matching PID/window/frame. It returns null for own windows, Dock/menu/non-layer-zero windows, missing IDs or any mismatch.

### Findings

1. **It uses public window metadata only.** It does not request titles, window names, icons or screenshots, reducing the risk of accidentally reading private document information.
2. **Two APIs are combined for topmost identity.** AppKit determines the topmost window number at a point; CoreGraphics supplies the process owner and bounds. A valid result requires the same window number in both sources.
3. **Opensky-owned windows are excluded.** Its own question/overlay windows cannot be interpreted as the user's target.
4. **Only layer-zero windows are considered.** Menus, Dock and other transient/special surfaces may return null rather than being classified as ordinary app windows.
5. **Coordinate conversion is explicit.** CoreGraphics and AppKit use opposite vertical origins; the hit-test converts y using the main display height before asking AppKit.
6. **Malformed/missing geometry fails closed.** An invalid candidate can make the result unknown instead of returning a partial stack that could misidentify a background target.
7. **The code does not prove that a point belongs to a control.** It identifies a topmost app window/frame at that point; the accessibility layer and Guard must still identify/revalidate the specific control.
8. **Multi-display nuance:** the AppKit y conversion is based on the main display height; verify behavior when a target display has a negative or vertically offset origin. The project tests provide expected main-screen behavior, but this review did not exercise a real multi-monitor Mac.

### Related test source inspected

`test/mac-forward.test.js` exercises the window metadata functions alongside the foreground activation helper, including topmost window ownership, excluding Opensky's own PID, layer-zero filtering, menu/overlay cases and coordinate mapping. Test source was inspected; no macOS API call or test was run.

## Batch conclusion

- The five original source files were committed first; their source paths now live under `implementations/01-opensky/source/app/controls/`.
- Implementation-specific comments were added to each source file.
- JavaScript syntax parsing is checked separately after annotation.
- The five related tests/callers were inspected; no tests were executed.
- Opensky progress is now 30 individually reviewed source files out of 671 archive entries. The remainder of the first ZIP is still pending; do not move to ZIP 2 or mark ZIP 1 complete until its remaining code, tests, scripts, docs, assets and metadata have been processed.
