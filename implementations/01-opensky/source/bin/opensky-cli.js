#!/usr/bin/env node
/**
 * PERSONAL SKYDIVE — SOURCE-FIRST FILE AUDIT
 * Batch 82 | source commit 12 of 41
 * File: bin/opensky-cli.js
 * Purpose: Executable CLI bootstrap that forwards to the app certificate initialization and headless CLI entrypoint.
 * ZIP original SHA-256: 393887f563e6705760648afae3cacda2c8baa28e6ea974e2b68a6ff0cad9bcc5
 * File-specific analysis is in FILE_LEVEL_AUDIT_BATCH_82.md.
 * Source body is unchanged from the verified ZIP snapshot.
 */

const { setDefaultAutoSelectFamilyAttemptTimeout } = require("node:net");
const { trustSystem } = require("../app/certificates");
const { main } = require("../app/headless/cli");

// Connect like the app does, also on a slow line and behind an antivirus or a
// company network that checks secure connections.
setDefaultAutoSelectFamilyAttemptTimeout(1000);
trustSystem();

// Exit explicitly: a provider process or socket may outlive the last request.
main().then((code) => process.stdout.write("", () => process.exit(code)));
