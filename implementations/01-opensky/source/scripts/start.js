/**
 * PERSONAL SKYDIVE — SOURCE-FIRST FILE AUDIT
 * Batch 85 | file 3 of 41
 * File: scripts/start.js
 * ZIP original bytes: 660
 * ZIP original SHA-256: 6bdc0e602565a47cfd667cb67c67e22107ae59be97e8d765f05eef6a9071b6f1
 * Full review: implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_85.md
 * Original source body preserved unchanged below.
 */

const { spawn } = require("node:child_process");
const { usesX11Overlay } = require("../app/gnome");
// Windows needs its screen helper built first. That takes about a second, once.
require("./windows-helper").build();
const env = { ...process.env };
delete env.ELECTRON_RUN_AS_NODE;
const child = spawn(
  require("electron"),
  [
    // Pass this here so the app doesn't have to relaunch and leave the terminal.
    ...(usesX11Overlay(env, process.platform) ? ["--ozone-platform=x11"] : []),
    process.argv[2] || ".",
    ...process.argv.slice(3),
  ],
  {
    env,
    stdio: "inherit",
  },
);
child.on("exit", (code) => (process.exitCode = code ?? 1));
