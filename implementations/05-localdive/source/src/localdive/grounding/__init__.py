# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/localdive/grounding/__init__.py
# Role: Project support file; inspect the path and project documentation for its exact role.
# Declarations: no function/class declarations detected by static scanner
# Imports/dependencies detected: localdive.grounding.ensemble, localdive.grounding.grounder
# Execution context: Python CLI entry point is localdive.cli:main; npm wrapper is under npm/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
from localdive.grounding.ensemble import DEFAULT_AGREE_PX, EnsembleGrounder
from localdive.grounding.grounder import Adapter, VLMLocator, adapter_for, clean_target

__all__ = [
    "DEFAULT_AGREE_PX",
    "Adapter",
    "EnsembleGrounder",
    "VLMLocator",
    "adapter_for",
    "clean_target",
]
