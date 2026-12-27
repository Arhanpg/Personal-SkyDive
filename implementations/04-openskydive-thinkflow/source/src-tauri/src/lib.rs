/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: src-tauri/src/lib.rs
 * Role: Project support file; inspect the path and project documentation for its exact role.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: said, agent, app, backend, bar_spot, brain, callers, dev_home, doctor, esc_esc, focus, glass …
 * Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

#[macro_use]
pub mod said;
pub mod agent;
mod app;
pub mod backend;
pub mod bar_spot;
pub mod brain;
pub mod callers;
pub mod dev_home;
pub mod doctor;
pub mod esc_esc;
pub mod focus;
#[cfg(windows)]
mod glass;
pub mod hands;
pub mod history;
pub mod install;
pub mod key_hold;
pub mod keys;
pub mod language;
pub mod layout;
pub mod live_task;
pub mod login_env;
mod login_item;
pub mod mcp_mode;
pub mod native_text;
pub mod notes;
pub mod one_copy;
#[cfg(target_os = "macos")]
mod pointer;
pub mod model_ref;
pub mod permissions;
pub mod programs;
pub mod providers;
mod quiet_show;
pub mod remote;
pub mod ring;
pub mod running_apps;
pub mod settings;
pub mod shortcuts;
pub mod tracker;
pub mod update;
pub mod voice;
pub mod voice_setup;

pub use app::run;
