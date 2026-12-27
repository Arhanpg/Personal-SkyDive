# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/localdive/session/bus.py
# Role: Local service, inter-process bridge, network transport, MCP or session protocol.
# Declarations: no function/class declarations detected by static scanner
# Imports/dependencies detected: localdive.session.events
# Execution context: Python CLI entry point is localdive.cli:main; npm wrapper is under npm/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
from localdive.session.events import EventBus

bus = EventBus()

__all__ = ["bus"]
