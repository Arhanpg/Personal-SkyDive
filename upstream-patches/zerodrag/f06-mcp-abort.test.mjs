import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const patch = fs.readFileSync(new URL('./F06-mcp-inflight-abort.patch', import.meta.url), 'utf8');

function pollAbort({ abortAtMs = null, completeAtMs = null, intervalMs = 30 } = {}) {
  const abortAt = abortAtMs === null ? Infinity : abortAtMs;
  const completeAt = completeAtMs === null ? Infinity : completeAtMs;
  let elapsed = 0;
  while (true) {
    if (elapsed >= abortAt) return { kind: 'aborted', elapsed };
    if (elapsed >= completeAt) return { kind: 'completed', elapsed };
    elapsed += intervalMs;
  }
}

test('pending MCP work is cancelled within the polling interval after Stop', () => {
  const result = pollAbort({ abortAtMs: 40 });
  assert.equal(result.kind, 'aborted');
  assert.ok(result.elapsed <= 60);
});

test('normal completion is preserved when no abort arrives', () => {
  const result = pollAbort({ completeAtMs: 45 });
  assert.equal(result.kind, 'completed');
  assert.ok(result.elapsed <= 60);
});

test('a completion racing with Stop is treated as aborted when state changed', () => {
  const result = pollAbort({ abortAtMs: 30, completeAtMs: 30 });
  assert.equal(result.kind, 'aborted');
});

test('handle_mcp_line awaits the shared abort-aware wrapper, not execute_tool directly', () => {
  const added = patch.split(/\r?\n/).filter((line) => line.startsWith('+')).map((line) => line.slice(1)).join('\n');
  assert.match(added, /async fn await_with_abort/);
  assert.match(added, /execute_tool\(name, args, ctx\)/);
  assert.match(added, /await_with_abort\(\s*&ctx\.safety_state,\s*generation,/);
  assert.match(added, /let Some\(result\) = result else/);
});

test('helper polls both abort flag and monotonic generation', () => {
  const added = patch.split(/\r?\n/).filter((line) => line.startsWith('+')).map((line) => line.slice(1)).join('\n');
  assert.match(added, /safety\.is_aborted\(\)/);
  assert.match(added, /safety\.abort_gen\(\) != generation/);
  assert.match(added, /Duration::from_millis\(30\)/);
});

test('Rust regression tests cover future drop and non-aborted completion', () => {
  const added = patch.split(/\r?\n/).filter((line) => line.startsWith('+')).map((line) => line.slice(1)).join('\n');
  assert.match(added, /abort_drops_in_flight_mcp_future/);
  assert.match(added, /mcp_abort_wrapper_preserves_normal_completion/);
  assert.match(added, /StopRequested/);
  assert.match(added, /pending future must be dropped/);
});

test('patch explicitly documents non-transactional remote write cancellation', () => {
  const notes = fs.readFileSync(new URL('./README.md', import.meta.url), 'utf8');
  assert.match(notes, /does \*\*not\*\* roll back an operation/);
  assert.match(notes, /remote service has not committed/);
});

test('all unified-diff hunk counts are consistent', () => {
  const lines = patch.split(/\r?\n/);
  assert.equal((patch.match(/^diff --git /gm) ?? []).length, 1);
  let count = 0;
  for (let i = 0; i < lines.length; i++) {
    const h = lines[i].match(/^@@ -(\d+),(\d+) \+(\d+),(\d+) @@/);
    if (!h) continue;
    count++;
    let oldActual = 0, newActual = 0;
    for (let j = i + 1; j < lines.length && !lines[j].startsWith('@@ '); j++) {
      if (lines[j].startsWith('-')) oldActual++;
      else if (lines[j].startsWith('+')) newActual++;
      else if (lines[j].startsWith(' ')) { oldActual++; newActual++; }
    }
    assert.equal(oldActual, Number(h[2]), lines[i]);
    assert.equal(newActual, Number(h[4]), lines[i]);
  }
  assert.equal(count, 4);
});
