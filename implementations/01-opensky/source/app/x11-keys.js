/**
 * Temporary spare-key allocator for typing Unicode characters on X11.
 *
 * xdotool types keysyms, but its short-lived temporary mapping can be removed
 * before a busy app has looked up the key. This module preassigns uncommon
 * characters to unused physical keycodes, keeps those mappings in place while
 * text is sent, then restores only keys that still contain the mapping it set.
 */
const { setTimeout: pause } = require("node:timers/promises");
const { x11 } = require("./x11");

// xdotool lends one spare key to a character that isn't on the keyboard,
// presses it and takes it back at once. A busy app then looks up a key that no
// longer means anything, and the character is missing. So Opensky gives each of
// these characters a spare key before xdotool runs, and takes the keys back
// once the text is in. xdotool uses a key that already has the character.
/**
 * Convert a Unicode character into an X11 keysym.
 * Basic Latin keeps its scalar value; larger code points use the X11 Unicode
 * keysym encoding (0x01000000 + code point).
 */
const symbol = (character) => {
  const point = character.codePointAt(0);
  return point < 0x100 ? point : 0x1000000 + point;
};
// Some layouts name their letters in an older way, by script.
const scripts = [
  [0x4, 0x30a0, 0x30ff],
  [0x5, 0x600, 0x6ff],
  [0x6, 0x400, 0x4ff],
  [0x7, 0x370, 0x3ff],
  [0xc, 0x590, 0x5ff],
  [0xd, 0xe00, 0xe7f],
];
/**
 * Map characters to the legacy XKB script group used by some layouts.
 * This lets present() recognize characters supplied by a script group even
 * when the exact keysym is not directly present in the active keymap.
 */
const scriptOf = (character) => {
  const point = character.codePointAt(0);
  return scripts.find(([, from, to]) => point >= from && point <= to)?.[0];
};

/**
 * Query the X11 server's entire current keyboard mapping through the injected
 * x11 protocol connection. Returns keycode -> ordered keysym levels; the
 * caller uses the first symbol per level to find truly unused keycodes.
 */
async function layout(server) {
  const [first, last] = server.keys;
  const reply = await server.answer(
    Buffer.from([101, 0, 2, 0, first, last - first + 1, 0, 0]),
  );
  const each = reply[1];
  return new Map(
    Array.from({ length: last - first + 1 }, (_, key) => [
      first + key,
      Array.from({ length: each }, (_, i) =>
        reply.readUInt32LE(32 + (key * each + i) * 4),
      ),
    ]),
  );
}
// The same with Shift, so that Caps Lock can't change it.
/**
 * Change one spare keycode's base/Shift symbols on the X server.
 * The value is written into both levels so Caps Lock/Shift state cannot change
 * which temporary Unicode character xdotool resolves.
 */
function give(server, key, value) {
  const request = Buffer.from([100, 1, 4, 0, key, 2, 0, 0, ...Buffer.alloc(8)]);
  request.writeUInt32LE(value, 8);
  request.writeUInt32LE(value, 12);
  server.send(request);
}
// Answers once the server has done everything before it.
// X11 GetInputFocus is used as a protocol round-trip barrier for prior keymap changes.
const done = (server) => server.answer(Buffer.from([43, 0, 1, 0]));

/**
 * Create a serialized X11 text wrapper that allocates temporary keysyms.
 *
 * The Map tracks character -> keycode assignments. Before typing, layout()
 * checks the current keymap, removes assignments another app/user replaced,
 * and chooses unused keycodes while leaving one free for xdotool itself.
 * New assignments are synchronized and given a short settle period so the
 * target app can read the updated keymap before the first key event.
 *
 * The returned function calls the supplied type callback with a boolean that
 * reports whether it had to wait for keymap changes. It schedules takeBack()
 * one second after the last chunk and always schedules restoration in finally.
 */
function spareKeys({ settle = 20, rest = 1000, ...options } = {}) {
  const ask = x11(options);
  // Characters and their keys. The one used longest ago comes first.
  const given = new Map();
  let known, spare, timer;
  // A character is already typeable when its keysym or legacy script group exists.
  const present = (character) => {
    if (known.has(symbol(character))) return true;
    const script = scriptOf(character);
    return !!script && [...known].some((value) => value >> 8 === script);
  };
  /**
   * Snapshot the active X11 keymap and reconcile previous assignments.
   * If an allocated keycode no longer carries our symbol, forget that mapping
   * rather than overwriting a key that the person/layout changed.
   */
  async function look(server) {
    const keys = await layout(server);
    // One that got lost, such as when the keyboard changed, needs a new key.
    for (const [character, key] of given)
      if (keys.get(key)?.[0] !== symbol(character)) given.delete(character);
    const values = new Set([...keys.values()].flat());
    for (const character of given.keys()) values.delete(symbol(character));
    // Leave one for xdotool, for a text with more characters than this.
    spare = [...keys]
      .filter(([, held]) => held.every((value) => !value))
      .map(([key]) => key)
      .slice(1);
    known = values;
  }
  /**
   * Ensure every non-control character in text has a stable keysym.
   * Reuse the oldest mapping no longer needed by this text when spare keycodes
   * run out. If the X server cannot answer, clear the known-layout cache and
   * let the caller proceed through its ordinary xdotool typing fallback.
   */
  async function assign(text) {
    const wanted = new Set(text.match(/[^\x00-\x1f\x7f-\x9f]/gu));
    if (known && [...wanted].every(present)) return false;
    const added = await ask(async (server) => {
      if (!known) await look(server);
      let count = 0;
      for (const character of wanted) {
        if (present(character)) continue;
        let key = given.get(character);
        if (key === undefined) {
          key = spare.pop();
          if (key === undefined) {
            const old = [...given.keys()].find((c) => !wanted.has(c));
            if (old === undefined) break;
            key = given.get(old);
            given.delete(old);
          }
          give(server, key, symbol(character));
          count++;
        }
        given.delete(character);
        given.set(character, key);
      }
      if (count) await done(server);
      return count;
    });
    // Without an answer, xdotool does it alone.
    if (added === null) known = undefined;
    // Let the app read the new keys before the first one arrives.
    else if (added) await pause(settle);
    return added !== 0;
  }
  // Leave the app time to read the last one.
  // Delay restoration so the receiving app can finish resolving the final key event.
  function later() {
    clearTimeout(timer);
    timer = setTimeout(() => void takeBack(), rest);
    if (!given.size) timer.unref();
  }
  /**
   * Restore only keycodes that still contain the temporary keysym assigned by
   * Opensky. A person/layout change is left untouched; then clear local state
   * and synchronize the X server before a later request allocates new keys.
   */
  async function takeBack() {
    known = undefined;
    if (!given.size) return;
    await ask(async (server) => {
      // Somebody may have changed the keyboard since. Only take our own.
      const now = await layout(server);
      for (const [character, key] of given)
        if (now.get(key)?.[0] === symbol(character)) give(server, key, 0);
      given.clear();
      await done(server);
    });
  }
  // The keys stay until a moment after `type`. It hears whether there was a
  // wait before it, because the window can have changed since.
  return async (text, type) => {
    clearTimeout(timer);
    try {
      const waited = await assign(text);
      await type?.(waited);
    } finally {
      later();
    }
  };
}
module.exports = { spareKeys };
