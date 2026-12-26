# File-level code audit — Opensky (batch 23, bar renderer)

**File covered:** `app/bar.js`  
**Uploaded ZIP Git blob SHA-1:** `9e7f4e77ba27a4a8ba60496a132244f1c83a86c7` (matched before import).

## Responsibility

The bar renderer owns the visible floating UI and local presentation state. It is not the authority for approvals, native input or OS permissions. User gestures are routed through the fixed `window.sky` bridge in the bar preload; the Electron main process validates the request and carries out privileged work.

## Static execution inventory

- Source length after comments: 915 lines.
- Internal imports: No CommonJS imports.
- Distinct `window.sky` bridge methods called: `send`, `invoke`, `on`
- DOM IDs read through getElementById: None found.
- Literal selectors: `#sheet .reply`, `.prog i`
- Event types registered through addEventListener: None found.

### Top-level functions/classes

- 11: $ = (...)
- 16: lastBarButton = (...)
- 51: function wantedWidth() {
- 68: function resize(width, height) {
- 73: function fit() {
- 86: function setRoom() {
- 93: function announce(text) {
- 96: function refresh() {
- 149: function show(next, text = "") {
- 160: function answerUpdate(action = "dismiss") {
- 165: function closeSheet() {
- 171: function openSheet(kind, ...nodes) {
- 183: function inline(text) {
- 204: function reply(text) {
- 228: function showReply(text) {
- 249: function notice({
- 259: button = (...)
- 289: function offer(data = offered) {
- 301: function fail(e) {
- 308: function finish({ kind, text, notice: problem }) {
- 353: function releaseDisplay() {
- 365: function reset() {
- 377: function startVoice(automatic, trialId) {
- 391: function audioFailed() {
- 403: function checkAudio() {
- 465: function beginVoice(automatic = false, trialId) {
- 469: requested = (...)
- 487: function listenOnOpen() {
- 505: function typeInstead(e) {
- 572: function capture() {
- 616: function noteSample(track, previous) {
- 641: function waitForMonitor(track) {
- 648: function finish() {
- 659: function next() {
- 672: function media(kind, arg, fresh = false, windowOnly = false) {
- 761: function record(seconds) {
- 763: clock = (...)
- 765: tick = (...)

## Runtime boundary findings

1. **Renderer is not privileged.** The renderer should call only the exported preload methods. Direct access to ipcRenderer, Node filesystem/process APIs or arbitrary channel strings would defeat the security boundary.
2. **Presentation state is not authorization.** A visible Allow/Stop button, selected model, status text or disabled button is a user-interface state; the main process/Guard still decides whether an action is allowed and whether its target is current.
3. **Renderer events can be stale.** Main-process responses may arrive after a view changed, a request was cancelled or the bar was hidden. UI state should be correlated to the active request/turn rather than assuming every event belongs to the current screen.
4. **Main owns the action lifecycle.** The renderer can request/confirm/cancel, but it must not treat a button click as proof that the native action occurred; main/Guard results determine the displayed outcome.
5. **Bridge methods form the public bar API.** The extracted method list is a static call-site inventory. Verify every method has a matching narrow `contextBridge.exposeInMainWorld` definition in `bar-preload.js`; this pass does not claim every UI branch has been executed.
6. **The inventory is structural.** Function declarations, selector strings and listener event names are extracted from source; dynamic selectors/handlers may not appear in the lists.

## Verification and limitations

- The uploaded source blob matched the imported source at import time.
- Module-level/bridge comments were added without intentionally changing executable statements.
- JavaScript syntax parsing is checked separately. No renderer, BrowserWindow, microphone UI, IPC call or desktop action was run.
- The next audit should inspect `bar-preload.js`, `bar.html` and `bar.css` to verify that the actual exposed bridge and DOM structure match this renderer inventory.
