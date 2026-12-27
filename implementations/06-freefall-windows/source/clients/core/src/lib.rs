/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: clients/core/src/lib.rs
 * Role: Project support file; inspect the path and project documentation for its exact role.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: backend, consent, disclosure, fakes, lines, media, owner, plan, privacy, freefall_protocol as protocol, runner, safety …
 * Execution context: Python CLI/brain at freefall.cli:main; Rust/Tauri Windows GUI under clients/windows-app/src-tauri. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

//! Shared core of the Freefall Windows and Linux clients.
//!
//! Everything here is OS-neutral and runs on any machine: the wire protocol,
//! the session, the command grammar and event planning, the safety and
//! privacy rules, and fake OS backends. The `freefall-windows` and
//! `freefall-linux` crates add the real capture, accessibility and input
//! backends behind the traits in [`backend`].

pub mod backend;
pub mod consent;
pub mod disclosure;
pub mod fakes;
pub mod lines;
pub mod media;
pub mod owner;
pub mod plan;
pub mod privacy;
pub use freefall_protocol as protocol;
pub mod runner;
pub mod safety;
pub mod session;
pub mod transport;

pub use session::{Client, ClientConfig};
