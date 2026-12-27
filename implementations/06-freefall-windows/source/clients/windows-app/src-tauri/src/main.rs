#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: clients/windows-app/src-tauri/src/main.rs
 * Role: Application entry point, startup wiring or command-line bootstrap.
 * Declarations: callables: main
 * Imports/dependencies detected: none detected
 * Execution context: Python CLI/brain at freefall.cli:main; Rust/Tauri Windows GUI under clients/windows-app/src-tauri. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */


fn main() {
    freefall_desktop_lib::run();
}
