# File-level code audit — Opensky (batch 20)

**Files covered:** `app/pipewire.py`, `app/share.js`, `app/screen-sample.js`, `app/windows-capture.js`, `app/zoom.js`.

The first four files were imported from the uploaded `opensky-main.zip` after their raw member Git blob SHA-1 values matched the upstream file blobs. `app/zoom.js` differs from the current upstream branch and its ZIP version was transferred from an archive-derived base64 payload; an initial transfer lost one ternary operator, which was corrected before syntax validation. Its final byte-for-byte identity against the ZIP still needs independent reconciliation, so the hash check for that file is explicitly **pending**. Do not treat it as a cryptographically verified exact import yet.

The Python PipeWire source from the uploaded ZIP passed `ast.parse()`. All four annotated JavaScript files passed syntax parsing. No live screen capture, PipeWire stream, Windows registry read, Electron ScreenCapture API, clipboard write, app or test suite was run.

## 48. `app/pipewire.py`

### Responsibility

A small ctypes binding and stream consumer for the GNOME ScreenCast portal's PipeWire remote. It negotiates a raw video format, asks for cursor metadata, drains PipeWire buffers and copies the newest valid image into Python-owned BGRA bytes before returning all native buffers.

### SPA value encoders and C layouts

- `number(n,kind)` encodes an integer SPA value with the required type and alignment.
- `pair(kind,a,b)` encodes a two-component value, such as video size or frame rate.
- `table(kind,purpose,fields)` encodes a SPA object with the specified property/value fields.
- `Cursor`, `Meta`, `Chunk`, `Data`, `Contents`, `Buffer` and `Events` reproduce the relevant C struct layouts for cursor metadata, buffer metadata, data plane, buffer and stream callbacks.
- `library()` loads libpipewire-0.3 and declares only the C functions used to create/destroy a loop/context/stream, connect the portal-provided FD, negotiate parameters, dequeue/queue buffers, refresh and set active state.
- `pointers(values)` builds a temporary C pointer array and retains the Python backing objects so ctypes references remain alive through the native call.

### Format/metadata negotiation

- `formats()` advertises accepted raw video formats (BGRX/BGRA), a bounded size range and a maximum 30-fps frame rate.
- `needs()` requests readable memory and cursor metadata, including a bounded cursor bitmap allocation.
- `shows(contents)` checks whether the dequeued buffer contains a valid pixel payload.
- `pointed(contents)` extracts the latest valid cursor hotspot/location, returning none for absent or unusable metadata.
- `Picture` owns the negotiated width/height/stride and a copied pixel byte buffer.

### Stream lifecycle

- `Stream.__init__(fd,node,receive,ended,pipewire)` creates a PipeWire main loop/context/core/stream from the portal FD, registers event callbacks and negotiates the video format/metadata.
- `changed()` handles stream state changes and notifies the owner on an error/disconnect.
- `agreed()` validates the negotiated format/address and stores video dimensions before enabling the requested metadata/buffer parameters.
- `process()` dequeues all available buffers, keeps only the newest valid pixel picture while retaining the latest cursor point, queues every native buffer back to PipeWire and calls the receive callback once after draining.
- `copy(data)` validates chunk offset/size/stride against the negotiated dimensions and copies the relevant BGRA bytes into Python memory. Native PipeWire memory is not retained after the buffer is requeued.
- `refresh()` toggles the stream inactive/active to request a fresh complete desktop sample when only pointer metadata or unchanged frames have arrived.
- `close()` deactivates the stream, removes listeners and destroys native objects in an order that prevents new callbacks during teardown.

### Review observations

