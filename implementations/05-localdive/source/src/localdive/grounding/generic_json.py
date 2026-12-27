# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/localdive/grounding/generic_json.py
# Role: Project support file; inspect the path and project documentation for its exact role.
# Declarations: callables: build_generic_prompt
# Imports/dependencies detected: localdive.grounding.deixis
# Execution context: Python CLI entry point is localdive.cli:main; npm wrapper is under npm/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
from localdive.grounding.deixis import schema_for

SCHEMA = schema_for("click")


def build_generic_prompt(target: str) -> str:
    return (
        f"Find this element in the screenshot: {target}\n"
        "Answer with one JSON object and nothing else. "
        'Use {"x": <integer>, "y": <integer>} for the middle of the element, on a grid from 0 to '
        "1000 where x runs from the left edge to the right edge and y from the top to the bottom. "
        'Use {"not_found": true} when the element is not in the screenshot.'
    )
