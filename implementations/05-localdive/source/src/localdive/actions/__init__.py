# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/localdive/actions/__init__.py
# Role: Desktop action execution, input injection, command parsing or control surface.
# Declarations: no function/class declarations detected by static scanner
# Imports/dependencies detected: localdive.actions.apps, localdive.actions.input
# Execution context: Python CLI entry point is localdive.cli:main; npm wrapper is under npm/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
from localdive.actions.apps import open_target
from localdive.actions.input import PynputActuator

__all__ = ["PynputActuator", "open_target"]
