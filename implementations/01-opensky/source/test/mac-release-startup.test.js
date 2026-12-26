/**
 * PERSONAL SKYDIVE — SOURCE-FIRST TEST AUDIT
 * Batch 83 | file 28 of 41
 * Test file: test/mac-release-startup.test.js
 * Coverage: macOS release gate: official runner and visible setup-window requirements.
 * ZIP manifest SHA-256: c8b5f290ce4745714f1adca6082e029e2e4267c0ebdf1b9a9983e80898267a4e
 * Full review and execution status: implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_83.md
 * Test source preserved unchanged.
 */
const test = require("node:test");
const { execFileSync } = require("node:child_process");
const { join } = require("node:path");

// The compile-time fixture excludes native launch and window enumeration.
test(
  "the Mac release check requires an official runner and its own visible setup window",
  { skip: process.platform !== "darwin" },
  () => {
    execFileSync(
      "/usr/bin/xcrun",
      [
        "swift",
        "-D",
        "FIXTURE",
        join(__dirname, "../scripts/check-mac-release.swift"),
      ],
      {
        timeout: 90000,
        stdio: "pipe",
        env: {
          HOME: process.env.HOME,
          PATH: "/usr/bin:/bin",
          TMPDIR: process.env.TMPDIR,
        },
      },
    );
  },
);
