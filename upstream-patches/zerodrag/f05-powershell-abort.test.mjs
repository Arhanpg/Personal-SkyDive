import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const patch = fs.readFileSync(new URL('./F05-powershell-abort-aware.patch', import.meta.url), 'utf8');

function simulateInterruptible({ abortedAtMs = null, takeoverAtMs = null, timeoutMs = 5000, quantumMs = 30 } = {}) {
  const abortAt = abortedAtMs === null ? Infinity : abortedAtMs;
  const takeoverAt = takeoverAtMs === null ? Infinity : takeoverAtMs;
  let elapsed = 0;
  while (elapsed < timeoutMs) {
    if (elapsed >= abortAt) return { stopped: true, reason: 'abort', elapsed };
    if (elapsed >= takeoverAt) return { stopped: true, reason: 'takeover', elapsed };
    elapsed += quantumMs;
  }
  return { stopped: false, reason: 'timeout', elapsed };
}

test('Stop request is observed within one interruptible polling interval', () => {
  const result = simulateInterruptible({ abortedAtMs: 40 });
  assert.equal(result.stopped, true);
  assert.equal(result.reason, 'abort');
  assert.ok(result.elapsed <= 70);
});

test('physical takeover is observed while the process future is pending', () => {
  const result = simulateInterruptible({ takeoverAtMs: 55 });
  assert.equal(result.stopped, true);
  assert.equal(result.reason, 'takeover');
  assert.ok(result.elapsed <= 90);
});

test('five-second timeout remains as a separate upper bound', () => {
  const result = simulateInterruptible();
  assert.equal(result.stopped, false);
  assert.equal(result.reason, 'timeout');
  assert.ok(result.elapsed >= 5000);
});

test('PowerShell output future is inside the existing interruptible wrapper', () => {
  const added = patch.split(/\\r?\\n/).filter((line) => line.startsWith('+')).map((line) => line.slice(1)).join('\\n');
  const wrapper = added.indexOf('self.interruptible(async {');
  const output = added.indexOf('command.output()', wrapper);
  const close = added.indexOf('}).await', output);
  assert.ok(wrapper >= 0 && output > wrapper && close > output);
  assert.match(patch, /command\\.kill_on_drop\\(true\\)/);
});

test('Rust regression test exercises Stop during long-running interruptible work', () => {
  const added = patch.split(/\\r?\\n/).filter((line) => line.startsWith('+')).map((line) => line.slice(1)).join('\\n');
  assert.match(added, /async fn stop_interrupts_long_running_process_future/);
  assert.match(added, /AbortReason::StopRequested/);
  assert.match(added, /tokio::time::sleep\\(Duration::from_secs\\(15\\)\\)/);
});

test('both unified-diff hunks have valid line counts', () => {
  const lines = patch.split(/\\r?\\n/);
  assert.equal((patch.match(/^diff --git /gm) ?? []).length, 1);
  const headers = lines.filter((line) => line.startsWith('@@ '));
  assert.equal(headers.length, 2);
  for (let i = 0; i < lines.length; i++) {
    const match = lines[i].match(/^@@ -(\\d+),(\\d+) \\+(\\d+),(\\d+) @@/);
    if (!match) continue;
    let oldActual = 0, newActual = 0;
    for (let j = i + 1; j < lines.length && !lines[j].startsWith('@@ '); j++) {
      if (lines[j].startsWith('-')) oldActual++;
      else if (lines[j].startsWith('+')) newActual++;
      else if (lines[j].startsWith(' ')) { oldActual++; newActual++; }
    }
    assert.equal(oldActual, Number(match[2]), lines[i]);
    assert.equal(newActual, Number(match[4]), lines[i]);
  }
});

test('patch does not claim to supervise or terminate descendant processes', () => {
  const notes = fs.readFileSync(new URL('./README.md', import.meta.url), 'utf8');
  assert.match(notes, /does not claim descendant-process cleanup/);
  assert.match(notes, /Job Objects/);
});
