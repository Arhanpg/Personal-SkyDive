/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: src/core/stopRequest.ts
 * Role: Project support file; inspect the path and project documentation for its exact role.
 * Declarations: callables: requestStop, watchStopRequests
 * Imports/dependencies detected: node:fs, node:path
 * Execution context: TypeScript Electron main compiled from src/electron/main.ts; CLI from src/cli.ts; Android code under mobile/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

/**
 * `opendive stop` delivery. POSIX uses SIGUSR1; Windows has no user signals, so
 * the CLI drops a file in the config directory that the app watches for.
 */
import * as fs from "node:fs";
import * as path from "node:path";

const stopFile = (configDir: string): string => path.join(configDir, "stop.request");

export function requestStop(configDir: string, pid: number, platform: NodeJS.Platform = process.platform): void {
  if (platform !== "win32") {
    process.kill(pid, "SIGUSR1");
    return;
  }
  process.kill(pid, 0); // throws when the app is not running
  fs.writeFileSync(stopFile(configDir), String(pid), "utf8");
}

/** Call `onStop` for each new request. Returns a function that stops watching. */
export function watchStopRequests(configDir: string, onStop: () => void, intervalMs = 250): () => void {
  const file = stopFile(configDir);
  fs.rmSync(file, { force: true }); // a leftover from an earlier run must not stop this one
  const timer = setInterval(() => {
    if (!fs.existsSync(file)) return;
    fs.rmSync(file, { force: true });
    onStop();
  }, intervalMs);
  timer.unref?.();
  return () => clearInterval(timer);
}
