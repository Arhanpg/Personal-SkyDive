# File-level code audit — Opensky (batch 21)

**Files covered:** `app/languages.js`, `app/shortcuts.js`, `app/windows-apps.js`, `app/bar-bounds.js`, `app/idle.js`, `app/visibility.js`.

All six original files were imported into `implementations/01-opensky/source/` from the current upstream files after their raw member Git blob hashes were checked directly against `opensky-main.zip`. The raw ZIP SHA-1 values were:

| File | Raw ZIP Git blob SHA-1 |
|---|---|
| app/languages.js | `f8661c34432d466496158d154bd4f8ada42610cf` |
| app/shortcuts.js | `678b53773dfafe09829da9a7cb0008de626630fd` |
| app/windows-apps.js | `5ce6f94f025f18a2419e8f63e991bdffac3575ef` |
| app/bar-bounds.js | `b2e717b3445ce08a18012ba14e18a8417fa3bb2f` |
| app/idle.js | `24f54c04af76042eb1591f86c553cac055ebe3d3` |
| app/visibility.js | `dc2b8a93303ce9bcbda9c0ff15a9cb3378966dfc` |

Implementation comments were added after the raw source imports. All six annotated JavaScript files passed syntax parsing. Test sources were inspected, but tests were not executed.

## 53. `app/languages.js`

### Responsibility

Language normalization and multilingual local phrase matching shared by the ASR/provider prompt path, approval speech and deterministic command parser. It does not perform speech-to-text itself.

### Functions and behavior

- Imports the translated phrase table from `phrases.json`.
- `languageCode(value)` canonicalizes supported language labels, locale names and aliases into the app's supported language identifier. Unsupported values resolve to the default/automatic setting rather than becoming arbitrary provider language strings.
- `whisperLanguage(value)` maps a supported language ID to the token format expected by Whisper, including base/regional aliases and automatic detection.
- `languageInstructions(value)` creates language-specific model instructions so responses follow the selected language while action-tool structure remains intact.
- `phraseId(id)` maps a regional locale to the key used by the local phrase table.
- `shortcutLanguage(id)` decides whether a language has a dedicated exact local shortcut vocabulary. This set is narrower than languages supported for model conversation.
- `withoutTrailingPunctuation(text)` removes final sentence punctuation without deleting a literal punctuation-key shortcut at the end.
- `sentence(text)` and `normalize(text)` canonicalize phrase text for exact matching; they do not do semantic/fuzzy intent classification.
- `stopText`/`spokenStop` normalize and detect a Stop/Cancel phrase independently from general local commands. A phrase must be a standalone stop request; a sentence merely mentioning stop is not enough.
- `quickCommand(text,language)` looks for an exact phrase in the selected language's local dictionary, then permitted aliases/shared command phrases. It returns null when the utterance is not one of the safe deterministic commands.
- `languageCatalog()` builds the UI language list from the supported-language and translated-name metadata, using Intl.DisplayNames with a fallback.

### Review observations

1. **Conversation-language support and local-command support are separate.** A language may be available for model responses/ASR without the app exposing a potentially ambiguous deterministic shortcut grammar for it.
2. **Local matching is exact after normalization.** This is a safety distinction from fuzzy matching; unrecognized wording is left for the model instead of being forced into a click/press.
3. **Stop is recognized separately.** It is shared by the approval audio and request lifecycle so the user can interrupt even when the active UI language differs.
4. **Whisper receives provider-specific tokens.** Locale aliases are normalized before the provider request.
5. **Translated phrase data lives in a separate JSON asset.** This JavaScript module owns normalization/lookup; phrase completeness and translation quality require separate data-file audit.
6. **Punctuation preservation is important for keyboard shortcuts.** Terminal punctuation is not indiscriminately stripped when it is also an intentional shortcut character.
7. No ASR or model request was made.

### Related test source inspected

`test/languages.test.js` covers:
- only supported language IDs reaching prompts/preferences;
- exact localized shortcut phrases in automatic and explicit-language modes;
- standalone Stop phrases across languages and rejecting phrase fragments;
- exact Chinese simplified/traditional command matching;
- Whisper token mapping and preservation of source scripts;
- translated README/index links, section anchors, media previews and language guide consistency.

The tests were inspected but not run.

---

## 54. `app/shortcuts.js`

### Responsibility

Deterministic local parser for a deliberately small set of navigation and keyboard shortcut phrases. The main command schema later normalizes/validates the resulting chord before sending it to a platform driver.

