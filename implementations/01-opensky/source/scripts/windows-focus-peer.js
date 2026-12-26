/**
 * PERSONAL SKYDIVE — SOURCE-FIRST FILE AUDIT
 * Batch 85 | file 6 of 41
 * File: scripts/windows-focus-peer.js
 * ZIP original bytes: 835
 * ZIP original SHA-256: 8747a538c812eb316d8115d2deb4149e1f380bb992d952bfd8bad35714a726a0
 * Full review: implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_85.md
 * Original source body preserved unchanged below.
 */

const { checkRunner } = require("./windows-arrow-fixture");
checkRunner(process);

// The real Windows reader excludes windows owned by its process. Run it
// outside the Chromium test target. Only empty focus queries cross this pipe.
const { platformAccess } = require("../app/controls/platform");
if (!process.send || process.env.ELECTRON_RUN_AS_NODE !== "1")
  throw Error("Expected the isolated Windows fixture.");
const access = platformAccess();
process.once("disconnect", () => access.close());
process.on("message", async (request) => {
  if (request === "warm") {
    const ready = await access.warm(new AbortController().signal);
    if (process.connected) process.send({ ready });
    return;
  }
  if (request !== "focus") return;
  const focus = await access.focus();
  if (process.connected) process.send({ focus });
});
