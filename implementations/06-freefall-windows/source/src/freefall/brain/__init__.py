"""The planner loop: context in, streamed command lines out, dispatched live."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/freefall/brain/__init__.py
# Role: Task planning, agent orchestration, task/session loop or decision logic.
# Declarations: no function/class declarations detected by static scanner
# Imports/dependencies detected: .loop, .prompt
# Execution context: Python CLI/brain at freefall.cli:main; Rust/Tauri Windows GUI under clients/windows-app/src-tauri. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

from .loop import Brain, BrainConfig, Printer, RunResult, timing_table
from .prompt import SYSTEM_PROMPT, build_context, system_prompt

__all__ = [
    "Brain",
    "BrainConfig",
    "Printer",
    "RunResult",
    "timing_table",
    "SYSTEM_PROMPT",
    "build_context",
    "system_prompt",
]
