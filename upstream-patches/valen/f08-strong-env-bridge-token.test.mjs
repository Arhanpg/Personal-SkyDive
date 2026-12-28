import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const patch = fs.readFileSync(new URL('./F08-strong-env-bridge-token.patch', import.meta.url), 'utf8');

test('runtime bridge guard reuses the discovery token pattern', () => {
  const added = patch.split(/\r?\n/).filter((line) => line.startsWith('+')).map((line) => line.slice(1)).join('\n');
  assert.match(added, /TOKEN_PATTERN\.test\(token\.trim\(\)\)/);
  assert.match(added, /32 to 256 printable ASCII characters/);
});

test('private IPC reaches the same validated HTTP core', () => {
  const notes = fs.readFileSync(new URL('./README.md', import.meta.url), 'utf8');
  assert.match(notes, /same runtime accepts a one-character/);
  assert.match(notes, /startPrivateBridge\(\) for the newer private IPC transport/);
});

test('upstream regression test covers weak environment values and token bounds', () => {
  const testHunk = patch.slice(patch.indexOf('diff --git a/tests/bridge.test.mjs'));
  assert.match(testHunk, /bridge rejects weak environment tokens/);
  assert.match(testHunk, /SKYDIVE_MCP_TOKEN: 'short'/);
  assert.match(testHunk, /'x'\.repeat\(31\)/);
  assert.match(testHunk, /'x'\.repeat\(257\)/);
  assert.match(testHunk, /'a'\.repeat\(32\)/);
  assert.match(testHunk, /'b'\.repeat\(256\)/);
});

test('both diff sections and hunk counts are consistent', () => {
  const lines = patch.split(/\r?\n/);
  assert.equal((patch.match(/^diff --git /gm) ?? []).length, 2);
  let count = 0;
  for (let i = 0; i < lines.length; i++) {
    const h = lines[i].match(/^@@ -(\d+),(\d+) \+(\d+),(\d+) @@/);
    if (!h) continue;
    count++;
    let oldActual = 0, newActual = 0;
    for (let j = i + 1; j < lines.length && !lines[j].startsWith('diff --git ') && !lines[j].startsWith('@@ '); j++) {
      if (lines[j].startsWith('-')) oldActual++;
      else if (lines[j].startsWith('+')) newActual++;
      else if (lines[j].startsWith(' ')) { oldActual++; newActual++; }
    }
    assert.equal(oldActual, Number(h[2]), lines[i]);
    assert.equal(newActual, Number(h[4]), lines[i]);
  }
  assert.equal(count, 2);
});
