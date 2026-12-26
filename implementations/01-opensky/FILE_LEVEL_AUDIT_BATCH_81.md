# File-level code audit — Opensky (batch 81, bar interface and review styling)

**Files reviewed:** app/bar.css, app/bar.html, app/coach.html and app/controls/review.css. This checkpoint covers the floating command bar's structure/styles, the setup coach page structure, and the action-review panel's stylesheet. Supporting runtime files were read for context but are not counted as imported files in this batch.

## ZIP provenance and source import

All four executable source bodies match the original ZIP manifest's byte counts and SHA-256 values and the exact upstream Git blobs at saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e. The committed files retain the bundle's non-executable static-audit header; removing that header restores the original source bytes exactly.

| File | Original bytes | SHA-256 | Upstream Git blob |
|---|---:|---|---|
| app/bar.css | 3,162 | dbc432d541ab4cc134d3fe59afe14dba1aad3669692de4e934a71710a9fb2768 | bf992306e7f089eb2f43612b77b566f7e0ebbb5a |
| app/bar.html | 2,132 | b8e990ff325e12125cd127c2a52e0e55da747bf0a2d422a2fa2f9c59fe76dc1e | 616ab460933411070cdfd937cee7b4c55e54c8b1 |
| app/coach.html | 657 | 796158ffc8832f98378a02ce8bb0244615cb73d7c5300847a6cb656d580dbca2 | 3132f6c08505af7e65154cc59bb075db210f907a |
| app/controls/review.css | 1,160 | dc6dd7d7ec49868da115a2758854a75c66769fb9f0bb2d78de4901f1336b80d9 | 7cef3813950efe5748cac548e312824595d94b1a |

All four paths were absent from the previous recursive Git tree. This batch therefore adds **four new unique source paths** and does not overwrite or refresh a previously tracked source file.

## 1. app/bar.css — command bar, reply sheet and settings layout

**Declarations:** CSS only; no JavaScript functions, imports or executable code.

- #bar defines the compact 240 px default floating surface and its width transition. The command row uses --command-height so the row can be removed when a page takes the full surface.
- #command, its icon, #prompt, #words, #wave, #rec and #carry style the typed-command/voice state. The prompt can shrink without displacing the fixed waveform/microphone; transcript text is clipped to one line.
- #gear is visually collapsed until the bar is hovered/wide or keyboard-focused. The :focus-visible selector restores its width, so keyboard focus can reveal the otherwise hidden Settings button.
- #sheet and #settings use a runtime --room height bound, contained overscroll and independent scroll containers. .paged sets the command-row height to zero and removes the command row while a settings page is open.
- .head, .reply, .cmds and .problem style generated page headings, text replies, lists, web links, command rows and warning/error notices. Reply text can wrap long tokens and scroll within its own maximum height.
- The heading focus outline is intentionally suppressed because the script moves focus to a non-interactive page title; interactive controls retain their normal focus styling from the shared UI stylesheet.

**Findings:** no material issue identified in this stylesheet. The two custom properties used for layout are supplied at runtime: --command-height is defined on #bar, and --room is set by app/bar.js from the available screen height. The rule set contains no remote resource loads or user-controlled CSS parsing.

## 2. app/bar.html — floating command bar document

- Builds main#bar.surface with form#command. The form contains the local app icon, waveform canvas, recording indicator, labelled text input, transcript span, status marker, Continue, Settings, Close, Start/Send and Stop controls.
- section#sheet and section#settings are separate dynamic content containers. div#live[role=status] is a screen-reader live region for state announcements.
- dir="auto" is used on the prompt and transcript so mixed-direction text can be rendered appropriately. The prompt has an explicit accessible label; icon-only buttons have title and ARIA labels.
- The script order is dependency-aware: translation and AI/UI helpers load before waveform/screen helpers, then bar.js, then settings.js. The referenced stylesheets, scripts and icon all resolve to local files in the ZIP.
- The page CSP is default-src 'self'; media-src 'self' blob:; style-src 'self' 'unsafe-inline'. Inline script execution is not enabled. The containing bar BrowserWindow is created by windowFor("bar", ...) with the sandboxed preload, context isolation, denied window opens and blocked navigation.
- #go has no explicit type, so HTML form semantics make it a submit button. This is intentional in the current flow: app/bar.js registers form#command.onsubmit and calls preventDefault() before sending the typed request through the restricted preload bridge. Focused bar tests cover Enter/repeat behavior and typed submission.

