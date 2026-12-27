# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/localdive/grounding/holo.py
# Role: Project support file; inspect the path and project documentation for its exact role.
# Declarations: callables: build_holo_prompt
# Imports/dependencies detected: localdive.grounding.deixis
# Execution context: Python CLI entry point is localdive.cli:main; npm wrapper is under npm/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
from localdive.grounding.deixis import build_deixis_prompt


def build_holo_prompt(target: str, task: str = "click") -> str:
    return build_deixis_prompt(target, task=task, refusal=False)
