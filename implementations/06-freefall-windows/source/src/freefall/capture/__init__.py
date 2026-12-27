"""Screen capture: continuous, change-gated, downscaled, timestamped frames."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/freefall/capture/__init__.py
# Role: Screen capture, visual perception, OCR or frame preprocessing.
# Declarations: no function/class declarations detected by static scanner
# Imports/dependencies detected: .gate, .ring
# Execution context: Python CLI/brain at freefall.cli:main; Rust/Tauri Windows GUI under clients/windows-app/src-tauri. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

from .gate import ChangeGate, diff_score, downscale, encode_jpeg, fit_size
from .ring import FrameRing

__all__ = ["ChangeGate", "FrameRing", "diff_score", "downscale", "encode_jpeg", "fit_size"]
