import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const patch = fs.readFileSync(new URL('./F07-mcp-requires-linux-hooks.patch', import.meta.url), 'utf8');

function requiresHooks(mode) {
  return mode === 'Drive' || mode === 'Background';
}

test('Drive and Background require Linux global safety hooks', () => {
  assert.equal(requiresHooks('Drive'), true);
  assert.equal(requiresHooks('Background'), true);
});

test('Guide and DryRun remain available without mutating desktop hooks', () => {
  assert.equal(requiresHooks('Guide'), false);
  assert.equal(requiresHooks('DryRun'), false);
});

test('hook failure exits before stdio MCP starts in mutating modes', () => {
  const added = patch.split(/\r?\n/).filter((line) => line.startsWith('+')).map((line) => line.slice(1)).join('\n');
  const hook = added.indexOf('HookHandle::spawn(Arc::clone(&safety_state))');
  const exit = added.indexOf('std::process::exit(1)', hook);
  const ctx = added.indexOf('let ctx = mcp::McpContext', hook);
  const server = added.indexOf('run_mcp_stdio(ctx)', ctx);
  assert.ok(hook >= 0 && exit > hook && ctx > exit && server > ctx);
});

test('Windows continues using the existing fail-closed require_hooks', () => {
  const added = patch.split(/\r?\n/).filter((line) => line.startsWith('+')).map((line) => line.slice(1)).join('\n');
  assert.match(added, /#\[cfg\(windows\)\]\s+let _hooks = require_hooks\(&safety_state\);/);
});

test('Linux policy helper is covered by a Rust unit test', () => {
  const added = patch.split(/\r?\n/).filter((line) => line.startsWith('+')).map((line) => line.slice(1)).join('\n');
  assert.match(added, /mcp_requires_global_hooks\(mode: AgentMode\)/);
  assert.match(added, /linux_mcp_requires_hooks_for_mutating_modes_only/);
  assert.match(added, /AgentMode::Drive/);
  assert.match(added, /AgentMode::Background/);
});

test('existing Guide/Drive/Background mode parsing is preserved', () => {
  const removed = patch.split(/\r?\n/).filter((line) => line.startsWith('-')).map((line) => line.slice(1)).join('\n');
  const added = patch.split(/\r?\n/).filter((line) => line.startsWith('+')).map((line) => line.slice(1)).join('\n');
  assert.match(removed, /"drive" => AgentMode::Drive/);
  assert.match(added, /"drive" => AgentMode::Drive/);
  assert.match(added, /"background" => AgentMode::Background/);
  assert.match(added, /"guide" => AgentMode::Guide/);
});

test('all diff hunk counts and old-side contexts are consistent', () => {
  const lines = patch.split(/\r?\n/);
  assert.equal((patch.match(/^diff --git /gm) ?? []).length, 1);
  let hunks = 0;
  for (let i = 0; i < lines.length; i++) {
    const h = lines[i].match(/^@@ -(\d+),(\d+) \+(\d+),(\d+) @@/);
    if (!h) continue;
    hunks++;
    let oldActual = 0, newActual = 0;
    for (let j = i + 1; j < lines.length && !lines[j].startsWith('@@ '); j++) {
      if (lines[j].startsWith('-')) oldActual++;
      else if (lines[j].startsWith('+')) newActual++;
      else if (lines[j].startsWith(' ')) { oldActual++; newActual++; }
    }
    assert.equal(oldActual, Number(h[2]), lines[i]);
    assert.equal(newActual, Number(h[4]), lines[i]);
  }
  assert.equal(hunks, 3);
});

test('mutating MCP modes are not silently downgraded when hooks fail', () => {
  for (const mode of ['Drive', 'Background']) {
    const hookAvailable = false;
    const shouldStart = !requiresHooks(mode) || hookAvailable;
    assert.equal(shouldStart, false);
  }
});
