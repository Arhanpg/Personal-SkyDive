/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: tests/dictationWait.test.ts
 * Role: Test, benchmark, mock or fixture supporting verification of project behavior.
 * Declarations: types/classes: Engine
 * Imports/dependencies detected: vitest, ../src/core/protocol, ../src/ui/controller, ../src/ui/voice
 * Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { AgentCommand } from "../src/core/protocol";
import { Controller } from "../src/ui/controller";
import { VoiceLink, WebSpeechSource } from "../src/ui/voice";

const REST = "delete the second note";

let engine: Engine;
class Engine {
  onstart: (() => void) | null = null;
  onaudiostart: (() => void) | null = null;
  onresult: ((event: unknown) => void) | null = null;
  onerror: ((event: { error: string }) => void) | null = null;
  onend: (() => void) | null = null;
  starts = 0;
  constructor() {
    engine = this;
  }
  start(): void {
    this.starts++;
  }
  stop(): void {}
  listens(): void {
    this.onstart?.();
    this.onaudiostart?.();
  }
  hears(text: string, isFinal: boolean): void {
    this.onresult?.({ resultIndex: 0, results: [{ isFinal, 0: { transcript: text } }] });
  }
  fails(): void {
    this.onerror?.({ error: "network" });
    this.onend?.();
  }
}

let sent: AgentCommand[];
let voice: VoiceLink;
let bar: Controller;
/** What ran, once the quiet that ends a sentence is over. */
const ran = (): string[] => {
  vi.advanceTimersByTime(1500);
  return sent.flatMap((line) => (line.type === "start" ? [line.text] : []));
};
/** The first wait is over and the recogniser listens again. */
const listensAgain = (): void => {
  vi.advanceTimersByTime(1000);
  engine.listens();
};

beforeEach(() => {
  vi.useFakeTimers();
  sent = [];
  voice = new VoiceLink(new WebSpeechSource({ SpeechRecognition: Engine }, "en-US"), {
    heard: (text) => bar.hear(text), sound: () => bar.awaitQuiet(), submit: (text) => bar.handle({ type: "submit", text }),
  });
  bar = new Controller({
    transport: { send: (command) => void sent.push(command), onEvent: () => () => {} },
    render: (state) => voice.update(state), dictationHears: () => voice.hearing,
    clock: () => 0, newTaskId: () => "t1", openPane: () => {},
  });
  bar.handle({ type: "open" });
  engine.listens();
});
afterEach(() => {
  bar.dispose();
  vi.useRealTimers();
});

it.each<[string, () => void]>([
  ["nothing was heard before the wait", () => engine.fails()],
  ["the wait cut a sentence", () => { engine.hears("do not", false); engine.fails(); engine.listens(); engine.fails(); }],
  ["the person erased its first words in the wait", () => {
    engine.hears("do not", false); engine.fails(); engine.listens(); engine.fails();
    bar.handle({ type: "typed", text: "" });
  }],
])("the first sentence after a wait stays in the box with a note, and the next one runs: %s", (_, breaks) => {
  breaks();
  listensAgain();
  engine.hears(REST, true);
  expect([ran(), bar.current.draft]).toEqual([[], REST]);
  expect(voice.held).toBe(`Heard “${REST}”. Dictation did not listen just before, so its start may be missing. Say it again, or press Run if it is all there.`);
  engine.hears("open the first note", true);
  expect(ran()).toEqual(["open the first note"]);
});

it("a sentence runs as ever once the person turned the mic off and on in the wait", () => {
  engine.fails();
  bar.handle({ type: "toggleMic" });
  bar.handle({ type: "toggleMic" });
  engine.listens();
  engine.hears("open the first note", true);
  expect(ran()).toEqual(["open the first note"]);
});

it("Cloud voice turned on in a wait takes the microphone at once, as nobody listens", () => {
  engine.hears("do not", false);
  engine.fails();
  engine.listens();
  engine.fails();
  bar.handle({ type: "toggleLiveVoice", provider: "gemini" });
  expect(sent.filter((line) => line.type === "set_live_voice")).toMatchObject([{ on: true }]);
});

it("Cloud voice that waits for quiet takes the microphone once dictation fails", () => {
  bar.handle({ type: "toggleLiveVoice", provider: "gemini" });
  expect(sent).toEqual([]);
  engine.fails();
  expect(sent).toMatchObject([{ type: "set_live_voice", on: true }]);
});

it("silence leaves the microphone with dictation, and an error gives it to a waiting Cloud voice before the run has ended", () => {
  bar.handle({ type: "toggleLiveVoice", provider: "gemini" });
  engine.onerror?.({ error: "no-speech" });
  expect(sent).toEqual([]);
  engine.onerror?.({ error: "aborted" });
  expect(sent).toMatchObject([{ type: "set_live_voice", on: true }]);
});
