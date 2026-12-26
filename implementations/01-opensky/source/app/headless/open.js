/**
 * Headless implementation of the app/folder opening operation.
 *
 * It accepts names already normalized/allowlisted by app/commands.js and uses
 * platform launchers with argument arrays. It does not pass names through a
 * shell. Linux folder destinations honor the user's XDG user-directory file.
 */
// Headless replacement for openProgram in main.js. Names are checked against
// fixed tables and nothing goes through a shell.
const { execFile, spawn } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { promisify } = require("node:util");
const { folders, programs } = require("../commands");
const { windowsApps, openWindowsApp } = require("../windows-apps");

const folderNames = {
  desktop: "Desktop",
  downloads: "Downloads",
  documents: "Documents",
  pictures: "Pictures",
  videos: "Videos",
};
const launchers = { darwin: "/usr/bin/open", win32: "explorer.exe" };

// Read the desktop's quoted paths as data. Never source the file in a shell.
/**
 * Resolve one XDG user-directory assignment from user-dirs.dirs.
 * Only the matching XDG key is used. A "$HOME/..." value is joined to the
 * supplied home directory; absolute paths are returned as configured.
 * Missing/unrecognized entries return null for the caller's home-folder
 * fallback. The file is parsed as data and is never evaluated by a shell.
 */
function linuxFolder(text, name, home) {
  const key = name === "downloads" ? "DOWNLOAD" : name.toUpperCase();
  for (const line of text.split(/\r?\n/)) {
    const entry =
      /^\s*XDG_([A-Z]+)_DIR\s*=\s*"((?:[^"\\\0]|\\.)*)"\s*(?:#.*)?$/.exec(line);
    if (entry?.[1] !== key) continue;
    const value = entry[2].replace(/\\(["\\$\x60])/g, "$1");
    if (value.startsWith("$HOME/")) return path.join(home, value.slice(6));
    if (value.startsWith("/")) return value;
  }
  return null;
}

/**
 * Resolve a known virtual folder to its platform-specific filesystem path.
 * macOS maps Videos to Movies. Linux reads an absolute XDG_CONFIG_HOME (or
 * ~/.config) and user-dirs.dirs; absent config falls back to the conventional
 * home path, while a non-file config path is rejected.
 */
function folderPath(name, platform, home, env) {
  const folder =
    platform === "darwin" && name === "videos" ? "Movies" : folderNames[name];
  const fallback = path.join(home, folder);
  if (platform !== "linux") return fallback;
  const config = path.isAbsolute(env.XDG_CONFIG_HOME || "")
    ? env.XDG_CONFIG_HOME
    : path.join(home, ".config");
  const file = path.join(config, "user-dirs.dirs");
  const info = fs.statSync(file, { throwIfNoEntry: false });
  if (!info) return fallback;
  if (!info.isFile()) return null;
  return linuxFolder(fs.readFileSync(file, "utf8"), name, home) ?? fallback;
}

/**
 * Launch a child process detached from the CLI without waiting for its exit.
 * Resolves after the child emits "spawn", unreferences it, and converts a
 * launch error into a path-safe message that does not expose private paths.
 */
function detach(file, args, run = spawn) {
  return new Promise((resolve, reject) => {
    const child = run(file, args, {
      detached: true,
      stdio: "ignore",
    });
    child.once("error", () =>
      reject(Error("Could not open " + path.basename(file) + ".")),
    );
    child.once("spawn", () => {
      child.unref();
      resolve();
    });
  });
}

/**
 * Build a platform-specific opener with injectable OS/process dependencies.
 * The returned function handles only known folders and entries in the shared
 * programs table; Windows additionally delegates registered Windows app IDs
 * to openWindowsApp. The injection points let tests substitute process calls.
 */
function createOpen({
  platform = process.platform,
  driver,
  home = os.homedir(),
  env = process.env,
  exec = promisify(execFile),
  run = spawn,
  openApp = openWindowsApp,
} = {}) {
  const mac = platform === "darwin";
  const launcher = launchers[platform] || "xdg-open";
  /**
   * Open one normalized allowlisted app or user folder.
   * Folder lookup errors fail closed instead of opening a different location.
   * Windows .exe targets are launched directly; protocol targets use the
   * platform launcher; Linux app names are delegated to the native driver.
   */
  return async function open(name) {
    if (folders.includes(name)) {
      let dir;
      try {
        dir = folderPath(name, platform, home, env);
        if (!dir || !fs.statSync(dir).isDirectory()) dir = null;
      } catch {
        // Don't expose private paths or open a different folder on failure.
        dir = null;
      }
      if (!dir) throw Error("Could not open the " + name + " folder.");
      // explorer.exe exits with 1 even on success, so don't wait on it.
      if (mac) await exec(launcher, [dir]);
      else await detach(launcher, [dir], run);
      return;
    }
    // The same allowlisted launcher as the app, so validate() and open agree.
    if (platform === "win32" && windowsApps.includes(name))
      return openApp(name);
    if (!Object.hasOwn(programs, name)) throw Error("Unsupported app");
    if (platform === "linux") return driver.launch(name);
    const target = programs[name][mac ? 0 : 1];
    if (mac) await exec(launcher, ["-a", target]);
    else if (target.endsWith(".exe")) await detach(target, [], run);
    else await detach(launcher, [target], run);
  };
}

module.exports = { createOpen, linuxFolder };
