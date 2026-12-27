/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: scripts/start.js
 * Role: Application entry point, startup wiring or command-line bootstrap.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: node:child_process, ../app/linux-startup, electron
 * Execution context: Developer/build/test/release helper; run only via the matching README/package script.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

const { spawn } = require("node:child_process");
const { needsX11 } = require("../app/linux-startup");
const env = { ...process.env };
delete env.ELECTRON_RUN_AS_NODE;
const child = spawn(
  require("electron"),
  [
    // Pass this here so the app doesn't have to relaunch and leave the terminal.
    ...(process.platform === "linux" && needsX11(env, process.argv)
      ? ["--ozone-platform=x11"]
      : []),
    process.argv[2] || ".",
    ...process.argv.slice(3),
  ],
  {
    env,
    stdio: "inherit",
  },
);
child.on("exit", (code) => (process.exitCode = code ?? 1));
