/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: crates/zerodrag-app/build.rs
 * Role: Application/window discovery, browser integration or desktop workspace management.
 * Declarations: callables: main
 * Imports/dependencies detected: none detected
 * Execution context: Rust Cargo workspace; zerodrag-app runtime, zerodrag-win platform backend and zerodrag-llm provider layer. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

fn main() {
    println!("cargo:rerun-if-changed=icons/icon.ico");
    println!("cargo:rerun-if-changed=icons/icon.png");
    println!("cargo:rerun-if-changed=tauri.conf.json");
    tauri_build::build()
}
