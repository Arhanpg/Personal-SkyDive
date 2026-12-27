/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: crates/zerodrag-ui/src/lib.rs
 * Role: Desktop UI, floating overlay, pointer guidance or visual target annotation.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: backdrop, dashboard, overlay, gpui, overlay::{HitTestRegion, HitTestResult, OverlayError, OverlayHighlight, ScreenRect}, overlay::{DirectCompositionOverlay, exclude_from_capture, handle_wm_nchittest}
 * Execution context: Rust Cargo workspace; zerodrag-app runtime, zerodrag-win platform backend and zerodrag-llm provider layer. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

//! ZeroDrag Windows 11 native glass UI and DirectComposition click-through overlay crate.

pub mod backdrop;
pub mod dashboard;
pub mod overlay;

pub use backdrop::{
    BackdropError, BackdropKind, ColorRgba, CornerPreference, ThemeMode, ThemeTokens,
};
pub use gpui;
pub use overlay::{HitTestRegion, HitTestResult, OverlayError, OverlayHighlight, ScreenRect};

#[cfg(windows)]
pub use backdrop::{
    apply_backdrop, apply_corner_preference, apply_dark_mode, apply_glass_window_style,
    extend_frame_into_client,
};

#[cfg(windows)]
pub use overlay::{DirectCompositionOverlay, exclude_from_capture, handle_wm_nchittest};
