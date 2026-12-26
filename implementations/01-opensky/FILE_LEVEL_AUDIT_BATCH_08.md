# File-level code audit — Opensky (batch 8)

**File covered:** `app/controls/cost.js`.

The implementation source was added before explanatory comments were added. This audit follows the actual risk-classification logic and `test/approval.test.js` assertions. No action was executed and no test was run.

## 13. `app/controls/cost.js`

### Responsibility

This module estimates what a desktop action could do based on independent evidence: a model-declared effect, the accessible name/role of a control, the foreground application identity and the key chord. It exports `cost()`, `named()`, `needsHand()` and the allowed declared effect list. It does not display the approval question or execute the action; `controls/guard.js` and the approval UI consume its result.

### Implementation walkthrough

**Effect vocabularies and priority**

- `declared` contains model-declarable effects: `pay`, `delete`, `run`, `send`, `move`, `agree`.
- `order` controls risk priority: `pay`, `delete`, `run`, `send`, `record`, `move`, `agree`.
- `effects` adds `none` ahead of the declared list. `record` is derived from the action, not a model-declared effect.

**Control-name phrase detection**

- `latin` contains localized phrases for payment, deletion, sending, moving and agreement/permission/installation actions. Examples include pay, purchase, checkout, book, reserve, delete, remove, uninstall, send, publish, share, rename, allow, authorize, approve, install, deploy and merge, with translated phrases.
- `unspaced` uses language-specific Unicode regexes for scripts such as Chinese, Japanese, Korean, Arabic and Devanagari, where simple whitespace token boundaries are unsuitable.
- `patterns` compiles the Latin phrase lists into case-insensitive Unicode regular expressions with letter/number boundaries.
- `harmless` excludes labels such as Orders, Order history, Posts, Bookings, Payments, Shared and Move up/down to avoid classifying navigation/list headings as a destructive or payment action.
- `named(name)` rejects empty or harmless names, then returns the first matching category from the compiled patterns or unspaced regexes. It returns null when there is no recognized local phrase.

**Foreground application and keyboard classification**

- `terminals` recognizes terminal shells and developer environments by bundle/program ID, including Terminal, iTerm, Warp, Ghostty, Kitty, Alacritty, WezTerm, cmd, PowerShell, WSL, bash, VS Code, Cursor, Windsurf, Zed and JetBrains tools.
- `messengers` recognizes common messaging/calling applications including WhatsApp, Telegram, Signal, Slack, Discord, Teams, Messenger, WeChat, LINE, Kakao, Viber, Skype, Zoom, Lark/Feishu and DingTalk.
- `mail` recognizes Apple Mail, Outlook, Thunderbird, Spark, Airmail and Outlook's olk executable.
- `files` recognizes Finder and Windows Explorer.
- `editing` identifies single-key navigation/editing chords that should not be considered a consequential command by themselves.
- `commands` identifies selected one/two-modifier command chords.
- `submits(step,app)` returns unknown if app identity is unavailable, run for terminal applications, send for messenger apps, null for an explicit effect:none in other apps, and unknown otherwise.
- `key(step,app,platform)` classifies Enter/Space through submits(); treats Shift+Enter as non-submitting; treats any chord ending in modified Enter as send; handles delete/backspace with platform/app rules; marks unrecognized chords unknown; and gives special classifications to mail Cmd/Ctrl+Shift+D, Alt+Cmd/Ctrl+V (move), and terminal paste (run). Known editing/navigation chords return null.
- `command(item)` ignores listitem roles. An entry's name is content, not proof that selecting it will invoke the action described by that word.

**Overall risk calculation**

- `cost(step,{item,app,platform})` collects potential categories:
  - record actions add record;
  - any declared model effect is added as one independent signal;
  - click and double-click actions inspect the accessible control name; recognized names add their locally inferred category; absent control information with a non-none effect adds unknown;
  - press actions use the keyboard/app classifier;
  - type actions containing CR or LF use app-aware submission logic.
