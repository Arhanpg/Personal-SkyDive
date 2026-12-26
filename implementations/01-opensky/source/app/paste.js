/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/paste.js
 * Role: Clipboard-preserving paste transaction across the system clipboard and selection clipboard.
 * Declarations: raw, MARK, bookkeeping, LIMIT, prompt, save, owns, paste.
 * Imports/dependencies: node:crypto randomUUID and node:timers/promises; injected ClipboardItem, clipboard places and send callbacks.
 * Trust boundary: Before writing, it snapshots every non-bookkeeping format with bounded reads; it writes a unique ownership token, verifies that token before sending, and restores only clipboards that it still owns so a newer user copy is not overwritten.
 * Provenance: exact uploaded ZIP payload SHA-256 ef32a0bcc86ee74f988250c67fdad309abc95e590056df4b49c42dcf32e46dc1; upstream Git blob body d0f3731a9022f2ae76b37c7f518e4318c914d215 from saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e; raw ZIP Git blob parity independently confirmed.
 * Review: FILE_LEVEL_AUDIT_BATCH_75.md
 */
// Paste through the clipboard without losing what the person had there.
const { randomUUID } = require("node:crypto");
const { setTimeout: delay } = require("node:timers/promises");

const raw = (name) => `electron application/osclipboard;format="${name}"`;
const MARK = raw("application/x-opensky-paste");
// The desktop adds these to every copy. They aren't part of the contents.
const bookkeeping = new Set(
  ["TARGETS", "TIMESTAMP", "MULTIPLE", "SAVE_TARGETS"].map(raw),
);
const LIMIT = 1000;

// When the app that owns the clipboard hangs, Electron doesn't report an error.
// It waits for seconds and returns nothing, which looks like an empty clipboard.
async function prompt(read, limit) {
  const started = performance.now();
  const late = new AbortController();
  try {
    const value = await Promise.race([
      read(),
      delay(limit, null, { signal: late.signal }).then(() => {
        throw Error("Clipboard timed out");
      }),
    ]);
    if (performance.now() - started > limit) throw Error("Clipboard timed out");
    return value;
  } finally {
    late.abort();
  }
}

// Returns one record per clipboard item, or [] only if nothing was copied.
// Throws if any part can't be read, because then it can't be put back.
async function save(place, limit = LIMIT) {
  const records = [];
  for (const item of await prompt(() => place.read(), limit)) {
    const types = item.types.filter((type) => !bookkeeping.has(type));
    if (!types.length) {
      if (item.types.length) throw Error("Clipboard contents are unreadable");
      continue;
    }
    const record = {};
    let size = 0;
    for (const type of types) {
      record[type] = await prompt(() => item.getType(type), limit);
      size += record[type].size ?? 1;
    }
    if (!size) throw Error("Clipboard contents are unreadable");
    records.push(record);
  }
  return records;
}

// A newer copy, even of the same text, doesn't carry our mark.
async function owns(place, token, limit = LIMIT) {
  // Our own contents read back at once. A slow answer comes from another app.
  const items = await prompt(() => place.read(), limit);
  const marked = items.find((item) => item.types.includes(MARK));
  if (!marked) return false;
  const mark = await prompt(() => marked.getType(MARK), limit);
  return token === (await prompt(() => mark.text(), limit));
}

async function paste(
  text,
  { places, ClipboardItem, beforeSend, send, signal, limit },
) {
  let saved;
  signal?.throwIfAborted();
  try {
    saved = [];
    for (const place of places) {
      saved.push(await save(place, limit));
      signal?.throwIfAborted();
    }
  } catch {
    signal?.throwIfAborted();
    throw Error(
      "Couldn’t save your clipboard, so nothing was pasted. Copy something else and try again.",
    );
  }
  const token = randomUUID();
  let restored = true;
  try {
    for (const place of places) {
      signal?.throwIfAborted();
      await place.write([
        new ClipboardItem({
          "text/plain": text,
          [MARK]: new Blob([token]),
        }),
      ]);
    }
    signal?.throwIfAborted();
    await beforeSend?.();
    signal?.throwIfAborted();
    // Shift+Insert can use either selection. A new copy invalidates the
    // proposed paste even when its text happens to match.
    // Before sending, an unreadable clipboard must also cancel the paste.
    const held = await Promise.all(
      places.map((place) => owns(place, token, limit).catch(() => false)),
    );
    signal?.throwIfAborted();
    if (!held.every(Boolean))
      throw Error("Clipboard changed. Nothing was pasted.");
    await send();
  } finally {
    for (const [i, place] of places.entries())
      try {
        if (!(await owns(place, token, limit))) continue;
        if (saved[i].length)
          await place.write(
            saved[i].map((record) => new ClipboardItem(record)),
          );
        else await place.clear();
      } catch {
        restored = false;
      }
  }
  if (!restored) throw Error("Couldn’t put your clipboard back.");
}
module.exports = { paste, MARK };
