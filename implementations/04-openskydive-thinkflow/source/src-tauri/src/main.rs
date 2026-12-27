/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: src-tauri/src/main.rs
 * Role: Application entry point, startup wiring or command-line bootstrap.
 * Declarations: callables: main, attach_parent_console
 * Imports/dependencies detected: none detected
 * Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// Hides the console window on Windows release builds.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    #[cfg(windows)]
    if !cfg!(debug_assertions) {
        attach_parent_console();
    }
    openskydive_lib::run()
}

/// GUI builds have no console. Preserve redirected pipes, in particular the MCP transport.
#[cfg(windows)]
fn attach_parent_console() {
    use windows_sys::Win32::System::Console::{
        AttachConsole, GetStdHandle, ATTACH_PARENT_PROCESS, STD_ERROR_HANDLE, STD_INPUT_HANDLE, STD_OUTPUT_HANDLE,
    };
    // SAFETY: these calls take only predefined numeric constants and allocate no console.
    unsafe {
        if [STD_INPUT_HANDLE, STD_OUTPUT_HANDLE, STD_ERROR_HANDLE].iter().all(|&id| GetStdHandle(id).is_null()) {
            AttachConsole(ATTACH_PARENT_PROCESS);
        }
    }
}
