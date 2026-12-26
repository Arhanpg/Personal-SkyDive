/**
 * Allowlisted app/folder launcher for the Electron-free CLI.
 *
 * It accepts only the same internal program/folder IDs that app/commands.js
 * validates. Paths are resolved locally, subprocesses are launched without a
 * shell, and no model-supplied string is interpolated into a command line.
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
 * Parse one desktop XDG user-directory setting from user-dirs.dirs.
 * The config is read as text/data, never sourced through a shell. Quoted
 * backslash escapes are decoded; only $HOME-relative and absolute paths are
 * accepted. Unknown/unsupported expansions return null.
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
 * Resolve one allowlisted virtual folder to its local path.
 * macOS maps Videos to Movies. Linux reads XDG_CONFIG_HOME (or ~/.config) and
 * falls back to conventional home subfolders when the config is absent or the
 * key is not present. The caller still verifies that the resolved path is a
 * directory before opening it.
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
 * Launch a detached application with ignored stdio and no shell.
 * Resolve on the child's spawn event rather than waiting for its lifetime;
 * convert spawn errors into a basename-only message that avoids exposing paths.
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
 * Create the platform-specific allowlisted open() function.
 *
 * macOS uses /usr/bin/open -a for apps and /usr/bin/open for folders;
 * Windows routes registered app IDs through openWindowsApp() and uses
 * explorer.exe for folders or executable launchers; Linux uses the native
 * driver's launch() for registered apps and xdg-open for folders/URI targets.
 * All program/folder identifiers are checked against imported fixed tables.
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
   * Open one internal app/folder identifier after allowlist validation.
   * Folder resolution errors fail closed rather than opening a different
   * location. App IDs are dispatched by platform without shell expansion.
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
      // Never silently substitute the conventional fallback if it is not a directory.
      if (!dir) throw Error("Could not open the " + name + " folder.");
      // explorer.exe exits with 1 even on success, so don't wait on it.
      if (mac) await exec(launcher, [dir]);
      else await detach(launcher, [dir], run);
      return;
    }
    // The same allowlisted launcher as the app, so validate() and open agree.
    // Windows Store/system apps use their dedicated registered activation path.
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
