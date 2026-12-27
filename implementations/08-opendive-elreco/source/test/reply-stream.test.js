/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: test/reply-stream.test.js
 * Role: Test, benchmark, mock or fixture supporting verification of project behavior.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: node:test, node:assert/strict, ../app/reply-stream
 * Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

const test = require("node:test");
const assert = require("node:assert/strict");
const replyStream = require("../app/reply-stream");

test("emit the first preview now, coalesce bursts and never overwrite a final answer", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const output = [];
  const stream = replyStream((...args) => output.push(args));
  stream.preview("A");
  for (let i = 1; i <= 200; i++) stream.preview("A" + i);
  assert.deepEqual(output, [["previewReply", "A"]]);
  t.mock.timers.tick(40);
  assert.deepEqual(output.at(-1), ["previewReply", "A200"]);
  stream.preview("stale");
  stream.status("Finished.");
  t.mock.timers.tick(200);
  assert.deepEqual(output.at(-1), ["status", "Finished."]);
  assert.equal(output.length, 3);
  stream.preview("next");
  stream.preview("discard");
  stream.cancel();
  t.mock.timers.tick(100);
  assert.deepEqual(output.at(-1), ["previewReply", "next"]);
});
