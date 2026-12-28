/**
 * Standalone semantic harness for Personal-SkyDive finding F-01.
 *
 * This models the upstream watcher/PID publication contract; it does not
 * import or execute BOT-HARI-01/opendive TypeScript. Run with:
 *   node --test stop-request-order.test.mjs
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const markerPath = (directory) => path.join(directory, "stop.request");

function requestStop(directory, pid) {
  fs.writeFileSync(markerPath(directory), String(pid), "utf8");
}

function watchStopRequests(directory, onStop, intervalMs = 10) {
  const marker = markerPath(directory);
  // This cleanup is safe for stale requests only before the current PID is
  // published to the external CLI.
  fs.rmSync(marker, { force: true });
  const timer = setInterval(() => {
    if (!fs.existsSync(marker)) return;
    fs.rmSync(marker, { force: true });
    onStop();
  }, intervalMs);
  timer.unref?.();
  return () => clearInterval(timer);
}

function watchStopRequestsBeforePidPublication(
  directory,
  onStop,
  publishPidFile,
  intervalMs = 10,
) {
  const stopWatching = watchStopRequests(directory, onStop, intervalMs);
  try {
    publishPidFile();
  } catch (error) {
    stopWatching();
    throw error;
  }
  return stopWatching;
}

function temporaryDirectory(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "skydive-f01-"));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  return directory;
}

async function waitFor(predicate, timeoutMs = 1_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (predicate()) return;
    await delay(5);
  }
  throw new Error("condition not met within " + timeoutMs + "ms");
}

test("F-01 reproduction: publish PID then start watcher loses an immediate stop", async (t) => {
  const directory = temporaryDirectory(t);
  const marker = markerPath(directory);
  const pidFile = path.join(directory, "opendive.pid");
  let stopCount = 0;

  // Simulate a CLI request in the gap after PID publication and before watcher init.
  fs.writeFileSync(pidFile, String(process.pid), "utf8");
  requestStop(directory, process.pid);
  const stopWatching = watchStopRequests(directory, () => stopCount++, 10);
  try {
    await delay(50);
    assert.equal(stopCount, 0, "startup cleanup deletes the newly written request");
    assert.equal(fs.existsSync(marker), false, "the marker disappears before polling");
  } finally {
    stopWatching();
  }
});

test("F-01 proposed ordering: an immediate post-publication stop is delivered once", async (t) => {
  const directory = temporaryDirectory(t);
  const marker = markerPath(directory);
  const pidFile = path.join(directory, "opendive.pid");
  fs.writeFileSync(marker, "stale", "utf8");
  let stopCount = 0;

  const stopWatching = watchStopRequestsBeforePidPublication(
    directory,
    () => stopCount++,
    () => {
      assert.equal(fs.existsSync(marker), false, "stale marker is cleared before PID publish");
      fs.writeFileSync(pidFile, String(process.pid), "utf8");
      requestStop(directory, process.pid);
    },
    10,
  );
  try {
    await waitFor(() => stopCount === 1);
    await delay(30);
    assert.equal(stopCount, 1, "one marker causes one stop callback");
    assert.equal(fs.existsSync(marker), false, "the delivered marker is consumed");
  } finally {
    stopWatching();
  }
});

test("F-01 cleanup: a PID publication failure closes the watcher", async (t) => {
  const directory = temporaryDirectory(t);
  const marker = markerPath(directory);
  let stopCount = 0;

  assert.throws(
    () =>
      watchStopRequestsBeforePidPublication(
        directory,
        () => stopCount++,
        () => {
          throw new Error("simulated PID publication failure");
        },
        10,
      ),
    /simulated PID publication failure/,
  );

  // A leaked polling interval would consume this marker after failed publication.
  requestStop(directory, process.pid);
  await delay(50);
  assert.equal(stopCount, 0, "no callback runs after failed publication");
  assert.equal(fs.existsSync(marker), true, "the marker remains unconsumed");
});
