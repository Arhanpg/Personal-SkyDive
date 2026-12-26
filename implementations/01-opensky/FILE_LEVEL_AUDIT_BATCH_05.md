# File-level code audit — Opensky (batch 5)

**File covered:** `app/commands.js`.

The source was imported into the GitHub implementation tree before its documentation pass. I reviewed the module's complete command parser, tool schema, model/reference dispatch and action validator, then read the related shortcut and typed-command test sources. This is a static source audit; no command was executed against a real desktop and the test suite was not run.

## 10. `app/commands.js`

### Responsibility and dependencies

This file is the boundary between natural-language/local command input and the structured action batches sent to the desktop runner. It imports:

- `quickCommand` and trailing-punctuation handling from `app/languages.js`;
- shared shortcut recognition from `app/shortcuts.js`;
- the Windows application registry from `app/windows-apps.js`;
- the allowed action-effect vocabulary from `app/controls/cost.js`.

The exported API is used by the desktop main process and headless CLI. It owns app/folder names, aliases, spoken-command cleanup, deterministic command parsing, repeat detection, optional controlled-reference schema construction, error classes, and validation.

### Implementation walkthrough

**Application and folder vocabulary**

- `folders` is a fixed five-item virtual-folder vocabulary: desktop, downloads, documents, pictures and videos.
- `programs` maps internal app IDs to platform-specific launch identifiers. Examples include Calendar/Outlook calendar, Mail/mailto, Calculator/calc.exe, Finder/Explorer, browser/Safari and Google Chrome.
- `appNames` joins program keys and folders; on Windows it additionally adds names from the Windows app registry.
- `aliases` maps spoken/common app names onto internal IDs, including Safari→browser, Google Chrome→chrome, Finder→files, file explorer→files, and System Preferences→settings.
- `appName(text)` lowercases/trims, collapses whitespace, removes a terminal .app suffix and applies the alias map. It does not itself authorize the name; callers validate it against the known vocabulary.

**Spoken text and shortcut normalization**

- `openHint` and `shortcutHint` are corrective instructions returned for unsupported app/shortcut input. The app hint explicitly says not to substitute an app and describes a safe browser-navigation sequence for websites.
- `chordPattern` permits zero to four modifiers from primary/ctrl/alt/shift/meta followed by a supported key token. `chordOnly` anchors that grammar to the full string.
- `aliasKeys` maps many spelling variants to driver vocabulary: Control/Ctrl, Cmd/Command/Primary, Win/Super/Meta, Option/Alt, Return/Enter, Esc/Escape, Del/Delete, arrow keys, Page Up/Down and selected punctuation names.
- `normalizeShortcut(value)` lowercases, normalizes whitespace and plus spacing, maps aliases and deliberately retains empty chord components. This prevents malformed values such as `ctrl++a` from being silently repaired into a different shortcut.
- `withoutCommandPrefix(input)` removes supported wake/polite prefixes. `spoken(input)` lowercases/collapses whitespace, removes trailing punctuation and trailing "please", then removes the command prefix.
- `cleanTranscript(input, language)` removes sentence punctuation while preserving a final literal period used as a shortcut key and preserving a terminal "with" marker in a run-workflow command.

**Deterministic local command parsing**

- `chineseCommands(language)` enables exact Chinese command patterns for auto/Chinese language modes.
- `local(input, language, platform)` applies ordered parsing:
  1. literal `type ...` creates a type action;
  2. `label ...` creates a label action with the fixed normalized location (500,400);
  3. exact Chinese Chrome-open and arrow-key forms map to open/press;
  4. a tightly shaped natural "open [app/folder]" phrase is normalized and checked against the fixed program/folder registry, including registered Windows apps;
  5. the imported shortcut parser gets the first chance to interpret other exact shortcut/navigation instructions;
  6. a conservative `press ...` parser checks raw, prefix-stripped and spoken forms, canonicalizes leading spoken modifiers and validates the entire chord;
  7. exact bare "click" creates a click action;
  8. exact `record N` / `record N seconds` creates a recording action;
  9. anything else is delegated to the shared `quickCommand` grammar.
- `navigation(step)` identifies only scroll, open and a limited set of navigation key chords for deterministic execution. It does not mark arbitrary clicks or typing as local navigation.

**Local scroll follow-up state**

- `LocalCommands` tracks the last completed non-zero scroll. `completed(step)` records time and scroll direction.
- `peek(input,language)` recognizes "a little more", "a bit more", "scroll a little more" and selected Chinese equivalents for 15 seconds after that scroll; it returns another 200-unit scroll in the prior direction.
- `match(input,language)` calls peek and then resets the remembered context whether the match was a follow-up or another command. `reset()` clears the state.
- The design does not infer a prior click location, target or direction from model action history.

**Model tool schema and batch limits**

- `actions` enumerates open, move, click variants, scroll, press, type, label, box, line, copy_region, record and wait.
- `maxSteps` is 8. The tool schema requires a steps array containing 1–8 entries; each step requires action and effect and can contain normalized coordinates, dimensions, text, scroll delta and recording seconds.
- `maxRounds` is 20; `longPause` is the UI message when a request takes a long time.
- The schema's coordinate/dimension fields use 0–1000 values. It tells the model to inspect the new screen between batches and to use the application's Copy command rather than trying to copy visible text through a screenshot.
- Each effect is one of the imported `effects` values. The schema description classifies pay/delete/send/move/run/agree consequences and says Opensky asks the person first.

