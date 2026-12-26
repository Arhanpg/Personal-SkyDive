/**
 * Build/cache the standalone Windows UI Automation helper.
 *
 * The helper is a separate C# executable so a hung UI Automation provider can
 * be terminated without freezing Electron. The app expects a packaged helper
 * in releases; this script is the developer/build-time compilation path.
 */
// Builds the program that reads buttons on Windows. The compiler comes with
// Windows, so this needs nothing else, and nothing is compiled after installing.
const { spawnSync } = require("node:child_process");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const { join, dirname } = require("node:path");

const source = join(__dirname, "../app/controls/windows-helper.cs");
/**
 * Compile the helper only on Windows and return its expected output path.
 * A SHA-256 cache stamp covers both the C# source and this script, invalidating
 * the cached binary whenever either implementation or build settings change.
 */
function build() {
  if (process.platform !== "win32") return;
  const { helperPath } = require("../app/controls/windows");
  const output = helperPath();
  const stamp = join(dirname(output), ".build");
  const id = createHash("sha256")
    .update(fs.readFileSync(source))
    .update(fs.readFileSync(__filename))
    .digest("hex");
  if (
    fs.existsSync(output) &&
    fs.existsSync(stamp) &&
    fs.readFileSync(stamp, "utf8") === id
  )
    return output;
  // Use the installed .NET Framework 4.0 64-bit compiler and WPF/UIA assemblies.
  const root = join(
    process.env.SystemRoot || "C:\\Windows",
    "Microsoft.NET",
    "Framework64",
    "v4.0.30319",
  );
  fs.mkdirSync(dirname(output), { recursive: true });
  // Build a single optimized AnyCPU executable; compiler warnings are errors.
  const { status, error, stdout } = spawnSync(
    join(root, "csc.exe"),
    [
      "/nologo",
      "/target:exe",
      // One file for x64 and ARM.
      "/platform:anycpu",
      "/optimize+",
      "/warnaserror+",
      "/utf8output",
      "/out:" + output,
      ...["WindowsBase", "UIAutomationTypes", "UIAutomationClient"].map(
        (name) => "/reference:" + join(root, "WPF", name + ".dll"),
      ),
      "/reference:" + join(root, "System.Web.Extensions.dll"),
      source,
    ],
    { encoding: "utf8", windowsHide: true },
  );
  // Do not write a new cache stamp unless compilation succeeded.
  if (error || status !== 0)
    throw Error(
      "Couldn’t build the Windows screen helper. " + (error?.message || stdout),
    );
  // This stamp validates build inputs, not Authenticode signature or binary trust.
  fs.writeFileSync(stamp, id);
  return output;
}
module.exports = { build };
if (require.main === module) {
  const output = build();
  console.log(
    output ? "Built " + output : "The screen helper is for Windows only.",
  );
}
