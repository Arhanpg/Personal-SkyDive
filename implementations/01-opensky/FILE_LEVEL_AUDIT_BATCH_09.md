# File-level code audit — Opensky (batch 9)

**Files covered:** `app/controls/answer.js` and `app/controls/question.js`.

Both original source files were added under `implementations/01-opensky/source/app/controls/` before their documentation-comment updates. This report follows the exact code and the approval-related assertions in `test/approval.test.js`. No microphone, speech service, approval prompt or test was run.

## 14. `app/controls/answer.js`

### Responsibility

This file interprets a person's spoken allow/refuse answer after an approval question is shown. It uses the existing Speech audio pipeline and a caller-supplied transcription function; it does not select the speech provider or decide which action requires approval.

### Code walkthrough

- Imports `Speech`, `measureAudio` and `spokenStop`.
- `bare(text)` converts input to a string, applies Unicode NFKC normalization, lowercases, removes apostrophes, replaces runs of non-letter/mark/number characters with spaces and trims the result. This gives comparison a normalized phrase form.
- `refusals` is the fixed common refusal vocabulary: no, cancel, stop, dont, no thanks, dont do it.
- `spokenAnswer(text,{yes,no})`:
  - normalizes the transcript;
  - returns null for an empty transcript;
  - returns false when the exact normalized text equals the configured no phrase or a fixed refusal, or when `spokenStop(text)` recognizes a stop phrase;
  - returns true only when the entire normalized sentence equals the configured yes phrase or the literal allow;
  - otherwise returns null (not a definitive decision).
- `Answer.constructor({rate,words,transcribe,answer,level})`:
  - creates an AbortController for the lifetime of this approval prompt;
  - initializes a quiet-block counter at zero;
  - constructs a Speech pipeline using the supplied rate and a transcription callback;
  - after transcription, ignores late results if the signal was aborted, maps the transcript through `spokenAnswer()`, and invokes the answer callback only for true/false;
  - sets `pauseBlocks=18`, corresponding to the short 360-ms response pause at 20-ms audio blocks.
- `Answer.audio(bytes)`:
  - ignores all data after close/abort;
  - accepts only an object with byteLength exactly `speech.rate / 25` and which is an ArrayBuffer or ArrayBuffer view;
  - wraps the byte range in a Node Buffer, measures mean energy and current level, and calls the optional level callback;
  - before the answer listener activates, requires eight consecutive quiet blocks. Mean energy under `380 ** 2` increments quiet; a louder block resets the counter to zero;
  - once the quiet pre-roll is satisfied, pushes audio into Speech for transcription.
- `Answer.close()` aborts any in-flight transcribe callback and resets the Speech pipeline to discard buffered audio/listeners.

### Findings

1. **The question cannot be answered by speech already in progress when it appears.** The listener first needs eight consecutive quiet blocks; speech/loudness resets the counter. This prevents the end of the prompt-triggering sentence from being mistaken for an approval response.
2. **Audio block size is fixed by sample rate.** `rate / 25` bytes corresponds to 20-ms mono PCM16 audio (for example, 640 bytes at 16 kHz). Other lengths and non-buffer/view input are ignored, not partially processed.
3. **The positive response is exact, but refusal is intentionally easy.** The answer must normalize to the complete configured yes phrase or literal allow; longer sentences such as "allow it to run" are not accepted as positive approval. Refusal and shared spoken-stop phrases resolve to false.
4. **Transcription failures are converted to an empty transcript.** The listener stays active and returns no decision rather than surfacing the provider error as an approval.
5. **Abort guards late transcription completion.** Closing the prompt prevents a transcription promise that resolves later from calling the answer callback.
6. **The voice meter and decision pipeline share the same accepted blocks.** Malformed audio blocks do not update the meter, quiet counter or speech buffer.
7. **The fixed quiet threshold and eight-block pre-roll are constants in this implementation.** They are not configurable through Answer's constructor. Speech's subsequent segmentation/pause behavior is owned by the imported Speech class.

### Related tests inspected

The approval test source checks exact Allow/refusal parsing, rejection of longer/non-exact positive phrases, localized Korean allow phrase, suppression of speech that began before the approval question, meter behavior for exact/invalid audio block lengths, quiet period before an answer, and late Allow transcript suppression after close. It injects synthetic PCM blocks and a fake transcribe callback. The tests were inspected but not executed.

## 15. `app/controls/question.js`

### Responsibility

