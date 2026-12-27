/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: qa/replay/duplex_controller.mjs
 * Role: Workflow, task queue, history, memory or action-state persistence.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: vite, node:console, node:readline
 * Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// QA process only: run the real controller without opening a desktop window.
import { createServer } from "vite";
import { Console } from "node:console";
import { createInterface } from "node:readline";

// stdout is the command channel: everything Vite or the app logs goes to stderr.
globalThis.console = new Console(process.stderr);
const vite = await createServer({configFile:false, server:{middlewareMode:true, hmr:false}, appType:"custom"});
const { Controller } = await vite.ssrLoadModule("/src/ui/controller.ts");
const { parseEvent, serializeCommand } = await vite.ssrLoadModule("/src/core/protocol.ts");
let dispatch;
const controller = new Controller({
  transport: {
    onEvent(cb) { dispatch = cb; return () => {}; },
    send(command) { process.stdout.write(`${serializeCommand(command)}\n`); }
  }, clock: Date.now, newTaskId: () => "rows", render() {}, openPane() {}
});
controller.handle({type: "open"});
const provider = process.env.OPENSKYDIVE_QA_QWEN_SCRIPT ? "qwen" : process.env.OPENSKYDIVE_LIVE_BACKEND;
controller.handle({type: "toggleLiveVoice", provider});

createInterface({ input: process.stdin }).on("line", line => {
  const event = parseEvent(line);
  if (!event) return;
  dispatch(event);
}).on("close", () => { controller.dispose(); vite.close(); });