**Error model**

- `InvalidPlan(message,hint)` carries the correction hint that may be sent to the model.
- `InvalidPosition` specializes invalid coordinate/region feedback.
- `InvalidStepCount` reports empty or oversized batches.
- `InvalidEffect` reports missing/unsupported consequence classification.
- `UnsupportedCommand` reports apps/shortcuts outside the fixed supported vocabulary.
- `oneAtATime` tells the model not to submit multiple calls against an uninspected prior screen.

**Repeat and controlled-reference logic**

- `repeats(before,now)` checks same-length ordered batches for equal action/ref/text/dy and allows 25 normalized units of coordinate difference per axis.
- `supportsReferences(client)` only opts in when the provider explicitly advertises controlRefs and exposes observe() and bind().
- `usesReference(step)` flags click_control or any object containing a ref field. Ordinary validation rejects such values so references cannot accidentally pass into the raw-coordinate runner.
- `referenceStep(steps)` allows exactly one click_control step, with a string ref matching `c<12 lowercase hex>-<1..99>`, an allowed effect and no keys other than action/ref/effect. Malformed or misplaced references throw Unsupported action.
- `modelSteps(steps,client,binding)` sends ordinary steps through validateModel; reference steps require the capability and an injected binding function.
- `modelTool(client,zoomInstructions)` reuses the base schema when no optional feature is needed; otherwise clones the action properties and conditionally adds zoom and click_control/ref capabilities.

**Validation**

- `validate(steps)` checks array length (1–8), rejects reference forms and unsupported actions, and enforces required non-empty text up to 5,000 characters for open/type/press/label.
- Open app names are normalized with appName and must exist in appNames; accepted names are written back to step.text.
- Press shortcuts are normalized with normalizeShortcut and must match the full supported chord grammar.
- Scroll requires an integer dy between -3000 and 3000.
- Record requires an integer duration between 1 and 15 seconds.
- Move/label/line/box/copy_region require finite x/y in the 0–1000 range. Supplying x or y on another action also activates the coordinate validation.
- Box/line/copy_region require finite positive w/h and the full rectangle must fit within the 0–1000 grid. Missing copy_region dimensions produce InvalidPosition; other invalid regions produce InvalidPlan.
- `validateModel(steps)` runs validate and then requires every step.effect to exist in the imported effects list. It returns the same normalized/mutated array on success.

### Code-review observations

1. **All-or-nothing validation is supported by the function structure.** The validator loops through every step before returning the batch to the runner. A late malformed step therefore rejects the full batch before the caller should dispatch any preceding click/type action.
2. **Open and press normalization is in-place.** Callers should treat the returned array as canonicalized, not expect the original user/model spelling to remain in `text`.
3. **The local parser is intentionally narrow.** It relies on exact regex shapes and fixed vocabularies to avoid converting negations or multi-action natural-language sentences into accidental clicks/presses. The imported shortcut/quickCommand helpers add separate recognized patterns.
4. **References are a separate trust protocol.** A model cannot turn an arbitrary ref property into a click. Provider capability, exact one-step shape and an external binding callback are all required.
5. **Potential repeat-detection gap:** `repeats()` does not compare w/h, seconds or effect. Two batches with the same action/x/y/text/dy but different box/crop dimensions or record duration may still be considered repeats. Whether that matters depends on where the helper is used and what the caller intends to suppress.
6. **Unknown extra fields on ordinary steps are not explicitly rejected here.** The validator checks the fields used by the action but does not enforce an exact allowed-key list for ordinary action objects. The model tool schema describes accepted properties, but this JavaScript validator itself is not a strict additionalProperties:false check. The reference form does enforce exact keys.
7. **The `number` schema object is shared across x/y/w/h**, and its generic 0–1000 range is appropriate for coordinate/dimension fields; the validator adds the positive-size and within-image constraints for regions.
8. **Local record parsing defers final range validation.** `local()` recognizes integer text syntactically; `validate()` is the later gate that enforces 1–15 seconds.
9. **The local scroll follow-up is time- and outcome-bound.** It is not stored merely because a request was spoken; the caller must invoke completed() with a non-zero scroll action after success.

### Related tests inspected

- `test/shortcuts.test.js` exercises exact open/close/press grammar, anti-negation cases, greeting sentence boundaries, Chinese Chrome and arrow-key commands, shortcut alias normalization, malformed chord rejection, spoken modifier combinations and local follow-up recognition. It also verifies that invalid shortcuts reject whole batches.
- `test/typed-command.test.js` loads the actual Electron main command handler with stubbed Electron/provider/driver dependencies. The visible portion of the test file checks stale asynchronous command failures, interruption/replacement behavior, supported/unsupported desktop continuation and command lifecycle behavior.
- `test/spoken-workflow.test.js` checks a separate spoken workflow benchmark path, including exact command text and rejection of misheard, empty or unrelated speech.

These tests were inspected as source and were not executed.

## Batch conclusion

- The commands module is present in `implementations/01-opensky/source/app/commands.js`.
- Comments were added for the module, public command parser, stateful scroll helper, schema/reference path, error classes and validators.
- One copied wake-phrase regex was corrected to match the ZIP's optional punctuation form before the documentation pass.
- Syntax parsing is performed separately; no runtime test, provider request or desktop action was run.
- Next file to inspect is `app/headless/cli.js`, which connects provider selection, local command parsing, screen capture, approval, target binding and the runner into one request lifecycle.