1. **Native buffer ownership is short-lived.** Pixel bytes are copied before the buffer is returned to PipeWire, so the caller does not retain a pointer into memory that PipeWire can reuse.
2. **The consumer drains all ready buffers but returns only the newest image.** This reduces latency when the application falls behind the stream, while pointer metadata can still update on frames without pixels.
3. **Stride/payload validation matters.** A raw row may contain padding; the helper must not assume width×4 equals stride for every negotiated buffer.
4. **Cursor metadata is independent of image pixels.** This supports pointer/takeover checks even when the desktop is static and no new screen image has been emitted.
5. **Format negotiation is bounded.** The helper limits frame size/rate and requests only a specific raw format set rather than accepting arbitrary PipeWire output.
6. **PipeWire FFI correctness is runtime-dependent.** Python ctypes struct offsets, libpipewire ABI and callback lifetimes need testing on the supported GNOME/PipeWire versions. AST parsing proves Python syntax, not ABI correctness.
7. **The helper only provides raw frames and pointer metadata.** Bar exclusion, human-activity attribution and action policy are applied by the owning GNOME portal class, not this low-level stream consumer.

### Related test source inspected

The GNOME test suite exercises the surrounding PipeWire adapter indirectly through mocked portal frames, including split frame delivery, invalid frame headers, pointer-only metadata and stream shutdown/late callbacks. No dedicated real PipeWire integration test was run in this audit.

---

## 49. `app/share.js`

### Responsibility

Tracks the selected display and maps Electron desktop-capturer sources to that display. It supports manual selection, automatic following of the active window and platform-specific source-ID matching.

### Functions

- `WorkScreen.constructor(screen,{x11})` stores the Electron screen adapter, whether X11 IDs need reconstruction and the manual/automatic/disconnected selection state.
- `all()` returns the latest Electron display inventory.
- `options()` builds the settings selector from currently available displays; IDs are presented only for the current enumeration.
- `unique(id,displays)` requires exactly one display match. X11 EDID IDs can exceed safe-integer precision, so X11 allows integer comparison while other platforms require safe-integer accuracy.
- `choose(id)` validates and stores a manual selection for the current process and clears its disconnected state.
- `follow(id)` changes the current display only in automatic mode, when the observed ID is unique and differs from the active display.
- `removed(id)` records a manual display as disconnected or clears the automatic follow state. It does not silently attach to a replacement display that reused the same OS ID.
- `display()` returns the active manually selected/followed/primary display and fails closed when a manual selection disappeared.
- `source(sources,number)` maps Electron desktopCapturer source metadata to the selected display. X11 uses EDID reconstruction/unique pairing; Windows can use the monitor enumeration number only when the source list is complete and unambiguous; other platforms prefer explicit display IDs.
- `x11Source(source,id)` reconstructs the full X11 display identifier from the truncated source ID, accepting only the expected screen-source shape.
- `pairX11(displays,sources,id)` resolves ambiguous low-bit IDs through iterative unique pairing and returns null when no unique pair remains.
- `primarySource(sources,id,number)` resolves the non-X11/Windows source fallback from a complete, unambiguous screen-source list.
- `createShare(find)` builds a single-answer asynchronous capture callback with a generation/session token. Stop and display changes invalidate stale results; a new request does not accidentally cancel an already pending native permission/capture query.

### Findings

1. **Display selection is session-scoped.** A manual choice is not stored as a permanent OS display preference because device IDs may be reused after hotplug/reboot.
2. **Manual disconnect is fail-closed.** A display disappearing does not automatically authorize sharing a different monitor that inherited the same identifier.
3. **Source mapping is platform-specific.** X11 uses EDID data; Windows may map through its display enumeration index; other platforms prefer explicit Electron display IDs.
4. **Ambiguity returns null.** The mapper does not simply choose the first screen source when multiple source/display candidates match.
5. **Automatic selection follows the active window.** This keeps capture aligned with the screen where the user is working without requiring a persistent manual choice.
6. **Capture lookup has a generation boundary.** Late source enumeration after Stop/display replacement cannot be accepted as the next user's selection.
7. **This module chooses the capture source, not the capture permission.** GNOME portal permission and macOS/Windows native capture readiness remain separate OS checks.

### Related test source inspected

