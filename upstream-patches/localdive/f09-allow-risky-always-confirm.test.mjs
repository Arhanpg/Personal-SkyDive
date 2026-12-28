import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const patch = fs.readFileSync(new URL('./F09-allow-risky-always-confirm.patch', import.meta.url), 'utf8');

test('F-09 regression invokes MCP with allow_risky enabled', () => {
  assert.match(patch, /create_server\(allow_risky=True\)/);
});
test('F-09 regression exercises both password and payment actions', () => {
  assert.match(patch, /"target": "Password"/);
  assert.match(patch, /"target": "Pay \$12"/);
  assert.match(patch, /"synthetic-password"/);
});
test('F-09 regression asserts both actions are refused with no dispatch', () => {
  assert.match(patch, /assert not typed\["ok"\] and typed\["code"\] == "needs_user"/);
  assert.match(patch, /assert not paid\["ok"\] and paid\["code"\] == "needs_user"/);
  assert.match(patch, /assert password\.value == ""/);
  assert.match(patch, /assert payments == \[\]/);
  assert.match(patch, /assert desk\.input\(\) == \[\]/);
});
test('F-09 patch hunk counts are consistent', () => {
  const h = patch.match(/^@@ -(\d+),(\d+) \+(\d+),(\d+) @@/m);
  assert.ok(h);
  const lines = patch.slice(patch.indexOf(h[0]) + h[0].length).split(/\r?\n/);
  let old = 0, added = 0;
  for (const line of lines) {
    if (line.startsWith('diff --git ')) break;
    if (line.startsWith(' ') || line.startsWith('-')) old++;
    if (line.startsWith(' ') || line.startsWith('+')) added++;
  }
  assert.equal(old, Number(h[2]));
  assert.equal(added, Number(h[4]));
});
