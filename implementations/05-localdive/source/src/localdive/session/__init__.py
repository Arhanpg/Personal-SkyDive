"""Full-duplex desktop sessions and their public event contract."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/localdive/session/__init__.py
# Role: Local service, inter-process bridge, network transport, MCP or session protocol.
# Declarations: no function/class declarations detected by static scanner
# Imports/dependencies detected: localdive.session.duplex, localdive.session.events
# Execution context: Python CLI entry point is localdive.cli:main; npm wrapper is under npm/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

from localdive.session.duplex import DuplexSession
from localdive.session.events import Event, EventBus

__all__ = ["DuplexSession", "Event", "EventBus"]
