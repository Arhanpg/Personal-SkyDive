import assert from 'node:assert/strict';
import net from 'node:net';
import test from 'node:test';

// Independent deterministic models for F-03 and F-08. These tests do not
// compile ZeroDrag's Rust url crate or start Valen's HTTP/IPC services.
function isLoopbackHttpUrl(raw) {
  let parsed;
  try { parsed = new URL(raw); } catch { return false; }
  if (parsed.protocol !== 'http:') return false;
  const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '').replace(/\.$/, '');
  if (host === 'localhost' || host.endsWith('.localhost')) return true;
  const family = net.isIP(host);
  if (family === 4) return host.split('.')[0] === '127';
  if (family === 6) return host === '::1';
  return false;
}

test('F-03 accepts canonical localhost and localhost-namespace HTTP endpoints', () => {
  for (const value of [
    'http://localhost:8080/v1', 'http://LOCALHOST', 'http://localhost.:8080',
    'http://api.localhost:8000', 'http://agent.dev.localhost',
  ]) assert.equal(isLoopbackHttpUrl(value), true, value);
});
test('F-03 accepts IPv4 loopback across the entire 127/8 block', () => {
  for (const value of ['http://127.0.0.1', 'http://127.0.0.2', 'http://127.255.255.255']) {
    assert.equal(isLoopbackHttpUrl(value), true, value);
  }
});
test('F-03 accepts IPv6 loopback literal', () => {
  assert.equal(isLoopbackHttpUrl('http://[::1]:8080'), true);
});
test('F-03 rejects remote hosts with loopback-looking prefixes', () => {
  for (const value of [
    'http://localhost.attacker.example', 'http://127.0.0.1.attacker.example',
    'http://localhostevil', 'http://127.0.0.1.example',
  ]) assert.equal(isLoopbackHttpUrl(value), false, value);
});
test('F-03 parses userinfo separately from the destination host', () => {
  assert.equal(isLoopbackHttpUrl('http://attacker.example@localhost'), true);
  assert.equal(isLoopbackHttpUrl('http://localhost@attacker.example'), false);
  assert.equal(isLoopbackHttpUrl('http://127.0.0.1@attacker.example'), false);
});
test('F-03 fails closed for HTTPS, non-HTTP schemes and private LAN addresses', () => {
  for (const value of [
    'https://localhost', 'https://127.0.0.1', 'ftp://localhost',
    'file:///tmp/model', 'http://192.168.1.10', 'http://10.0.0.2',
  ]) assert.equal(isLoopbackHttpUrl(value), false, value);
});
test('F-03 fails closed for malformed and relative URLs', () => {
  for (const value of ['not a URL', '/v1/chat', 'http://[:::1]', 'http://']) {
    assert.equal(isLoopbackHttpUrl(value), false, value);
  }
});
test('F-03 does not classify IPv4-mapped IPv6 as native IPv6 loopback', () => {
  assert.equal(isLoopbackHttpUrl('http://[::ffff:127.0.0.1]'), false);
});
test('F-03 proxy-bypass state is recalculated when switching base URLs', () => {
  const clientFor = (baseUrl) => ({ noProxy: isLoopbackHttpUrl(baseUrl) });
  let client = clientFor('http://localhost:8000');
  assert.equal(client.noProxy, true);
  client = clientFor('https://api.example.com');
  assert.equal(client.noProxy, false);
  client = clientFor('http://127.0.0.1:9000');
  assert.equal(client.noProxy, true);
});
test('F-03 both provider paths use the same classification helper (contract model)', () => {
  const isGeminiLoopback = isLoopbackHttpUrl;
  const isAnthropicLoopback = isLoopbackHttpUrl;
  for (const input of ['http://localhost', 'http://localhost.attacker.test', 'https://localhost']) {
    assert.equal(isGeminiLoopback(input), isAnthropicLoopback(input), input);
  }
});

const TOKEN_PATTERN = /^[\x21-\x7e]{32,256}$/;
function acceptsBridgeToken(token) {
  return typeof token === 'string' && TOKEN_PATTERN.test(token.trim());
}

test('F-08 rejects missing, blank and short tokens', () => {
  for (const value of [undefined, null, '', 'short', 'x'.repeat(31)]) {
    assert.equal(acceptsBridgeToken(value), false);
  }
});
test('F-08 accepts exactly the documented minimum and maximum token lengths', () => {
  assert.equal(acceptsBridgeToken('a'.repeat(32)), true);
  assert.equal(acceptsBridgeToken('b'.repeat(256)), true);
});
test('F-08 rejects tokens longer than the maximum', () => {
  assert.equal(acceptsBridgeToken('x'.repeat(257)), false);
});
test('F-08 rejects embedded spaces, tabs, newlines and control characters', () => {
  for (const value of [
    'x '.repeat(16), 'x\t' + 'x'.repeat(31), 'x\n' + 'x'.repeat(31),
    'x\x7f' + 'x'.repeat(30), 'é' + 'x'.repeat(31),
  ]) assert.equal(acceptsBridgeToken(value), false);
});
test('F-08 intentionally trims leading/trailing whitespace like discovery validation', () => {
  const token = 'a'.repeat(32);
  assert.equal(acceptsBridgeToken(' ' + token + ' '), true);
  assert.equal(acceptsBridgeToken('\n' + token + '\t'), true);
});
test('F-08 shared core rejects weak credentials before a listener is created (model)', () => {
  let listenerCreated = false;
  const startPrivateBridgeModel = (token) => {
    if (!acceptsBridgeToken(token)) throw new Error('Bridge token must be 32 to 256 printable ASCII characters');
    listenerCreated = true;
  };
  assert.throws(() => startPrivateBridgeModel('short'), /32 to 256/);
  assert.equal(listenerCreated, false);
  startPrivateBridgeModel('a'.repeat(32));
  assert.equal(listenerCreated, true);
});
test('F-08 HTTP and private IPC use the same shared token-policy function (model)', () => {
  const token = 'z'.repeat(40);
  const validateHttp = acceptsBridgeToken;
  const validatePrivateIpc = acceptsBridgeToken;
  assert.equal(validateHttp(token), validatePrivateIpc(token));
  assert.equal(validateHttp('short'), validatePrivateIpc('short'));
});
test('F-08 private transport keeps session validation separate from token strength', () => {
  const validSession = /^[A-Za-z0-9_-]{16,128}$/;
  assert.equal(validSession.test('a'.repeat(16)), true);
  assert.equal(validSession.test('short'), false);
  assert.equal(acceptsBridgeToken('t'.repeat(32)), true);
});