### Implementation

- `keys` is the canonical allowlist of key names and action payloads accepted by the shortcut parser.
- `navigation` maps exact natural-language navigation phrases to normalized local action descriptions.
- `shortcut(text,platform)`:
  - checks the exact normalized phrase against the fixed vocabulary;
  - produces deterministic actions for supported navigation, tab switching and arrow-key phrases;
  - keeps platform-specific chord differences where the OS uses different modifiers;
  - returns null for broad or ambiguous phrasing so it is not guessed into a key event.
- The parser is intentionally complementary to `commands.local()`: that caller handles explicit “press ...” chords, while this file handles exact conventional navigation wording.

### Review observations

1. **The shortcut parser does not accept arbitrary key names.** It emits only vocabulary that the shared shortcut normalizer and platform drivers recognize.
2. **It is exact and local.** Broader natural language is not converted to key input by this module.
3. **Platform differences are represented in the result.** Mac-specific navigation/chords are not blindly re-used on Windows/Linux.
4. **Validation remains downstream.** The action batch still passes the command schema and normalized chord regex before a driver receives it.
5. **Navigation is not a generic approval bypass.** The main action policy and Guard still decide whether a key chord is safe/reviewable in its target context.

### Related test source inspected

`test/shortcuts.test.js` covers:
- fixed app/folder allowlists and polite speech;
- wake phrase boundaries;
- exact Chinese Chrome and arrow-key commands;
- validating the entire batch before a shortcut can run;
- alias normalization and preservation of empty plus-separated components;
- canonical chord storage and malformed chord rejection;
- spoken modifier handling without expanding the model tool schema;
- navigation, selection, formatting, current-pointer actions and literal punctuation;
- type payload spaces/trailing whitespace and recent scroll follow-ups;
- named “click” wording not being confused with a numbered overlay selection.

The test source was inspected; tests were not executed.

---

## 55. `app/windows-apps.js`

### Responsibility

A fixed Windows application registry and resolver used by the command parser and launcher. It does not accept arbitrary model-supplied executable paths.

### Implementation

- `office(exe)` produces the known candidate layout for Office-family executables under fixed install roots.
- `apps` maps internal app IDs to a small set of known executable candidates or Windows package-family IDs. It includes browsers, Office, developer tools, media and common desktop apps.
- `windowsApps` is the set of app IDs exported to the Windows command parser; it is derived from the same fixed registry.
- `isFile(file)` tests whether a candidate path exists as a file.
- `registered(family)` uses the Windows package registry API to determine whether a Store/UWP family exists for the current user; it fails closed when the package API is unavailable or the family is missing.
- `openWindowsApp(name)` accepts only a known internal app ID and resolves the registered executable/package activation route. It uses fixed candidate locations, prioritizes known installed paths and launches without shell interpolation.

### Review observations

1. **The app registry is code-owned.** Model/user input is normalized to an internal app ID before it reaches this module.
2. **Paths and arguments are not user-controlled.** The table contains fixed launch candidates; extra arguments/paths supplied by a model are not treated as valid launch commands.
3. **Store app activation requires registration.** A missing/unregistered package is an error rather than a guess at a similar executable or URI.
4. **Failure messages should not expose local install paths.** The resolver uses generic messages rather than echoing a full private filesystem path.
5. **The registry is platform-specific.** The Windows command parser adds these IDs only on Windows; the cross-platform app list is handled by separate provider maps.
6. No Windows application was launched.

### Related test source inspected

`test/windows-apps.test.js` covers:
- advertising/accepting the Windows app table only on Windows;
- rejecting arbitrary paths, extra arguments and Store IDs as launch commands;
- Chrome/Discord cross-platform aliases;
- finding fixed Chrome paths outside PATH;
- system Chrome precedence over user copies;
- Edge/Office/VS Code fixed executable routes;
- requiring Store app package registration;
- refusing missing files/invalid install folders without falling back to PATH;
- sanitized launch/package-lookup errors.

The tests use injected filesystem and package APIs; no real Windows app was launched. They were inspected, not run.

---

## 56. `app/bar-bounds.js`

### Responsibility

Maintains the floating bar's compact/expanded geometry and remembered anchor across multiple displays. It distinguishes real display-layout changes from a Dock/taskbar/work-area reservation change.

### Class and helpers

