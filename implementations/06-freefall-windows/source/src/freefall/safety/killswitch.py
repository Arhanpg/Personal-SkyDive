"""Kill switch: Esc twice within 1 s stops everything. Pure logic + flag."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/freefall/safety/killswitch.py
# Role: Safety, permissions, approval gates, privacy filters or credential protection.
# Declarations: types/classes: KillSwitch; callables: __init__, on_escape, trigger, stopped
# Imports/dependencies detected: __future__, threading
# Execution context: Python CLI/brain at freefall.cli:main; Rust/Tauri Windows GUI under clients/windows-app/src-tauri. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

from __future__ import annotations

import threading


class KillSwitch:
    def __init__(self, window_s: float = 1.0):
        self.window_s = window_s
        self._last_esc: float | None = None
        self._stopped = threading.Event()
        self.reason: str | None = None

    def on_escape(self, t: float) -> bool:
        """Feed an Esc key-down at time t (seconds). True if this triggers the stop."""
        if self._last_esc is not None and 0 <= t - self._last_esc <= self.window_s:
            self.trigger("Esc pressed twice")
            self._last_esc = None
            return True
        self._last_esc = t
        return False

    def trigger(self, reason: str) -> None:
        if not self._stopped.is_set():
            self.reason = reason
            self._stopped.set()

    @property
    def stopped(self) -> bool:
        return self._stopped.is_set()