This file builds the visible approval question. It translates the action type, locally observed control, app name and exact text/shortcut into a title, details, refusal button and allow instructions. It does not decide whether the step is risky, collect an answer or dispatch an action.

### Code walkthrough

- `visible(text)` converts CR/LF line breaks to a visible return marker followed by a newline, tabs to a visible tab marker, and most Unicode control/format/line-separator characters to `[U+XXXX]`. It deliberately preserves a zero-width joiner when it is part of an Extended_Pictographic emoji sequence.
- `macKeys` maps shortcut tokens to macOS glyphs and labels (Command, Control, Option, Shift, Return, Delete, Forward Delete, Page Up/Down).
- `otherKeys` maps primary to Ctrl, meta to Win, and names Enter/Page Up/Page Down. Linux uses a copy with meta changed to Super.
- `keyNames(chord,platform)` splits a normalized chord on plus signs, maps known tokens and capitalizes unknown key tokens; Mac joins names by spaces, others by " + ".
- `verbs` supplies ordinary click title templates for click, double-click and right-click.
- `question(proposal,tr,options)` extracts the action, whether it is click-like, the observed item label/number/scope, app name, consequence kind, exact words and presentation preferences.
  - A nested `pressing()` describes the exact chord and app if available.
  - A nested `clicking()` describes the named control and app if available.
  - A nested `effect()` shows escaped typed text, the key/action description, the named control or (when the target cannot be named) a prompt to inspect the picture.
  - Browser type/select operations identify the named field/option; the exact text is later added to the details.
  - Payment, deletion, sending, command execution, move/rename, recording, copy-region, typing and pressing each have dedicated question titles and refusal labels.
  - Ordinary click variants use the observed item name; an unnamed item falls back to "Click here?" plus the explicit uncertainty message.
  - Browser agreement actions include the app and, when supplied, the item scope. Browser type/select actions include the exact text after escaping.
  - Voice instructions are enabled only when voice is true and hand is false. A physical-hand requirement explicitly says voice cannot approve; keyboard instructions are shown when a shortcut is available.
  - Returns `{title,details,no,yes,how,spoken,click}` for a caller to display.

### Findings

1. **The visible approval copy is grounded in local observation.** The function receives observed item/app/text/effect fields, and its introductory comment explicitly excludes the model's own explanation of its plan. This reduces reliance on the model's narrative when the person is deciding.
2. **Hidden text characters are rendered visibly.** Control/format characters and line breaks are represented rather than silently omitted. Emoji ZWJ sequences are preserved to keep valid emoji intact.
3. **Shortcut labels vary per operating system.** The same canonical chord is rendered with Command glyphs on macOS, Ctrl/Win on Windows, and Ctrl/Super on Linux.
4. **Hand-required questions suppress voice approval.** `spoken` is exactly `voice && !hand`; when hand is true, the instructions say voice cannot approve even if a voice feature is otherwise available.
5. **The display distinguishes risk categories.** Pay/delete/send/run/move have category-specific title and refusal label; recording explains video-only/no-sound save location; copy_region explains clipboard replacement.
6. **The browser path includes more context than native desktop.** It identifies item scope and app, and shows the exact selected/replaced text when applicable. Item numbering is included as a prefix.
7. **Name escaping is browser-specific in this code.** When `browser` is true, `item.name` is passed through `visible()`; otherwise the native item name is inserted directly. Verify upstream accessibility normalization if native item names can contain control characters.
8. **The action input is assumed to be validated.** `verbs[action]` is indexed for a named ordinary click; an unexpected action value can yield an undefined translation template. Normal command/action validation and the guard are expected to constrain this input.
9. **This module produces presentation data only.** It does not enforce that a physical button was clicked or that the speech phrase was truly spoken by the user; those responsibilities belong to the review UI, answer pipeline and higher-level guard.

### Related tests inspected

`test/approval.test.js` checks titles and details for send/pay/unknown actions, voice-vs-hand approval instructions, exact displayed message words, platform-specific Page Up/Page Down/Super key labels, hidden Unicode/line-break visibility and emoji preservation. These tests were read; they were not run.

## Batch conclusion

- Both sources are present under `implementations/01-opensky/source/app/controls/`.
- The actual helper/class logic and decision branches now have documentation comments.
- The corresponding approval test source was reviewed but not executed.
- No audio device, transcription provider, UI question, approval or desktop action was started.
- The next major file remains `app/controls/guard.js`, whose full source is much larger and whose full implementation must be read before it can be audited reliably.
