/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: tests/voiceSound.test.ts
 * Role: Test, benchmark, mock or fixture supporting verification of project behavior.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: vitest, ../src/ui/voiceSound
 * Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

import { beforeEach, describe, expect, it } from "vitest";
import { loadVoiceSound, saveVoiceSound } from "../src/ui/voiceSound";

describe("the speaker button's saved choice", () => {
  let kept: Map<string, string>;
  const storage = { getItem: (key: string) => kept.get(key) ?? null, setItem: (key: string, value: string) => void kept.set(key, value) };
  beforeEach(() => void (kept = new Map()));

  it("is on before anybody chose", () => expect(loadVoiceSound(storage)).toBe(true));

  it("comes back as it was left", () => {
    for (const on of [false, true]) {
      saveVoiceSound(storage, on);
      expect(loadVoiceSound(storage)).toBe(on);
    }
  });
});