`test/share.test.js` exercises multi-monitor source matching, X11 EDID reconstruction and ambiguous pair resolution, Windows display-number mapping, source list completeness, primary display fallback, manual choice/disconnect behavior, automatic following, ID reuse and stale asynchronous source lookup after Stop/display change. The source was inspected; tests were not run.

---

## 50. `app/screen-sample.js`

### Responsibility

Converts native screen pixels into bounded crops and JPEG data URLs for model context. It is shared by Electron video-frame capture and the Linux compositor path.

### Functions

- `detailRect(width,height,{x,y,w,h})` converts the normalized 0–1000 rectangle into integer pixel coordinates. Left/top use inward rounding; right/bottom use inward rounding as well. Invalid, empty or out-of-frame requests throw. It also returns the actual normalized region represented by the integer crop.
- `drawScreen(canvas,source,rect,detail)` draws the requested source pixels into a canvas and JPEG-encodes the result. Output longest side is bounded at 1440 pixels; overview quality is lower than detail quality.
- `detailSample(canvas,video,box)` freezes one VideoFrame and builds both a full overview and a close-up crop from the same moment. It always closes the VideoFrame in finally, including capture/encoding errors.

### Findings

1. **Crop bounds are inward-rounded.** The result should not include pixels just outside the requested target because a fractional edge was rounded outward.
2. **Overview and detail use different quality budgets.** Full context is smaller/lower quality; the close-up retains more detail for the model.
3. **Both images come from the same video frame.** The close-up and overview cannot refer to different points in time simply because the second draw happened later.
4. **VideoFrame release is unconditional.** The helper closes the frame even if canvas conversion/encoding fails.
5. **This module does not authorize zoom actions.** The Guard/View layer decides whether a close-up is permitted and binds it to the current observation.

### Related test source inspected

`test/detail.test.js` covers crop bounds, pixel-space rounding, overview/detail quality, source frame consistency and cleanup of the source VideoFrame. No test was executed.

---

## 51. `app/windows-capture.js`

### Responsibility

Reads Windows Graphics Capture registry policy/consent state. It does not capture a frame; it determines whether policy settings say the app is allowed to use programmatic screen capture.

### Functions

- `stored(root,key,name)` calls RegGetValueW with a bounded registry value buffer and returns only supported REG_DWORD or REG_SZ data. Missing values are undefined; permission/format errors are sanitized.
- `capturesOff(read)` checks machine-level policy and per-user/per-machine consent records for packaged and unpackaged applications under HKLM/HKCU. It reports capture disabled when a policy explicitly denies it; read errors are treated as off/unknown.

### Findings

1. **The module is a policy reader, not a capture implementation.** Actual screenshots come from the app's native capture path.
2. **Both packaged and unpackaged consent records are considered.** This matters when the same application can run from an installer and development folder.
3. **Machine policy takes precedence.** A denial from an administrator-controlled key cannot be overridden by a user consent value.
4. **Registry errors fail closed.** Missing/access-denied/corrupt values are not interpreted as a positive capture grant.
5. **No registry setting is written or changed.** The helper only reads status.
6. No Windows registry was queried during this audit.

### Related test source inspected

Windows capture-policy behavior is referenced by platform/capture setup paths; a dedicated policy test was not identified in the inspected test set. No test was run.

---

## 52. `app/zoom.js`

### Responsibility

Defines the provider-specific zoom tool schema and manages a one-use close-up screenshot view. A zoom request is read-only: it requests a closer image for inspection; it is not a desktop input action.

### Functions and state