**Finding — Low, defense-in-depth: the bar CSP permits all inline style blocks/attributes.** The current reason is visible in the loaded UI helper: app/ui.js assigns node.style.cssText when a generated node receives a style prop, and app/bar.js uses that path for the update-progress bar. The progress source is narrowed by app/updates.js, which rejects non-finite values and clamps accepted percentages to 0–100 before reporting them. No current untrusted text is interpolated into that style string. Nevertheless, 'unsafe-inline' broadens what an injected inline style can do in this renderer. A future hardening pass could replace the generic cssText assignment for this one progress width with a numeric style.width assignment or a bounded CSS custom property, then remove 'unsafe-inline' after auditing all bar-page style writes. MDN documents that direct individual element.style.property updates are allowed while cssText/style-attribute writes are governed by the CSP style policy: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/style-src.

## 3. app/coach.html — setup/practice coach page

- Provides a small main#coach.surface[aria-live="polite"] with a focusable h1#title, explanatory p#text and div#row for the generated Back/Continue/Skip controls and progress pips.
- The page loads tokens.css, ui.css and setup.css, then loads i18n.js, the shared DOM/UI builder and coach.js in the required order.
- Its CSP is default-src 'self'. There are no inline scripts, inline styles or remote assets in this document.
- Runtime context was traced through app/setup-window.js: coach windows use setup-preload.js, sandbox: true and contextIsolation: true; new-window opens are denied and navigation is prevented. app/setup.js sends guide-card data over the setup channel. app/coach.js inserts card title/body with textContent and builds controls through the shared DOM helper rather than interpreting card strings as HTML.

**Findings:** no material issue identified. The live region and focusable heading support announcements when the setup coach advances; dynamic card copy is inserted as text, not markup. The page itself contains no privileged API or direct IPC access.

## 4. app/controls/review.css — proposed-action review panel styling

**Declarations:** CSS only; no JavaScript functions, imports or executable code.

- Sets a fixed 352 px review surface with a compact header and a padded, vertically scrollable details section.
- #waiting clips the status label without pushing out the waveform or Stop control; #wave matches the header's fixed meter size.
- #details caps the long action explanation at 160 px and uses pre-wrap so the user can read the full text without losing its line breaks.
- #picture is a 104 px clipped preview area. #preview is positioned over it; .whole uses object-fit: contain for a complete image. #ring draws the review target outline, while #how supplies the small instructional line and disappears when empty.
- Its consumer, app/controls/review.html, sets a restrictive CSP (default-src 'none', local scripts/styles only, and img-src 'self' data: for the generated image preview). review-preload.js fills user-visible strings with textContent, decodes the image before the panel is shown, computes preview/ring positions, and disables Allow until the details have been scrolled to the end. The main review module validates sender and main-frame identity before accepting review IPC.

**Findings:** no material issue identified in the stylesheet. The fixed preview crop and ring geometry correspond to the 320 px content width of the review surface; the parent clips oversized images so the preview cannot spill into the action buttons. Dynamic individual style properties are set by the preload for image/ring placement.

## Verification

- All four raw ZIP source bodies match the ZIP manifest byte counts/SHA-256 and the exact upstream Git blob IDs listed above.
- node --test test/bar-preview.test.js test/preload.test.js: **58 passed, 0 failed**. The bar preview suite covers submit/Enter behavior, keyboard access, progress notices, reply updates, voice lifecycle and screen-capture state transitions. The preload suite checks the restricted bar IPC bridge plus review preview decode, trusted clicks and read-before-Allow behavior.
- Static HTML/resource check: app/bar.html has 15 unique IDs, app/coach.html has 4 unique IDs, and the inspected review consumer app/controls/review.html has 11 unique IDs. All referenced local scripts, stylesheets and icons resolve in the ZIP tree.
- CSS parser check (tinycss2): app/bar.css, app/controls/review.css and the coach's app/setup.css parse with no syntax errors.
- An attempt to include test/design.test.js in the same command could not start that suite because the extracted bundle did not include the prettier package (MODULE_NOT_FOUND). It is an environment/dependency limitation, not a test assertion failure. The two relevant suites were rerun separately and passed 58/58.
- No full Electron build, live app launch, real accessibility tree, physical desktop interaction or end-to-end action approval was run for this batch.

## Batch conclusion

Four static UI assets were inspected, provenance-verified and added as new source paths. The main actionable observation is a low-severity CSP hardening opportunity in the bar page, balanced against the existing generic cssText helper and currently bounded progress value. No production logic was changed in this checkpoint; the imported source bodies remain byte-for-byte identical to the ZIP originals after removing their audit headers.
