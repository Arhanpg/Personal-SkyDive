import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { setTimeout as delay } from 'node:timers/promises';

function deferred() {
  let resolve;
  const promise = new Promise((res) => { resolve = res; });
  return { promise, resolve };
}

async function startEscapeWatcher({ spawn, run, readyTimeoutMs = 100 }) {
  const stop = { requested: false };
  const ready = deferred();
  const thread = spawn(() => run({ stop, signalReady: ready.resolve }));
  let timer;
  try {
    await Promise.race([
      ready.promise,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('watcher readiness timeout')), readyTimeoutMs);
      }),
    ]);
  } catch (error) {
    stop.requested = true;
    await thread.join();
    throw error;
  } finally {
    clearTimeout(timer);
  }
  return {
    stop,
    async stopAndJoin() {
      stop.requested = true;
      await thread.join();
    },
  };
}

async function startWorkers({ startWatcher, startSession }) {
  const watcher = await startWatcher();
  try {
    const session = await startSession();
    return { watcher, session };
  } catch (error) {
    await watcher.stopAndJoin();
    throw error;
  }
}

function spawnTask(task) {
  const finished = Promise.resolve().then(task);
  return { join: () => finished };
}

test('watcher spawn failure prevents session worker startup', async () => {
  let sessionStarted = false;
  await assert.rejects(
    startWorkers({
      startWatcher: async () => startEscapeWatcher({
        spawn: () => { throw new Error('injected watcher spawn failure'); },
        run: async () => {},
      }),
      startSession: async () => { sessionStarted = true; },
    }),
    /injected watcher spawn failure/,
  );
  assert.equal(sessionStarted, false);
});

test('session startup waits until the watcher reports its first successful poll', async () => {
  const allowReady = deferred();
  let sessionStarted = false;
  const starting = startWorkers({
    startWatcher: () => startEscapeWatcher({
      spawn: spawnTask,
      run: async ({ signalReady, stop }) => {
        await allowReady.promise;
        if (!stop.requested) signalReady();
        while (!stop.requested) await delay(1);
      },
      readyTimeoutMs: 500,
    }),
    startSession: async () => { sessionStarted = true; return 'session'; },
  });
  await delay(15);
  assert.equal(sessionStarted, false);
  allowReady.resolve();
  const started = await starting;
  assert.equal(sessionStarted, true);
  assert.equal(started.session, 'session');
  await started.watcher.stopAndJoin();
});

test('session worker spawn failure stops and joins an already-ready watcher', async () => {
  let watcherExited = false;
  await assert.rejects(
    startWorkers({
      startWatcher: () => startEscapeWatcher({
        spawn: spawnTask,
        run: async ({ signalReady, stop }) => {
          signalReady();
          while (!stop.requested) await delay(1);
          watcherExited = true;
        },
      }),
      startSession: async () => { throw new Error('injected session spawn failure'); },
    }),
    /injected session spawn failure/,
  );
  assert.equal(watcherExited, true);
});

test('readiness timeout requests stop and waits for the watcher to exit', async () => {
  let watcherExited = false;
  await assert.rejects(
    startEscapeWatcher({
      spawn: spawnTask,
      run: async ({ stop }) => {
        while (!stop.requested) await delay(1);
        watcherExited = true;
      },
      readyTimeoutMs: 10,
    }),
    /watcher readiness timeout/,
  );
  assert.equal(watcherExited, true);
});

test('successful watcher ownership stops and joins on handle disposal', async () => {
  let watcherExited = false;
  const watcher = await startEscapeWatcher({
    spawn: spawnTask,
    run: async ({ signalReady, stop }) => {
      signalReady();
      while (!stop.requested) await delay(1);
      watcherExited = true;
    },
  });
  await watcher.stopAndJoin();
  assert.equal(watcher.stop.requested, true);
  assert.equal(watcherExited, true);
});

const localPatchUrl = new URL('./F02-escape-watcher-failure.patch', import.meta.url);

test('review patch contains the readiness gate, checked startup, and four Rust tests', { skip: !existsSync(localPatchUrl) }, () => {
  const patch = readFileSync(localPatchUrl, 'utf8');
  const additions = patch.split(/\r?\n/).filter(line => line.startsWith('+')).map(line => line.slice(1)).join('\n');
  assert.match(additions, /pub fn spawn_worker\(app: AppHandle\) -> std::io::Result<SessionHandle>/);
  assert.match(additions, /recv_timeout\(ready_timeout\)/);
  assert.match(additions, /spawn_worker\(handle\.clone\(\)\)\?/);
  assert.match(additions, /_escape_watcher: escape_watcher/);
  assert.match(additions, /fn escape_watcher_thread_creation_failure_prevents_session_start/);
  assert.match(additions, /fn session_start_waits_until_escape_watcher_reports_ready/);
  assert.match(additions, /fn session_thread_creation_failure_stops_and_joins_escape_watcher/);
  assert.match(additions, /fn readiness_timeout_stops_and_joins_the_unready_watcher/);
  assert.doesNotMatch(additions, /let _ = std::thread::Builder::new\(\)/);
});

test('unified-diff hunk line counts are internally consistent', { skip: !existsSync(localPatchUrl) }, () => {
  const patch = readFileSync(localPatchUrl, 'utf8');
  const lines = patch.split(/\r?\n/);
  for (let i = 0; i < lines.length; i += 1) {
    const match = /^@@ -(\d+),(\d+) \+(\d+),(\d+) @@/.exec(lines[i]);
    if (!match) continue;
    let oldCount = 0;
    let newCount = 0;
    for (let j = i + 1; j < lines.length && !lines[j].startsWith('@@ ') && !lines[j].startsWith('diff --git '); j += 1) {
      if (lines[j].startsWith(' ') || lines[j].startsWith('-')) oldCount += 1;
      if (lines[j].startsWith(' ') || lines[j].startsWith('+')) newCount += 1;
    }
    assert.equal(oldCount, Number(match[2]), `old hunk count at line ${i + 1}`);
    assert.equal(newCount, Number(match[4]), `new hunk count at line ${i + 1}`);
  }
});
