/**
 * Read-only X11 inactivity sampler using the MIT-SCREEN-SAVER extension.
 * It asks only for the server's idle duration; it does not subscribe to raw
 * key/mouse events or inspect the content of any input.
 */
const { x11 } = require("./x11");

// Asks the X server how many milliseconds ago anyone last used the mouse or
// keyboard. Electron only tells whole seconds. The server says nothing about
// which key or where, and Opensky asks for nothing else on this connection.
/**
 * Negotiate the MIT-SCREEN-SAVER extension and build one QueryInfo request
 * against the server's root window. Missing extension support is an explicit
 * failure so the caller can fall back to another activity signal.
 */
async function saver(server) {
  const extension = Buffer.from("MIT-SCREEN-SAVER"),
    find = Buffer.alloc(8);
  find[0] = 98;
  find.writeUInt16LE(2 + extension.length / 4, 2);
  find.writeUInt16LE(extension.length, 4);
  const known = await server.answer(Buffer.concat([find, extension]));
  if (!known[8]) throw Error("The X server can't tell.");
  const query = Buffer.from([known[9], 1, 2, 0, 0, 0, 0, 0]);
  query.writeUInt32LE(server.root, 4);
  return query;
}
/**
 * Create a lazy idle-time reader. The extension/query packet is cached for the
 * active X11 connection; each call returns the server-reported idle milliseconds.
 * If the local X11 transport cannot answer within its timeout, the result is null.
 */
function x11Idle(options) {
  const ask = x11(options);
  return () =>
    ask(async (server) => {
      server.saver ??= await saver(server);
      return (await server.answer(server.saver)).readUInt32LE(16);
    });
}
module.exports = { x11Idle };
