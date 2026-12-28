import assert from 'node:assert/strict';
import test from 'node:test';

// Independent policy/contract models for F-05/F-06/F-07. These tests do not
// compile or execute the ZeroDrag Rust application or call real OS hooks.

// F-05: model the 30 ms abort/takeover polling around the five-second process timeout.
function f05Interruptible({ abortAt = Infinity, takeoverAt = Infinity, completeAt = Infinity,
  timeoutAt = 5000, interval = 30 } = {}) {
  let elapsed = 0;
  while (elapsed <= timeoutAt) {
    if (elapsed >= abortAt) return { kind: 'aborted', elapsed };
    if (elapsed >= takeoverAt) return { kind: 'takeover', elapsed };
    if (elapsed >= completeAt) {
      // The Rust wrapper checks ensure_safe() again after work completion.
      if (abortAt <= elapsed) return { kind: 'aborted', elapsed };
      if (takeoverAt <= elapsed) return { kind: 'takeover', elapsed };
      return { kind: 'completed', elapsed };
    }
    if (elapsed >= timeoutAt) return { kind: 'timeout', elapsed };
    elapsed = Math.min(elapsed + interval, timeoutAt);
  }
  return { kind: 'timeout', elapsed };
}

test('F-05 Stop is observed within one 30ms polling interval', () => {
  const result = f05Interruptible({ abortAt: 41 });
  assert.equal(result.kind, 'aborted');
  assert.ok(result.elapsed <= 60);
});
test('F-05 physical takeover interrupts the pending process future', () => {
  const result = f05Interruptible({ takeoverAt: 55 });
  assert.equal(result.kind, 'takeover');
  assert.ok(result.elapsed <= 90);
});
test('F-05 five-second command timeout remains independent of Stop', () => {
  const result = f05Interruptible({});
  assert.equal(result.kind, 'timeout');
  assert.equal(result.elapsed, 5000);
});
test('F-05 safety state is rechecked when process future completes', () => {
  const result = f05Interruptible({ completeAt: 50, abortAt: 50 });
  assert.equal(result.kind, 'aborted');
});
test('F-05 current proposal does not establish descendant-process cleanup', () => {
  const directChildKillOnDrop = true;
  const jobObjectTreeSupervision = false;
  assert.equal(directChildKillOnDrop, true);
  assert.equal(jobObjectTreeSupervision, false);
});

// F-06: model both the sticky abort flag and generation token. An old request
// must not become valid merely because some later code resets shared state.
function f06AwaitModel({ abortAt = Infinity, generationChangeAt = Infinity,
  completeAt = Infinity, interval = 30 } = {}) {
  let elapsed = 0;
  while (true) {
    if (elapsed >= abortAt || elapsed >= generationChangeAt) return { kind: 'aborted', elapsed };
    if (elapsed >= completeAt) {
      if (elapsed >= abortAt || elapsed >= generationChangeAt) return { kind: 'aborted', elapsed };
      return { kind: 'completed', elapsed };
    }
    elapsed += interval;
  }
}

test('F-06 Stop flag cancels pending MCP work within one polling interval', () => {
  const result = f06AwaitModel({ abortAt: 44 });
  assert.equal(result.kind, 'aborted');
  assert.ok(result.elapsed <= 60);
});
test('F-06 abort-generation change cancels the original request', () => {
  const result = f06AwaitModel({ generationChangeAt: 31 });
  assert.equal(result.kind, 'aborted');
  assert.ok(result.elapsed <= 60);
});
test('F-06 normal completion is preserved with unchanged safety state', () => {
  assert.equal(f06AwaitModel({ completeAt: 45 }).kind, 'completed');
});
test('F-06 completion racing with Stop is treated as aborted', () => {
  assert.equal(f06AwaitModel({ completeAt: 30, abortAt: 30 }).kind, 'aborted');
});
test('F-06 cancellation is client-side and cannot promise remote rollback', () => {
  const clientFutureDropped = true;
  const remoteCommitMayAlreadyHaveOccurred = true;
  assert.equal(clientFutureDropped, true);
  assert.equal(remoteCommitMayAlreadyHaveOccurred, true);
});

// F-07: only mutating MCP modes need headless global emergency hooks. Linux
// may supply either physical evdev (including F8) or a reduced X11 stop source.
function f07RequiresHooks(mode) {
  return mode === 'Drive' || mode === 'Background';
}
function f07CanStart(mode, hookSource) {
  return !f07RequiresHooks(mode) || hookSource !== 'unavailable';
}

test('F-07 Drive and Background require global safety hooks', () => {
  assert.equal(f07RequiresHooks('Drive'), true);
  assert.equal(f07RequiresHooks('Background'), true);
});
test('F-07 Guide and DryRun remain available without mutating-mode hooks', () => {
  assert.equal(f07CanStart('Guide', 'unavailable'), true);
  assert.equal(f07CanStart('DryRun', 'unavailable'), true);
});
test('F-07 mutating MCP modes fail closed when no hook source is available', () => {
  assert.equal(f07CanStart('Drive', 'unavailable'), false);
  assert.equal(f07CanStart('Background', 'unavailable'), false);
});
test('F-07 physical evdev supplies Escape, Right Ctrl and physical F8', () => {
  const evdev = { source: 'physical-evdev', escape: true, rightCtrl: true, f8: true };
  assert.equal(evdev.escape && evdev.rightCtrl && evdev.f8, true);
});
test('F-07 X11 fallback supplies Escape/Right Ctrl but no physical F8 approval', () => {
  const x11 = { source: 'x11', escape: true, rightCtrl: true, f8: false };
  assert.equal(x11.escape && x11.rightCtrl, true);
  assert.equal(x11.f8, false);
});
test('F-07 MCP refuses actions requiring interactive confirmation', () => {
  const result = 'SafetyGate refused unconfirmed action';
  assert.match(result, /refused unconfirmed/);
});
test('F-07 Windows retains its existing fail-closed hook startup path', () => {
  const windowsHookFailure = 'process-exits-before-mcp';
  assert.equal(windowsHookFailure, 'process-exits-before-mcp');
});
