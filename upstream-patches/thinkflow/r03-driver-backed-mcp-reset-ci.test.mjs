import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const patch = fs.readFileSync(new URL('./R03-driver-backed-mcp-reset-ci.patch', import.meta.url), 'utf8');

function parseHunks(source) {
  const lines = source.split(/\r?\n/);
  const hunks = [];
  for (let i = 0; i < lines.length; i++) {
    const match = lines[i].match(/^@@ -(\d+),(\d+) \+(\d+),(\d+) @@/);
    if (!match) continue;
    let oldCount = 0;
    let newCount = 0;
    for (let j = i + 1; j < lines.length && !lines[j].startsWith('diff --git '); j++) {
      const line = lines[j];
      if (line.startsWith('@@ ')) break;
      if (line.startsWith(' ') || line.startsWith('-')) oldCount++;
      if (line.startsWith(' ') || line.startsWith('+')) newCount++;
    }
    hunks.push({ oldExpected: Number(match[2]), newExpected: Number(match[4]), oldCount, newCount });
  }
  return hunks;
}

test('R03 installs the pinned computer-use driver before running the integration test', () => {
  const setup = patch.indexOf('scripts/setup-agent.sh "$RUNNER_TEMP/computer-use"');
  const testStep = patch.indexOf('Run driver-backed MCP cut, pause and stop tests');
  assert.ok(setup >= 0 && testStep > setup);
  assert.match(patch, /bridge\/\.venv\/bin\/python -c "import computer_use_agent\.connection"/);
});

test('R03 invokes the existing MCP integration test through the same installed venv', () => {
  assert.match(patch, /bridge\/\.venv\/bin\/python -m pytest -q -rs bridge\/tests\/test_code_loop_mcp\.py/);
  assert.match(patch, /test_a_cut_call_stops_clicking_in_the_server/);
  assert.match(patch, /test_a_pause_stops_clicking_in_the_server/);
  assert.match(patch, /test_a_stop_stops_clicking_in_the_server/);
});

test('R03 routes changes to the optional integration test into linux-remote-start CI', () => {
  assert.match(patch, /"bridge\/tests\/test_code_loop_mcp\.py", "scripts\/setup-agent\.sh"/);
});

test('R03 patch contains two structurally valid source hunks', () => {
  const hunks = parseHunks(patch);
  assert.equal(hunks.length, 2);
  for (const hunk of hunks) {
    assert.equal(hunk.oldCount, hunk.oldExpected);
    assert.equal(hunk.newCount, hunk.newExpected);
  }
});

test('R03 does not claim that a failed-reset Act overlap has been proven safe', () => {
  assert.match(patch, /test_code_loop_mcp\.py/);
  assert.doesNotMatch(patch, /test_a_run_that_may_click_still_runs/);
});
