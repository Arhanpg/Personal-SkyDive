import assert from 'node:assert/strict';
import fs from 'node:fs';
import net from 'node:net';
import test from 'node:test';

const patchPath = new URL('./F03-parsed-loopback-url.patch', import.meta.url);
const patch = fs.readFileSync(patchPath, 'utf8');

function isLoopbackHttpUrl(raw) {
  let parsed;
  try {
    parsed = new URL(raw);
  } catch {
    return false;
  }
  if (parsed.protocol !== 'http:') return false;
  const host = parsed.hostname.replace(/^\[|\]$/g, '').replace(/\.$/, '');
  if (host === 'localhost' || host.endsWith('.localhost')) return true;
  const family = net.isIP(host);
  if (family === 4) return host.startsWith('127.');
  if (family === 6) return host === '::1';
  return false;
}

test('accepts canonical local HTTP endpoints', () => {
  for (const value of [
    'http://localhost:8080/v1',
    'http://LOCALHOST',
    'http://localhost.:8080',
    'http://api.localhost:8000',
    'http://127.0.0.1:8000',
    'http://127.0.0.2',
    'http://[::1]:8000',
    'http://attacker.example@localhost',
  ]) assert.equal(isLoopbackHttpUrl(value), true, value);
});

test('rejects remote hosts that merely begin with loopback-looking text', () => {
  for (const value of [
    'http://localhost.attacker.example',
    'http://127.0.0.1.attacker.example',
    'http://localhostevil',
  ]) assert.equal(isLoopbackHttpUrl(value), false, value);
});

test('parses userinfo separately from the destination host', () => {
  assert.equal(isLoopbackHttpUrl('http://localhost@attacker.example'), false);
  assert.equal(isLoopbackHttpUrl('http://127.0.0.1@attacker.example'), false);
  assert.equal(isLoopbackHttpUrl('http://attacker.example@localhost'), true);
});

test('restricts the proxy bypass classification to HTTP loopback only', () => {
  for (const value of [
    'https://localhost',
    'https://127.0.0.1',
    'http://192.168.1.10',
    'file:///tmp/model',
    'not a URL',
    'http://[:::1]',
  ]) assert.equal(isLoopbackHttpUrl(value), false, value);
});

test('checks every unified-diff hunk line count', () => {
  const lines = patch.split(/\r?\n/);
  let headers = 0;
  for (let i = 0; i < lines.length; i++) {
    const match = lines[i].match(/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/);
    if (!match) continue;
    headers++;
    const oldExpected = Number(match[2] ?? 1);
    const newExpected = Number(match[4] ?? 1);
    let oldActual = 0;
    let newActual = 0;
    for (let j = i + 1; j < lines.length && !lines[j].startsWith('@@ ') && !lines[j].startsWith('diff --git '); j++) {
      const line = lines[j];
      if (line.startsWith('--- ') || line.startsWith('+++ ')) continue;
      if (line.startsWith(' ')) { oldActual++; newActual++; }
      else if (line.startsWith('-')) oldActual++;
      else if (line.startsWith('+')) newActual++;
      else if (line === '\\ No newline at end of file') continue;
    }
    assert.equal(oldActual, oldExpected, `old-side count for hunk ${lines[i]}`);
    assert.equal(newActual, newExpected, `new-side count for hunk ${lines[i]}`);
  }
  assert.equal(headers, 8, 'expected eight patch hunks');
});

test('shared helper and its table test are in the same lib.rs diff section', () => {
  const section = patch.split('diff --git a/crates/zerodrag-llm/src/lib.rs')[1].split('diff --git ')[0];
  assert.match(section, /pub\(crate\) fn is_loopback_http_url/);
  assert.match(section, /@@ -233,4 \+258,38 @@/);
  assert.match(section, /mod loopback_url_tests/);
});

test('patch consolidates both providers and rebuilds clients on every base-URL change', () => {
  assert.match(patch, /pub\(crate\) fn is_loopback_http_url/);
  assert.match(patch, /crate::is_loopback_http_url\(url\)/);
  assert.equal((patch.match(/if let Ok\(http\) = build_(?:gemini|anthropic)_http/g) ?? []).length, 2);
  assert.match(patch, /url = "2"/);
  assert.match(patch, /"url",/);
});