- `zoomInstructions` tells compatible providers to request one close-up step, using normalized x/y/w/h within the 0–1000 grid and bounded crop dimensions. It states that a zoom itself does not click/type.
- `detailPrompt`, `fullPrompt` and `outdatedPrompt` describe the next model step when a close-up, full screen or outdated view is returned.
- `desktopTool(client)` adds the zoom action schema only when the client provides a zoom callback.
- `validRegion(region)` requires integer x/y/w/h, width/height between 10 and 500 and a rectangle fully inside the screen.
- `inline(image)` checks for a small accepted JPEG/PNG base64 data URL before decoding.
- `matchesCrop(box,region,bounds)` verifies that the crop returned by the capture backend corresponds to the requested normalized region. It compares horizontal/vertical edges independently and allows only inward integer-pixel rounding tolerance.
- `inside(value,start,size,length)` verifies that a translated point remains inside the crop's exclusive right/bottom edges. When display length is known, it checks the rounded logical pixel too.
- `translate(step,crop,bounds)` converts one close-up action back into full-screen normalized coordinates. It accepts only move/click/double-click/right-click/label and visual marks; waits pass through. Marks are clipped at the screen edge.
- `View.constructor(client)` stores provider/Guard callbacks and resets the close-up count.
- `View.read(current,box)` consumes the prior one-use binding, requests either a full frame or close-up, rejects stale/invalid/non-distinct images, verifies returned crop geometry, associates the new frame with observation metadata and creates the next bound action dispatcher. An outdated target can return a fresh full frame with an explicit prompt rather than a stale close-up.
- `View.resolve(batch)` accepts a zoom as exactly one standalone effect:none step, only on a full-screen observation, with a valid region and fewer than three previous close-ups. A close-up-derived action batch must contain one step; it is translated to full-screen coordinates and passed through normal validation. Other batches go through the standard model validator.
- `forComparison(steps)` delegates to the Guard dispatcher's reference-comparison helper when available.
- `unsent` exposes whether the last bound dispatch sent no native action.
- `act(steps)` consumes the current one-use dispatcher and clears the image/binding before invoking it, preventing replay after a late response or failure.

### Findings

1. **Zoom is not an input action.** The model receives a closer image but must still propose a separate normal desktop action.
2. **The region is bounded.** Integer normalized coordinates and fixed maximum dimensions prevent arbitrary full-screen or oversized capture requests from being smuggled into a zoom action.
3. **Crop geometry is checked on return.** The capture backend must confirm that its actual crop matches the requested rectangle; stale/different image data is rejected.
4. **Close-up coordinates are translated back to the full screen.** The single resulting action goes through ordinary validation/Guard dispatch; the crop does not introduce a new unguarded coordinate system.
5. **One-use bindings prevent replay.** Reading a new image consumes the previous dispatch closure; acting consumes the new closure and clears its source frame.
6. **Close-ups are capped at three per view/request.** The model cannot keep repeatedly requesting closer images without returning to full-screen context.
7. **Provider capability is checked before exposing the tool.** Clients without request/response zoom callbacks receive no zoom schema/instruction.
8. **Transfer provenance caveat:** the uploaded ZIP's raw member Git SHA-1 is `4d4b09e400d4d681f4e6a3af4854e0cda372a624`. The first manual base64 transfer into GitHub had one syntax error; that missing conditional operator was corrected and the file now passes syntax parsing. However, the final committed blob hash has not yet been verified against the raw ZIP bytes, so exact byte identity remains pending.

### Related test source inspected

`test/detail.test.js` covers normalized crop bounds, invalid/out-of-frame regions, inward pixel rounding, overview/detail images, display scaling and zoom/action binding sharing one screenshot. The zoom schema and View logic were inspected directly; the test suite was not run.

## Batch conclusion

- PipeWire, share selection, screen sample and Windows capture-policy sources were imported from uploaded ZIP versions with matching raw source blob IDs.
- The zoom module was imported from an archive-derived payload, corrected after a transfer syntax error and annotated; syntax passes but exact byte-level ZIP identity remains unverified and is explicitly flagged.
- Python `pipewire.py` passed AST parsing from the uploaded ZIP; four annotated JavaScript files passed syntax parsing.
- The corresponding source tests were inspected, not executed.
- No screen capture, permission prompt, Windows registry read, PipeWire frame, clipboard operation, provider request or desktop input was performed.
- Opensky progress is **52 of 671 archive entries** across 20 batches. The remaining 619 Opensky entries and all nine other project archives remain pending.