- `compact` and expanded sizes define the bar's resting/active dimensions.
- `BarBounds.constructor()` tracks the last anchor, size, display context and show timing.
- `appeared()` records when the bar first became visible so transient X11 corner geometry does not immediately look like a user drag.
- `fit(screen,reported,size)` finds the display containing the reported rectangle. Shortly after appearance it can prefer last valid geometry; if the bar is fully off-screen it places it on the primary work area.
- `open(workArea,current)` restores the remembered anchor on a new show when the user has not manually repositioned the bar.
- `place(area,current,size)` clamps the bar to the work area and adjusts dimensions/anchor; manual movement is retained.
- `trim(bar,display,scaleFactor,resize)` corrects Windows high-DPI one-pixel/title-strip sizing using physical-pixel dimensions.
- `onlyRoom(metrics)` recognizes a work-area-only notification such as taskbar/Dock space change.
- `geometry(display)` extracts valid bounds, scale factor and rotation for a display.
- `layout(screen)` snapshots the full display set and primary identity; ambiguous/invalid display descriptions return null.
- `watchDisplays(screen,mac)` produces a classifier for metrics notifications. On non-Mac it accepts only work-area-only changes; on Mac it compares whole display layouts and treats a change as unrelated only when it is confined to the selected display's work area.

### Review observations

1. **The bar remains bounded by the active work area.** A compact/expanded animation should not move it beyond a small display edge.
2. **The stored anchor survives size changes.** Settings/reply expansion should keep a centered/dragged bar aligned to the user's previous position.
3. **Work-area changes are not necessarily display changes.** Taskbar/Dock reservation changes shift the usable area but should not discard the selected monitor identity.
4. **A disconnected monitor is handled conservatively.** The bar returns to the primary display only when its previous bounds are completely off-screen.
5. **The initial 500-ms window avoids false user-drag detection from transient X11 geometry.**
6. **DPI resizing is separate from logical geometry.** Windows native resize uses scale-adjusted physical dimensions.
7. **The layout watcher needs complete display metadata.** Empty or malformed notifications cannot safely prove that displays remained the same.

### Related test source inspected

`test/bar-bounds.test.js` covers:
- compact layout and expansion around the same center;
- display-edge clamping and preserving drag position;
- dragging Settings to another monitor;
- small displays and invalid sizes;
- Windows rounding and taskbar/work-area notifications;
- primary/secondary display changes and disconnection;
- macOS empty notifications with unchanged or uncertain geometry;
- automatic placement on the display in use and retaining a manually dragged anchor;
- display scale changes.

Tests were inspected but not run.

---

## 57. `app/idle.js`

### Responsibility

Determines whether the user has interacted since a monotonic timestamp. It prefers an exact X11 server idle query and uses the coarser Electron whole-second idle counter as a fallback.

### Function behavior

- `idleSince(options)` creates one stateful query function with injected exact-idle source, coarse-idle source and sleep/delay behavior.
- Exact X11 idle time can return a direct yes/no when its timestamp has the required reliability.
- If the exact source cannot answer, the helper uses the whole-second idle counter and carries a conservative uncertainty interval. It may return null instead of guessing when rounding means the input could have happened before or after the reference time.
- A patient query polls until the lower/upper bounds can distinguish user interaction from idleness; a non-patient query returns null immediately when the exact source is unavailable.
- AbortSignal/Stop interrupts the poll rather than allowing a later result to be used after the request has ended.

### Review observations

1. **The result can be unknown.** It deliberately distinguishes “idle/no input” from insufficient time resolution.
2. **Exact X11 idle evidence is preferred.** The coarse whole-second source is not treated as millisecond-accurate.
3. **Opensky-generated events also reset OS idle counters.** The caller must settle after its own input so synthetic actions are not misclassified as physical takeover.
4. **Polling is cancellation-aware.** A result that returns after Stop must not authorize an action.
5. **This is an inactivity signal, not a raw event log.** It does not report what key or mouse action occurred.

### Related test source inspected

`test/idle.test.js` covers waiting until the next whole second after Opensky input, counting physical use after that point, not delaying when the user clearly acted, exact X11 results, missing X11 responses, systems that never provide idle time and Stop during polling. The test source was inspected, not run.

---

## 58. `app/visibility.js`

### Responsibility

Controls the floating bar's visible/focused/parked state, coordinates keyboard focus handoff with Hyprland, hides overlays during accessibility/screenshot operations, and provides utilities for keeping app-owned windows visible without stealing focus.

### Helpers and classes

