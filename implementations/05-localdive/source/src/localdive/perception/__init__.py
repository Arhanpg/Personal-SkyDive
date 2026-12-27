# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/localdive/perception/__init__.py
# Role: Screen capture, visual perception, OCR or frame preprocessing.
# Declarations: no function/class declarations detected by static scanner
# Imports/dependencies detected: localdive.perception.screen
# Execution context: Python CLI entry point is localdive.cli:main; npm wrapper is under npm/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
from localdive.perception.screen import MSSScreen, WindowInfo, active_window, downscale, png_base64

__all__ = ["MSSScreen", "WindowInfo", "active_window", "downscale", "png_base64"]
