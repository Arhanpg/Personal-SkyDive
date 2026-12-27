"""Choose the OS input backend: dry-run records events, live posts them."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/freefall/act/backend.py
# Role: Project support file; inspect the path and project documentation for its exact role.
# Declarations: callables: live_backend, make_input_backend
# Imports/dependencies detected: __future__, sys, .quartz, .windows
# Execution context: Python CLI/brain at freefall.cli:main; Rust/Tauri Windows GUI under clients/windows-app/src-tauri. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

from __future__ import annotations

import sys

from .quartz import DryRunBackend


def live_backend():
    if sys.platform == "win32":
        from .windows import WindowsBackend

        return WindowsBackend()
    from .quartz import QuartzBackend

    return QuartzBackend()


def make_input_backend(live: bool):
    return live_backend() if live else DryRunBackend()