- `sameWindow(a,b)` compares opaque process/window identities rather than titles.
- `remap(win,driver)` manages one Hyprland focus-handoff attempt. It captures the prior active window, listens to the bar's focus/blur and input state, asks the driver to return focus only when safe, and resolves successfully only after the bar has actually released focus and blurred. A timeout or human interaction does not count as permission.
- `Visibility.constructor()` stores the bar window, driver, platform and parked/focus/handoff state.
- `hide()` hides the visible bar and notifies the capture reader of the area that could still be in a recent frame.
- `show()` displays the bar without activating it, preserving the user's keyboard focus.
- `cancelFocus()` aborts an in-progress focus handoff and clears its timer.
- `reveal()` chooses a normal non-activating reveal or the Hyprland remap flow.
- `returned(signal,expected)` awaits the active handoff and verifies the same foreground target/window is still active; abort, stale attempt, bar focus or target change returns false.
- `showOnReady(activate,listening,platform)` delays Windows activation until the bar's first visible paint to avoid an auto-listen race.
- `park(point)` parks only an already visible/unfocused bar and optionally only when the point falls inside its bounds. It does not reinterpret user-originated hides/focus changes as app parking.
- `review(visible)` reveals a bar hidden for review or re-hides it before target checks; if the user acquired focus, it does not blindly take it back.
- `restore(recover)` restores only a bar that Opensky itself parked; the recover flag chooses verified focus handoff vs non-activating show.
- `coverage(window,display)` computes the normalized 0–1 intersection of a window and one display.
- `MarkVisibility.behind(read)` hides the macOS annotation/mark overlay during an AX hit-test; concurrent reads share the hidden interval and the last completion restores visibility.
- `everywhere(win)` configures an app-owned window for all workspaces/full-screen spaces.
- `onTop(win,platform)` sets a suitable always-on-top level; Windows uses a popup-menu level to stay above taskbars/full-screen surfaces.
- `watchActiveWindow(win,onActive,interval)` polls for loss of focus and notifies a callback while the bar exists. Its timer is unreferenced.
- `letGo(win,target,focus,platform)` releases keyboard ownership and optionally refocuses the previously observed target; Windows may hide/showInactive to clear a stale Electron focused state.
- `trueFocus(win,active)` supplements Electron's `isFocused()` on Windows with actual foreground-HWND evidence.
- `mail(page)` buffers main-to-renderer messages until page load completes, then flushes them in order.

### Review observations

1. **Showing the bar does not necessarily activate it.** The non-activating path is central to keeping keyboard input in the application the user was working with.
2. **Hyprland handoff is identity-aware.** It compares opaque process/window state and checks actual blur/release, rather than assuming a focus API call succeeded.
3. **User activity cancels automatic focus recovery.** The bar should not fight a human who starts typing/clicking while the overlay is visible.
4. **Review visibility is a separate state.** A bar hidden for capture/review can be shown temporarily, but restoration does not override a real user focus decision.
5. **AX overlay hiding is reference-counted.** Multiple concurrent accessibility reads should not flicker the overlay in/out repeatedly.
6. **Window z-order and keyboard focus are distinct.** onTop/everywhere can keep the bar visible without necessarily giving it the keyboard.
7. **Windows focus needs extra validation.** Electron may report a stale focus result while a protected shell surface is actually foreground; trueFocus() supplements the webContents/window state with the native front HWND.
8. **No dedicated test/visibility.test.js was found at the upstream test path.** The behavior is exercised through control-guard, keyboard-approval, front-window and screenshot/capture tests, but a separate visibility-named file was not present in the queried branch.

### Related test sources inspected

- `test/keyboard-approval.test.js` checks focus release/handoff, parked/revealed bar behavior, Stop, bar activation races and returning to the target app.
- `test/control-guard.test.js` and `test/front.test.js` exercise background/foreground target integrity and focus restoration.
- The tests were inspected but not executed.

## Batch conclusion

- Six original files were imported from the uploaded ZIP only after raw member Git blob SHA-1 values matched.
- Implementation-specific comments now cover language normalization/Stop phrases, strict local shortcut parsing, the Windows app registry, multi-display bar geometry, idle uncertainty and floating-bar focus/visibility.
- All six annotated JavaScript files passed syntax parsing.
- Test source was inspected, but no test suite ran.
- No TCC/Windows permission, keyboard, mouse, focus, compositor, capture or app launch operation was executed.
- Opensky manual audit progress is now **58 of 671 archive entries**. The remaining 613 entries in Opensky and all nine other uploaded projects are still pending.
