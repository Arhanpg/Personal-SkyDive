/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: src-tauri/tests/common/mod.rs
 * Role: Test, benchmark, mock or fixture supporting verification of project behavior.
 * Declarations: callables: write_script
 * Imports/dependencies detected: std::io::Write, std::path::Path, std::process::{Command, Stdio}
 * Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

//! Helpers shared by the tests that run the built app binary.

use std::io::Write;
use std::path::Path;
use std::process::{Command, Stdio};

/// Writes an executable script at `path` through a child shell, so no handle to it is ever open for
/// writing in this process. Written here, the handle could be carried into a process another test
/// thread forks at that moment, and running the script before that process execs fails on Linux
/// with "Text file busy" (ETXTBSY). The shell and its children have exited when this returns.
pub fn write_script(path: &Path, script: &str) {
    let mut shell = Command::new("/bin/sh")
        .args(["-c", "cat > \"$0\" && chmod 755 \"$0\""])
        .arg(path)
        .stdin(Stdio::piped())
        .spawn()
        .unwrap();
    shell.stdin.take().unwrap().write_all(script.as_bytes()).unwrap();
    assert!(shell.wait().unwrap().success(), "couldn't write {}", path.display());
}
