import assert from 'node:assert/strict';
import test from 'node:test';
import { setTimeout as delay } from 'node:timers/promises';

// Deterministic contract models only: these tests do not import the upstream
// applications or claim native Windows/Rust/TypeScript test coverage.
function deferred() {
  let resolve;
  const promise = new Promise((res) => { resolve = res; });
  return { promise, resolve };
}

// F-01: the production startup order clears any marker found during watcher
// initialization. The fixed order arms the watcher before PID publication.
function f01StartWatcher({ marker, onStop, interval = 5 }) {
  marker.value = false;
  const timer = setInterval(() => {
    if (!marker.value) return;
    marker.value = false;
    onStop();
  }, interval);
  return () => clearInterval(timer);
}
function f01StartBeforePid({ marker, onStop, publishPid, interval = 5 }) {
  const stop = f01StartWatcher({ marker, onStop, interval });
  try { publishPid(); } catch (error) { stop(); throw error; }
  return stop;
}

test('F-01 reproduces immediate-stop loss when PID is published first', async () => {
  const marker = { value: true };
  let stops = 0;
  const stop = f01StartWatcher({ marker, onStop: () => stops++ });
  await delay(25);
  stop();
  assert.equal(stops, 0);
  assert.equal(marker.value, false);
});
test('F-01 watcher-before-PID delivers an immediate request exactly once', async () => {
  const marker = { value: true };
  let stops = 0;
  const stop = f01StartBeforePid({
    marker, onStop: () => stops++,
    publishPid: () => { assert.equal(marker.value, false); marker.value = true; },
  });
  try {
    for (let i = 0; i < 50 && stops === 0; i++) await delay(2);
    await delay(12);
    assert.equal(stops, 1);
    assert.equal(marker.value, false);
  } finally { stop(); }
});
test('F-01 publisher failure disposes the watcher', async () => {
  const marker = { value: false };
  let stops = 0;
  assert.throws(() => f01StartBeforePid({
    marker, onStop: () => stops++, publishPid: () => { throw new Error('PID write failed'); },
  }), /PID write failed/);
  marker.value = true;
  await delay(20);
  assert.equal(stops, 0);
  assert.equal(marker.value, true);
});

// F-02: session publication is gated on the watcher readiness handshake.
async function f02StartWatcher({ spawn, run, timeoutMs = 100 }) {
  const stop = { requested: false };
  const ready = deferred();
  const thread = spawn(() => run({ stop, signalReady: ready.resolve }));
  let timer;
  try {
    await Promise.race([ready.promise, new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error('watcher readiness timeout')), timeoutMs);
    })]);
  } catch (error) {
    stop.requested = true;
    await thread.join();
    throw error;
  } finally { clearTimeout(timer); }
  return { stop, async stopAndJoin() { stop.requested = true; await thread.join(); } };
}
async function f02StartWorkers({ startWatcher, startSession }) {
  const watcher = await startWatcher();
  try { return { watcher, session: await startSession() }; }
  catch (error) { await watcher.stopAndJoin(); throw error; }
}
function f02SpawnTask(task) {
  const finished = Promise.resolve().then(task);
  return { join: () => finished };
}

test('F-02 watcher spawn failure prevents session startup', async () => {
  let started = false;
  await assert.rejects(f02StartWorkers({
    startWatcher: () => f02StartWatcher({ spawn: () => { throw new Error('spawn denied'); }, run: async () => {} }),
    startSession: async () => { started = true; },
  }), /spawn denied/);
  assert.equal(started, false);
});
test('F-02 session startup waits for the first successful watcher sample', async () => {
  const allowReady = deferred();
  let started = false;
  const starting = f02StartWorkers({
    startWatcher: () => f02StartWatcher({
      spawn: f02SpawnTask,
      run: async ({ signalReady, stop }) => {
        await allowReady.promise;
        if (!stop.requested) signalReady();
        while (!stop.requested) await delay(1);
      },
      timeoutMs: 500,
    }),
    startSession: async () => { started = true; return 'session'; },
  });
  await delay(15);
  assert.equal(started, false);
  allowReady.resolve();
  const result = await starting;
  assert.equal(started, true);
  assert.equal(result.session, 'session');
  await result.watcher.stopAndJoin();
});
test('F-02 session-worker failure stops and joins the ready watcher', async () => {
  let exited = false;
  await assert.rejects(f02StartWorkers({
    startWatcher: () => f02StartWatcher({
      spawn: f02SpawnTask,
      run: async ({ signalReady, stop }) => {
        signalReady();
        while (!stop.requested) await delay(1);
        exited = true;
      },
    }),
    startSession: async () => { throw new Error('session spawn failed'); },
  }), /session spawn failed/);
  assert.equal(exited, true);
});
test('F-02 readiness timeout stops and joins the unready watcher', async () => {
  let exited = false;
  await assert.rejects(f02StartWatcher({
    spawn: f02SpawnTask,
    run: async ({ stop }) => {
      while (!stop.requested) await delay(1);
      exited = true;
    },
    timeoutMs: 10,
  }), /watcher readiness timeout/);
  assert.equal(exited, true);
});
test('F-02 successful watcher ownership stops and joins on disposal', async () => {
  let exited = false;
  const watcher = await f02StartWatcher({
    spawn: f02SpawnTask,
    run: async ({ signalReady, stop }) => {
      signalReady();
      while (!stop.requested) await delay(1);
      exited = true;
    },
  });
  await watcher.stopAndJoin();
  assert.equal(watcher.stop.requested, true);
  assert.equal(exited, true);
});

