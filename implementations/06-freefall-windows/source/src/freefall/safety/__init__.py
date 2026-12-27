"""Safety: allow/deny rules, decider risk scores, confirmations, kill switch."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/freefall/safety/__init__.py
# Role: Safety, permissions, approval gates, privacy filters or credential protection.
# Declarations: no function/class declarations detected by static scanner
# Imports/dependencies detected: .gate, .killswitch
# Execution context: Python CLI/brain at freefall.cli:main; Rust/Tauri Windows GUI under clients/windows-app/src-tauri. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

from .gate import SafetyGate, Verdict, terminal_confirm
from .killswitch import KillSwitch

__all__ = ["SafetyGate", "Verdict", "KillSwitch", "terminal_confirm"]
