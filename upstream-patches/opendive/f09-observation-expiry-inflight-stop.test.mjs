import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const patch = fs.readFileSync(new URL('./F09-observation-expiry-inflight-stop.patch', import.meta.url), 'utf8');

test('observation expiry is tested with a deterministic 30000ms timer', () => {
  assert.match(patch, /delay === 30000/);
  assert.match(patch, /scheduled\[0\]\.delay, 30000/);
  assert.match(patch, /scheduled\[0\]\.fire\(\)/);
});
test('expiry invalidates the previous UUID before desktop_act', () => {
  assert.match(patch, /an observation expires at exactly 30 seconds/);
  assert.match(patch, /assert\.ok\(result\.isError\)/);
  assert.match(patch, /assert\.deepEqual\(calls, \["share", "stop"\]\)/);
});
test('Stop during an in-flight desktop action prevents replay', () => {
  assert.match(patch, /Stop during desktop_act prevents a late success/);
  assert.match(patch, /await call\("stop"\)/);
  assert.match(patch, /const retry = await call\("desktop_act"/);
  assert.match(patch, /assert\.deepEqual\(attempted, \[step\]\)/);
});
test('disconnect calls the stop/close lifecycle while a desktop action is pending', () => {
  assert.match(patch, /disconnect during desktop_act stops and closes/);
  assert.match(patch, /await client\.close\(\)/);
  assert.match(patch, /assert\.deepEqual\(calls, \["share", "stop", "close"\]\)/);
});
test('the combined test patch has valid hunk counts', () => {
  const lines = patch.split(/\r?\n/);
  const hunks = lines.filter(line => line.startsWith('@@ '));
  assert.equal(hunks.length, 1);
  const h = hunks[0].match(/^@@ -(\d+),(\d+) \+(\d+),(\d+) @@/);
  assert.ok(h);
  const start = lines.indexOf(hunks[0]) + 1;
  let old = 0, added = 0;
  for (let i = start; i < lines.length && !lines[i].startsWith('diff --git '); i++) {
    if (lines[i].startsWith(' ') || lines[i].startsWith('-')) old++;
    if (lines[i].startsWith(' ') || lines[i].startsWith('+')) added++;
  }
  assert.equal(old, Number(h[2]));
  assert.equal(added, Number(h[4]));
});