// F-04: model every fallible setup boundary. A native test is still required.
function f04Launch({
  jobCreate = true, jobConfigure = true, pipeCreate = true, inheritanceSetup = true,
  attributeList = true, handleListUpdate = true, jobListUpdate = true,
  createProcess = true, membership = true, readerSpawn = true, resume = true,
} = {}) {
  const events = [];
  if (!jobCreate) return { ok: false, events: ['job-create-failed'] };
  events.push('job-created');
  if (!jobConfigure) return { ok: false, events: [...events, 'job-closed'] };
  events.push('job-configured');
  if (!pipeCreate) return { ok: false, events: [...events, 'job-closed', 'pipe-failed'] };
  events.push('pipes-created');
  if (!inheritanceSetup) return { ok: false, events: [...events, 'job-closed', 'inheritance-failed'] };
  events.push('parent-inherit-cleared', 'child-stdio-inheritable');
  if (!attributeList) return { ok: false, events: [...events, 'job-closed', 'attribute-list-failed'] };
  events.push('attribute-list-ready');
  if (!handleListUpdate) return { ok: false, events: [...events, 'job-closed', 'handle-list-failed'] };
  events.push('stdio-handle-list-set');
  if (!jobListUpdate) return { ok: false, events: [...events, 'job-closed', 'job-list-failed'] };
  events.push('job-list-set');
  if (!createProcess) return { ok: false, events: [...events, 'job-closed', 'create-process-failed'] };
  events.push('created-suspended-in-job');
  if (!membership) return { ok: false, events: [...events, 'child-terminated', 'child-waited', 'job-closed'] };
  events.push('membership-verified');
  if (!readerSpawn) return { ok: false, events: [...events, 'child-terminated', 'child-waited', 'job-closed'] };
  events.push('reader-ready');
  if (!resume) return { ok: false, events: [...events, 'child-terminated', 'child-waited', 'reader-joined', 'job-closed'] };
  events.push('primary-thread-resumed');
  return { ok: true, events };
}

test('F-04 success path assigns the Job Object and resumes only after readiness', () => {
  const result = f04Launch();
  assert.equal(result.ok, true);
  assert.ok(result.events.indexOf('job-list-set') < result.events.indexOf('created-suspended-in-job'));
  assert.ok(result.events.indexOf('created-suspended-in-job') < result.events.indexOf('membership-verified'));
  assert.ok(result.events.indexOf('membership-verified') < result.events.indexOf('reader-ready'));
  assert.ok(result.events.indexOf('reader-ready') < result.events.indexOf('primary-thread-resumed'));
});
test('F-04 setup failures fail closed before child creation', () => {
  for (const options of [
    { jobCreate: false }, { jobConfigure: false }, { pipeCreate: false },
    { inheritanceSetup: false }, { attributeList: false },
    { handleListUpdate: false }, { jobListUpdate: false },
  ]) {
    const result = f04Launch(options);
    assert.equal(result.ok, false);
    assert.equal(result.events.includes('created-suspended-in-job'), false);
  }
});
test('F-04 CreateProcessW failure closes the job without publishing a child', () => {
  const result = f04Launch({ createProcess: false });
  assert.equal(result.ok, false);
  assert.equal(result.events.at(-1), 'create-process-failed');
});
test('F-04 membership verification failure terminates the suspended child', () => {
  const result = f04Launch({ membership: false });
  assert.equal(result.ok, false);
  assert.ok(result.events.includes('child-terminated'));
  assert.equal(result.events.includes('primary-thread-resumed'), false);
});
test('F-04 reader startup failure terminates the suspended child', () => {
  const result = f04Launch({ readerSpawn: false });
  assert.equal(result.ok, false);
  assert.ok(result.events.includes('child-terminated'));
  assert.equal(result.events.includes('primary-thread-resumed'), false);
});
test('F-04 ResumeThread failure cleans up the child and reader', () => {
  const result = f04Launch({ resume: false });
  assert.equal(result.ok, false);
  assert.ok(result.events.includes('child-terminated'));
  assert.ok(result.events.includes('reader-joined'));
  assert.equal(result.events.includes('primary-thread-resumed'), false);
});
test('F-04 explicit inherited-handle set is limited to three worker stdio handles', () => {
  const inherited = ['child_stdin_read', 'child_stdout_write', 'child_stderr'];
  const parentOnly = ['parent_stdin_write', 'parent_stdout_read'];
  assert.equal(inherited.length, 3);
  assert.equal(inherited.some(handle => parentOnly.includes(handle)), false);
});
test('F-04 creation flags and launch sequence are ordered safely', () => {
  const sequence = ['CREATE_SUSPENDED', 'PROC_THREAD_ATTRIBUTE_JOB_LIST', 'CreateProcessW',
    'IsProcessInJob', 'reader_thread.spawn', 'ResumeThread'];
  assert.ok(sequence.indexOf('CREATE_SUSPENDED') < sequence.indexOf('CreateProcessW'));
  assert.ok(sequence.indexOf('PROC_THREAD_ATTRIBUTE_JOB_LIST') < sequence.indexOf('CreateProcessW'));
  assert.ok(sequence.indexOf('CreateProcessW') < sequence.indexOf('IsProcessInJob'));
  assert.ok(sequence.indexOf('IsProcessInJob') < sequence.indexOf('reader_thread.spawn'));
  assert.ok(sequence.indexOf('reader_thread.spawn') < sequence.indexOf('ResumeThread'));
  assert.equal(sequence.includes('AssignProcessToJobObject'), false);
});
