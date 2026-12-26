/**
 * Isolated preload bridge for the main desktop renderer.
 *
 * Exposes a finite, purpose-specific API through contextBridge. Node globals,
 * generic IPC channel selection and ipcRenderer itself remain private. Renderer
 * input is still untrusted and the main process must validate every operation.
 */
/**
 * Electron preload boundary for the renderer.
 *
 * Exposes only the small `window.sky` API through contextBridge; it does not
 * expose ipcRenderer itself. Each direction has a fixed channel allowlist.
 * The allowlists constrain channel names, not the shape or trustworthiness of
 * message arguments, so the main process must continue validating senders and
 * payloads in its IPC handlers.
 */
const { contextBridge, ipcRenderer: ipc } = require("electron");
// Fixed renderer API "sky": expose only named methods, never generic IPC access.
contextBridge.exposeInMainWorld("sky", {
  /**
   * Subscribe to the renderer-facing UI event channels.
   * The Electron event object is deliberately hidden; listeners receive only
   * the values sent after it. Unlisted channel names are silently ignored.
   */
  on: (name, fn) => {
    if (["ui", "mark", "clear"].includes(name))
      ipc.on(name, (_, ...args) => fn(...args));
  },
  /**
   * Send a one-way renderer-to-main event from the explicit allowlist.
   * This method returns no acknowledgement; callers needing a response use
   * invoke() instead. Argument validation is the responsibility of the main
   * process handler for the selected channel.
   */
  send: (name, ...args) => {
    if (
      [
        "resize",
        "stop",
        "hide",
        "result",
        "audio",
        "command",
        "next",
        "warm",
      ].includes(name)
    )
      ipc.send(name, ...args);
  },
  /**
   * Invoke an allowlisted request/response IPC handler.
   * For an unknown channel this function returns undefined, rather than
   * forwarding an arbitrary channel to Electron.
   */
  invoke: (name, ...args) => {
    if (
      [
        "voice",
        "settings",
        "set",
        "connect",
        "models",
        "permissions",
        "testAccess",
        "shortcut",
        "startAtLogin",
        "checkUpdates",
        "openLink",
        "openSetup",
      ].includes(name)
    )
      return ipc.invoke(name, ...args);
  },
});
