"""Load YAML with PyYAML when installed, else with the strict subset loader next to this file."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: integrations/tests/_yamlload.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: load_yaml
# Imports/dependencies detected: __future__, _miniyaml, yaml
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

from __future__ import annotations

import _miniyaml

try:  # PyYAML is not part of the prescribed test environment
    import yaml as _pyyaml
except ImportError:  # pragma: no cover - depends on the environment
    _pyyaml = None


def load_yaml(text: str) -> object:
    if _pyyaml is not None:
        return _pyyaml.safe_load(text)
    return _miniyaml.loads(text)
