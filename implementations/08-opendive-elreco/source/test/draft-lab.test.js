/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: test/draft-lab.test.js
 * Role: Test, benchmark, mock or fixture supporting verification of project behavior.
 * Declarations: callables: read, collect, get
 * Imports/dependencies detected: node:test, node:assert/strict, node:fs, node:path, node:vm, parse5
 * Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { parse } = require("parse5");

test("the published draft lab distinguishes a stale badge, a lost reply and a duplicate", () => {
  const read = (name) =>
    fs.readFileSync(path.join(__dirname, "../docs", name), "utf8");
  const elements = new Map();
  function collect(node) {
    const id = node.attrs?.find((attr) => attr.name === "id");
    if (id) elements.set(id.value, {});
    for (const child of node.childNodes || []) collect(child);
  }
  collect(parse(read("guides/vibe-coding/index.html")));
  const get = (id) => elements.get(id);
  const lab = get("draft-lab");
  lab.querySelector = (selector) => get(selector.slice(1));
  vm.runInNewContext(read("draft-lab.js"), {
    document: { getElementById: get },
  });
  assert.equal(lab.hidden, false);
  const report = get("draft-report");
  const save = get("write-draft");
  const check = get("read-draft");
  const mode = get("failure");
  for (const [failure, badge, count] of [
    ["timeout", "Timed out", 1],
    ["stale", "Saved", 0],
    ["ok", "Saved", 1],
  ]) {
    mode.value = failure;
    mode.onchange();
    assert.equal(check.disabled, true);
    save.onclick();
    assert.equal(get("badge").textContent, badge);
    assert.equal(check.disabled, false);
    check.onclick();
    assert.ok(
      report.textContent.includes(
        "Revision " + (7 + count) + " · " + count + " write",
      ),
    );
    if (failure === "timeout") {
      save.onclick();
      check.onclick();
      assert.match(
        report.textContent,
        /Revision 9 · 2 writes. Duplicate write/,
      );
    }
    get("reset-draft").onclick();
    assert.match(report.textContent, /Revision 7/);
  }
});
