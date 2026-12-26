# File-level code audit — Opensky (batch 3)

This report covers app/pointer.js. The original source file was committed before adding the explanatory comments, then the annotated file was committed. The related test file was read from the supplied Opensky ZIP to ground the findings.

**Batch scope:** 1 additional implementation file. Combined Opensky progress: 7 individually documented code files out of 671 archive entries. This is not a complete project audit.

## 7. app/pointer.js

**Role:** Owns the temporary physical-pointer borrowing mechanism and screenshot overlay hiding behavior used by the desktop action path. It also exports the normalized-grid-to-display coordinate helper and the Windows scroll-rest timing constant.

**Implementation, class and function by function:**

- wheelRest: fixed 100-ms pause used by the Windows runner before wheel input. The file comment explains that some Windows applications can count a scroll twice when the pointer arrives too shortly before the wheel event.
- Pointer.constructor({driver,cursor,toScreen,delay}): stores the OS input driver, a cursor-reading callback, a coordinate conversion callback (identity by default), and an injectable promise-based delay.
- Pointer.free(check): waits for any active mouse button/drag to be released. It calls the injected check on every iteration, reads the optional driver.pressing() state, waits 50 ms between samples, and gives up after 100 iterations (about five seconds) with a takeover error.
- Pointer.borrow(target,check,act,rest): borrows the physical mouse for one input. It first waits for an existing drag to finish, records the home cursor position, converts the intended target with toScreen(), and moves the OS pointer. It then optionally pins the pointer, waits for the target to register, checks cancellation/takeover and pressing state, corrects the pointer if the cursor sample does not match the target, executes act(place) once, and waits 30 ms. In finally it unpins and estimates how far the user's hand moved while the pointer was borrowed; implausibly large offsets or a stale cursor reading equal to the original home position are ignored, otherwise the inferred hand offset is added to the original home location and restored through toScreen().
- Unseen.constructor({win,needed,showing,delay}): stores the application window, whether screenshot hiding is required, whether the overlay is currently shown, the delay function and a concurrent-read counter.
- Unseen.read(picture): directly invokes picture() if hiding is unnecessary, the overlay is not shown or the window is destroyed. Otherwise the first concurrent caller sets window opacity to zero; calls wait 120 ms for a fresh frame and run picture(); the last caller restores opacity to one in finally. The counter ensures overlapping screenshot calls do not unhide the overlay while another capture is still running.
- gridPoint(bounds,{x,y}): maps normalized 0–1000 coordinates to the driver's pixel coordinate space, preserving a non-zero display origin and clamping the far edge to extent-1.

**Key behavior and safety interpretation:**

1. The borrow path calls check() before acting and again after the pointer has been moved to the target. It checks active button state before the first loan and before the action, preventing the agent from clicking in the middle of a user drag.
2. The input callback act(place) is invoked once. The finally block is designed to release the optional Windows pin and restore the user's inferred pointer location even when the callback throws.
3. The cursor restoration is a heuristic, not an exact history of hand motion: it infers an offset from the cursor's current sample relative to the action target and rejects offsets above 200 pixels. A stale sample equal to the original home position is also treated as unreliable.
4. Unseen hides the overlay only when necessary and waits 120 ms before capture, which allows a new frame to arrive. The reference counter coordinates concurrent capture calls.
5. gridPoint and borrow rely on coordinate adapters agreeing about coordinate spaces. The driver, cursor callback and toScreen function must be configured consistently for a multi-monitor layout.

**Review findings / edge cases to investigate:**

- Pointer.borrow performs the initial awaited driver.move(place) before entering its try/finally block. If that initial move rejects after partially affecting the OS pointer, the restoration/unpin cleanup block does not run. Later failures (pin, delay, check, act or post-action delay) do enter finally. This is an error-path cleanup gap visible in the source; it was documented but not changed.
- Unseen.read increments reading and calls win.setOpacity(0) before entering its try/finally. If setOpacity(0) itself throws, the counter is not decremented by the existing finally. The normal capture callback failure path is protected because picture() runs inside try/finally. This opacity-set failure case is not covered by the behavior visible in the source reviewed.
- The finally block calls driver.unpin() and driver.move() without defensive catch wrappers. A failure in either cleanup action can replace an earlier act() error or make the promise reject during pointer restoration. This may be an intentional fail-visible policy, but callers should understand it.
- wheelRest is a constant shared by consumers; this module does not itself verify that a platform is Windows before exporting it.

**Related test source inspected:** test/pointer.test.js builds a fake pointer/driver and checks: cursor borrowed and restored; custom wait duration; preserving a hand's movement; cancellation before action; target/Stop interruption during corrective movement; drag-start takeover while borrowed; a failed action is not retried and still restores; Windows pin/unpin lifecycle; stale/late cursor readings; and Unseen behavior when hiding is or is not required, concurrent capture calls and screenshot failure. Tests were read, not executed.

**Change made:** Added documentation for Pointer construction, drag-release polling, the borrow/restore lifecycle, Unseen's concurrent screenshot behavior and gridPoint coordinate conversion. No executable statements changed.

## Status

The original pointer.js was committed first, followed by its annotated replacement. The review remains static: no OS pointer, screenshot, app process or automated test was run. The next dependency-heavy module to inspect is app/headless/capture.js, followed by the shared command validator and input-guard logic.
