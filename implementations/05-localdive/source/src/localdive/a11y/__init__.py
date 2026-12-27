"""Foreground-window accessibility sources."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/localdive/a11y/__init__.py
# Role: Project support file; inspect the path and project documentation for its exact role.
# Declarations: callables: make_source
# Imports/dependencies detected: __future__, sys, localdive.a11y.base, localdive.a11y.types, localdive.a11y.uia, localdive.a11y.ax, localdive.a11y.atspi
# Execution context: Python CLI entry point is localdive.cli:main; npm wrapper is under npm/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

from __future__ import annotations

import sys

from localdive.a11y.base import NullSource
from localdive.a11y.types import Element, ElementSource, Snapshot

__all__ = ["Element", "ElementSource", "NullSource", "Snapshot", "make_source"]


def make_source() -> ElementSource:
    """Create the platform source. Never raises: without one, the snapshot note says why."""
    try:
        if sys.platform == "win32":
            from localdive.a11y.uia import UiaSource

            return UiaSource()
        if sys.platform == "darwin":
            from localdive.a11y.ax import AxSource

            return AxSource()
        if sys.platform.startswith("linux"):
            from localdive.a11y.atspi import AtspiSource

            return AtspiSource()
    except Exception as exc:
        return NullSource(f"Accessibility backend is unavailable: {exc}")
    return NullSource(f"No accessibility backend is available for {sys.platform}")
