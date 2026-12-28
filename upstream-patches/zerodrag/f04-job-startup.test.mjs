import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const patch = fs.readFileSync(new URL('./F04-job-object-fail-closed.patch', import.meta.url), 'utf8');

// Fault-injection model of the proposed startup contract, not the Windows Rust code.
function startup({
  jobCreate = true,
  jobConfigure = true,
  childSpawn = true,
  assign = true,
  stdin = true,
  stdout = true,
  readerSpawn = true,
} = {}) {
  const trace = [];
  if (!jobCreate) return { ok: false, trace: ['job-create-error'] };
  trace.push('job-created');
  if (!jobConfigure) return { ok: false, trace: [...trace, 'job-close'] };
  trace.push('job-configured');
  if (!childSpawn) return { ok: false, trace: [...trace, 'job-close', 'spawn-error'] };
  trace.push('child-spawned');
  const cleanup = (why) => ({ ok: false, trace: [...trace, why, 'child-kill', 'child-wait', 'job-close'] });
  if (!assign) return cleanup('assignment-error');
  trace.push('child-assigned');
  if (!stdin) return cleanup('stdin-error');
  trace.push('stdin-acquired');
  if (!stdout) return cleanup('stdout-error');
  trace.push('stdout-acquired');
  if (!readerSpawn) return cleanup('reader-spawn-error');
  trace.push('reader-started', 'startup-guard-disarmed');
  return { ok: true, trace };
}

test('Job Object creation/configuration failures prevent child startup', () => {
  const create = startup({ jobCreate: false });
  assert.equal(create.ok, false);
  assert.equal(create.trace.includes('child-spawned'), false);
  const configure = startup({ jobConfigure: false });
  assert.equal(configure.ok, false);
  assert.equal(configure.trace.at(-1), 'job-close');
  assert.equal(configure.trace.includes('child-spawned'), false);
});

test('child spawn failure closes the already-created Job Object', () => {
  const result = startup({ childSpawn: false });
  assert.equal(result.ok, false);
  assert.equal(result.trace.at(-2), 'job-close');
});

test('assignment failure kills and waits for the child before job release', () => {
  const result = startup({ assign: false });
  assert.equal(result.ok, false);
  assert.deepEqual(result.trace.slice(-3), ['child-kill', 'child-wait', 'job-close']);
});

test('missing child pipes fail startup and trigger cleanup', () => {
  for (const options of [{ stdin: false }, { stdout: false }]) {
    const result = startup(options);
    assert.equal(result.ok, false);
    assert.deepEqual(result.trace.slice(-3), ['child-kill', 'child-wait', 'job-close']);
  }
});

test('reader-thread creation failure fails startup and cleans up child plus job', () => {
  const result = startup({ readerSpawn: false });
  assert.equal(result.ok, false);
  assert.deepEqual(result.trace.slice(-3), ['child-kill', 'child-wait', 'job-close']);
});

test('success requires assignment, pipes and reader startup before guard transfer', () => {
  const result = startup();
  assert.equal(result.ok, true);
  assert.ok(result.trace.indexOf('job-configured') < result.trace.indexOf('child-spawned'));
  assert.ok(result.trace.indexOf('child-assigned') < result.trace.indexOf('reader-started'));
  assert.equal(result.trace.at(-1), 'startup-guard-disarmed');
});

test('patch has one file header and consistent unified-diff hunk counts', () => {
  const lines = patch.split(/\r?\n/);
  assert.equal((patch.match(/^diff --git /gm) ?? []).length, 1);
  assert.equal((patch.match(/^--- a\//gm) ?? []).length, 1);
  assert.equal((patch.match(/^\+\+\+ b\//gm) ?? []).length, 1);
  let count = 0;
  for (let i = 0; i < lines.length; i++) {
    const header = lines[i].match(/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/);
    if (!header) continue;
    count++;
    const oldExpected = header[2] === undefined ? 1 : Number(header[2]);
    const newExpected = header[4] === undefined ? 1 : Number(header[4]);
    let oldActual = 0;
    let newActual = 0;
    for (let j = i + 1; j < lines.length && !lines[j].startsWith('@@ ') && !lines[j].startsWith('diff --git '); j++) {
      const line = lines[j];
      if (line.startsWith(' ')) { oldActual++; newActual++; }
      else if (line.startsWith('-')) oldActual++;
      else if (line.startsWith('+')) newActual++;
      else if (line === '\\ No newline at end of file') continue;
    }
    assert.equal(oldActual, oldExpected, 'old-side hunk count: ' + lines[i]);
    assert.equal(newActual, newExpected, 'new-side hunk count: ' + lines[i]);
  }
  assert.equal(count, 6, 'expected six focused hunks');
});

test('proposal surfaces the residual suspended-start race and fail-closed paths', () => {
  assert.match(patch, /AssignProcessToJobObject failed/);
  assert.match(patch, /failed to spawn UIA reader thread/);
  assert.match(patch, /create_kill_on_close_job\(\)\?/);
  assert.match(patch, /ChildStartupGuard/);
  assert.match(patch, /Command::spawn starts the child before assignment/);
  assert.match(patch, /CREATE_SUSPENDED/);
  assert.match(patch, /reader_thread.is_finished\(\)/);
});
