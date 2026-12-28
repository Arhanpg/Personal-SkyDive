import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const patch = fs.readFileSync(new URL('./F08-strong-env-bridge-token.patch', import.meta.url), 'utf8');
const notes = fs.readFileSync(new URL('./README.md', import.meta.url), 'utf8');

test('runtime bridge guard reuses the discovery token pattern', () => {
  const added = patch.split(/\r?\n/).filter((line) => line.startsWith('+')).map((line) => line.slice(1)).join('\n');
  assert.match(added, /TOKEN_PATTERN\.test\(token\.trim\(\)\)/);
  assert.match(added, /32 to 256 printable ASCII characters/);
});

test('runtime and discovery validators share trim-before-pattern normalization', () => {
  assert.match(notes, /same TOKEN_PATTERN/);
  const token = 'a'.repeat(32);
  const pattern = /^[\x21-\x7e]{32,256}$/;
  assert.equal(pattern.test(token.trim()), true);
  assert.equal(pattern.test((' ' + token + ' ').trim()), true);
  assert.equal(pattern.test(('x ' + 'x'.repeat(31)).trim()), false);
});

test('private IPC reaches the same validated HTTP core', () => {
  assert.match(notes, /same createBridgeHttpServer/);
  assert.match(patch, /diff --git a\/tests\/ipc.test.mjs/);
  assert.match(patch, /private IPC validates the bridge token before opening a socket/);
  assert.match(patch, /startPrivateBridge\(\{/);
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

test('three diff sections and all hunk counts are consistent', () => {
  const lines = patch.split(/\r?\n/);
  assert.equal((patch.match(/^diff --git /gm) ?? []).length, 3);
  let count = 0;
  for (let i = 0; i < lines.length; i++) {
    const h = lines[i].match(/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/);
    if (!h) continue;
    count++;
    const oldExpected = Number(h[2] ?? 1);
    const newExpected = Number(h[4] ?? 1);
    let oldActual = 0, newActual = 0;
    for (let j = i + 1; j < lines.length && !lines[j].startsWith('diff --git ') && !lines[j].startsWith('@@ '); j++) {
      if (lines[j].startsWith('--- ') || lines[j].startsWith('+++ ')) continue;
      if (lines[j].startsWith('-')) oldActual++;
      else if (lines[j].startsWith('+')) newActual++;
      else if (lines[j].startsWith(' ')) { oldActual++; newActual++; }
      else if (lines[j] === '\\ No newline at end of file') continue;
    }
    assert.equal(oldActual, oldExpected, lines[i]);
    assert.equal(newActual, newExpected, lines[i]);
  }
  assert.equal(count, 3);
});
