/**
 * Captures the human's short spoken response to an active approval question.
 *
 * Speech audio is locally chunked/gated here, transcribed through an injected
 * callback, then matched against the exact allow/refuse vocabulary. This module
 * does not decide which action is risky or show the question UI.
 */
// Hears “Allow” or the other button while a question is open. Speech becomes
// text on this computer, even when a live model was listening before.
const { Speech } = require("../speech");
const { measureAudio } = require("../wave");
const { spokenStop } = require("../languages");

/**
 * Normalize an approval phrase for exact matching.
 * NFKC handles compatibility forms; punctuation/spacing is collapsed and
 * apostrophes are removed so phrases like "don't" match the fixed refusal list.
 */
const bare = (text) =>
  String(text)
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ")
    .trim();
const refusals = ["no", "cancel", "stop", "dont", "no thanks", "dont do it"];

// “Allow” counts only as the whole sentence. Saying no is easier on purpose.
/**
 * Interpret one completed transcript as allow, refuse or no decision.
 * Refusal phrases and the shared spokenStop() vocabulary win first; approval
 * requires the entire normalized utterance to equal the configured yes word or
 * the literal "allow". Partial/ambiguous sentences return null.
 */
function spokenAnswer(text, { yes, no }) {
  const said = bare(text);
  if (!said) return null;
  if ([bare(no), ...refusals].includes(said) || spokenStop(text)) return false;
  return said === bare(yes) || said === "allow" ? true : null;
}

/**
 * Audio gate for a spoken approval question.
 *
 * It ignores the audio already in progress when the prompt appeared until
 * eight quiet 20-ms blocks have arrived. Afterwards the Speech helper batches
 * short audio, passes a transcript to transcribe(), and invokes answer() only
 * for a definitive yes/no result. AbortController prevents late transcripts
 * from answering after the prompt is closed.
 */
class Answer {
  /**
   * Configure one prompt's speech listener.
   * rate/words identify the accepted audio format and response vocabulary;
   * transcribe and answer are injected so provider/local speech is selected by
   * the caller. level is an optional callback for the approval meter.
   */
  constructor({ rate, words, transcribe, answer, level }) {
    this.controller = new AbortController();
    // Whatever was being said when the question appeared isn't an answer to it.
    this.quiet = 0;
    const { signal } = this.controller;
    this.level = level;
    this.speech = new Speech(
      () => {},
      async (audio) => {
        const text = await transcribe(audio, signal).catch(() => "");
        if (signal.aborted) return;
        const result = spokenAnswer(text, words);
        if (result !== null) answer(result);
      },
      undefined,
      rate,
    );
    // A short approval answer keeps its own 360 ms pause.
    this.speech.pauseBlocks = 18;
  }
  /**
   * Accept one full Speech-sized audio block and update the voice meter.
   * Invalid lengths/types are ignored. Loudness resets the pre-question quiet
   * counter; after eight quiet blocks, the audio is forwarded to Speech.push().
   */
  audio(bytes) {
    if (this.controller.signal.aborted) return;
    // Only the same complete 20 ms blocks that Speech accepts can count
    // toward the quiet period or update the meter.
    if (bytes?.byteLength !== this.speech.rate / 25) return;
    if (!(bytes instanceof ArrayBuffer) && !ArrayBuffer.isView(bytes)) return;
    const data = Buffer.from(
      bytes.buffer ?? bytes,
      bytes.byteOffset,
      bytes.byteLength,
    );
    const { mean, level } = measureAudio(data);
    this.level?.(level);
    if (this.controller.signal.aborted) return;
    if (this.quiet < 8) {
      this.quiet = mean < 380 ** 2 ? this.quiet + 1 : 0;
      return;
    }
    this.speech.push(data);
  }
  /**
   * Abort future/late transcription results and reset the underlying Speech
   * pipeline so buffered audio cannot answer a later question.
   */
  close() {
    this.controller.abort();
    this.speech.reset();
  }
}
module.exports = { Answer, spokenAnswer };
