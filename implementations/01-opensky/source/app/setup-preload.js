/**
 * PERSONAL SKYDIVE — SOURCE-FIRST FILE AUDIT
 * Batch 82 | source commit 6 of 41
 * File: app/setup-preload.js
 * Purpose: Setup-window contextBridge; allow-lists outbound IPC send and invoke channel names.
 * ZIP original SHA-256: 0d9efaf91536d775c215765a4546445d00f9b8e3a7963ce3c146442a00a041ba
 * File-specific analysis is in FILE_LEVEL_AUDIT_BATCH_82.md.
 * Executable/source body is unchanged from the verified ZIP snapshot.
 */

const { contextBridge, ipcRenderer: ipc } = require("electron");
contextBridge.exposeInMainWorld("sky", {
  on: (fn) => {
    ipc.on("setup", (_, name, data) => fn(name, data));
  },
  send: (name, ...args) => {
    if (
      [
        "step",
        "close",
        "minimize",
        "coach",
        "guide",
        "height",
        "drag",
        "reveal",
        "later",
      ].includes(name)
    )
      ipc.send("setup:" + name, ...args);
  },
  invoke: (name, ...args) => {
    if (
      [
        "settings",
        "set",
        "connect",
        "account",
        "connector",
        "onDevice",
        "permissions",
        "inspectServer",
        "getKey",
        "startAtLogin",
        "setup",
      ].includes(name)
    )
      return ipc.invoke(name, ...args);
  },
});
