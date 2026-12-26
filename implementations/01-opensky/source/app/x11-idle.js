/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/x11-idle.js
 * Role: Read-only XScreenSaver extension query for local X11 idle milliseconds.
 * Declarations: saver, x11Idle.
 * Imports/dependencies: ./x11 local Unix-domain X-server transport and Node Buffer.
 * Trust boundary: Queries only the local X server through app/x11.js; returns the idle duration but no key pressed or cursor coordinates. Invalid display/auth/query or timeout results become null.
 * Provenance: exact uploaded ZIP payload SHA-256 e1fd43791f025bdc17d7ba2f9fdb40f31f5d08d677aaf465d88644c9ed93b5bd; upstream Git blob body 0e9e857bff4fb5101842fcdd86e59638fac8a83e from saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e; raw ZIP Git blob parity independently confirmed.
 * Review: FILE_LEVEL_AUDIT_BATCH_80.md
 */
const { x11 } = require("./x11");

// Asks the X server how many milliseconds ago anyone last used the mouse or
// keyboard. Electron only tells whole seconds. The server says nothing about
// which key or where, and Opensky asks for nothing else on this connection.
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
function x11Idle(options) {
  const ask = x11(options);
  return () =>
    ask(async (server) => {
      server.saver ??= await saver(server);
      return (await server.answer(server.saver)).readUInt32LE(16);
    });
}
module.exports = { x11Idle };
