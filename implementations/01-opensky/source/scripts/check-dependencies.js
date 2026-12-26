/**
 * PERSONAL SKYDIVE — SOURCE-FIRST FILE AUDIT
 * Batch 85 | file 7 of 41
 * File: scripts/check-dependencies.js
 * ZIP original bytes: 990
 * ZIP original SHA-256: fc814858974fb753fbaabc605d2269b9864697a9375c2b6fe6e0acb1a7217abe
 * Full review: implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_85.md
 * Original source body preserved unchanged below.
 */

// npm's automatic peer installation also pulls in Squirrel.Windows. We ship
// NSIS, so .npmrc leaves peer installation to us. Check every other peer.
const { spawnSync } = require("node:child_process");
const { checkProject } = require("./check-lockfile");

checkProject();

const result = spawnSync(
  process.execPath,
  [process.env.npm_execpath, "ls", "--all", "--json"],
  { encoding: "utf8" },
);
if (result.error) throw result.error;
const tree = JSON.parse(result.stdout);
const problems = tree.problems || [];
const unexpected = problems.filter(
  (p) =>
    !/^missing: electron-builder-squirrel-windows@[^,]+, required by app-builder-lib@\S+$/.test(
      p,
    ),
);
if (unexpected.length) throw Error(unexpected.join("\n"));
if (
  result.status !== 0 &&
  !(tree.error?.code === "ELSPROBLEMS" && problems.length)
)
  throw Error(result.stderr || "npm could not inspect the dependency tree.");
console.log("Checked lockfile integrity metadata and installed dependencies.");