- It returns the highest-priority category found in `order`; if no known category exists but unknown is present it returns unknown; otherwise it returns null.
- `needsHand(step,kind,item)` requires physical confirmation for pay/delete/run/unknown, and for any click-like step whose target is not recognized by `command()`. Other categories (send/move/agree/record/null) do not automatically require a hand at this layer; the higher-level guard can apply additional review logic.

### Review observations

1. **Local evidence cannot be downgraded by model output.** A button named Delete still returns delete when the model declared none. A button named Pay now returns pay even when the model declared send; the explicit priority order picks pay.
2. **The model can add risk but cannot erase it.** A declared effect is included alongside local evidence. A made-up effect is not one of the recognized declarations and is ignored by this classifier; upstream `commands.validateModel()` is responsible for requiring a valid effect from the schema vocabulary.
3. **List content is not mistaken for a command button.** A row named Delete or Send with role listitem is excluded from name matching. Because the actual target is not recognized as a command/control, `needsHand()` still requires physical confirmation for its click.
4. **Unknown application identity is conservative for submission keys.** Bare Enter/Space or newline typing with no known app is unknown. The same operation in a recognized terminal becomes run; in a messenger it becomes send.
5. **Modified Enter is classified as send regardless of app identity.** The rule is triggered by a chord ending in +enter. The higher-level guard and question/physical approval layers still decide how that classification is reviewed.
6. **Delete key behavior is platform-specific and context-sensitive.** Bare Backspace is treated as editing. Bare Delete is treated as delete on Windows when app identity is missing or the app is Explorer; it is treated as editing in macOS and in a known non-file app. Modified Delete/Backspace combinations that reach the deletion branch are classified as delete.
7. **The keyboard command grammar is intentionally narrower than every OS shortcut.** The `commands` regex permits only selected modifiers and keys. A chord outside that set is unknown rather than assumed harmless.
8. **Right-click is not included in cost()'s click-name branch.** The classifier explicitly inspects only `click` and `double_click`. `needsHand()` uses `step.action.includes("click")`, so a right-click on an unrecognized item can still require a hand, but it does not receive the same local control-name consequence category in cost(). Confirm whether this asymmetry is intended.
9. **Localized phrase detection is heuristic.** It uses phrase regexes and accessible labels, not application-specific semantic action metadata. It can miss synonyms or misclassify a label if the phrase vocabulary is incomplete; the unknown/hand path mitigates some but not all cases.
10. **Effect ordering is a deliberate conservative policy.** When several signals appear, the first entry in the fixed priority order wins. This is not a numeric monetary estimate and does not represent a severity score.
11. **needsHand() is not the complete approval policy.** It is one input to Guard. The guard also considers configured review mode, target identity, access/scope, control references and whether the visible screen/control changed.

### Related test source inspected

`test/approval.test.js` exercises:
- control names that imply payment, deletion, sending, moving and agreement across several languages;
- list-item names being treated as content rather than controls;
- harmless ordinary buttons and editing/navigation operations;
- the model's inability to downgrade local risk and priority ordering between two categories;
- unknown buttons and unreadable application identity requiring review;
- Enter/newline submission in terminal vs messenger applications;
- platform-specific bare Delete and modified Delete/Backspace behavior;
- physical-hand requirement for pay/delete/run/unknown and unrecognized click targets;
- question wording and representation of key chords;
- visible representation of hidden Unicode/control characters and voice answer parsing/late speech.

The source shown by this file also continues into test cases for the approval voice-answer pipeline. These tests use stubs/synthetic audio and do not imply that actual desktop interactions were run here. The test file was read; no test command was executed.

## Batch conclusion

- The source is present at `implementations/01-opensky/source/app/controls/cost.js`.
- The code now has comments on the risk vocabularies, phrase lists, app classifiers, keyboard classification, overall cost calculation and hand requirement.
- Syntax parsing is performed separately; runtime/behavioral correctness remains unverified.
- The next major dependency is `app/controls/guard.js`, which consumes the risk classification and controls the review lifecycle. It is a large file and needs to be handled as a dedicated, section-by-section audit rather than summarized based on its filename.
