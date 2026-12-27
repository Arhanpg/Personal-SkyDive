# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/localdive/grounding/os_atlas.py
# Role: Project support file; inspect the path and project documentation for its exact role.
# Declarations: callables: build_os_atlas_prompt, parse_os_atlas
# Imports/dependencies detected: math, re, localdive.grounding.answer, localdive.interfaces
# Execution context: Python CLI entry point is localdive.cli:main; npm wrapper is under npm/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
import math
import re

from localdive.grounding.answer import NOT_FOUND, no_position, place, read_answer
from localdive.interfaces import Point, Shot

# https://huggingface.co/OS-Copilot/OS-Atlas-Base-7B
# OS-Atlas outputs coordinates normalized to [0, 1000] as a box (x1,y1),(x2,y2) or center (x,y),
# e.g. <|object_ref_start|>label<|object_ref_end|><|box_start|>(576,12),(592,42)<|box_end|>.
_NUMBER = r"-?\d+(?:\.\d+)?"
_BOX_SPAN = re.compile(r"<\|box_start\|>(.*?)<\|box_end\|>", re.DOTALL)
_BOX_PAIR = re.compile(
    rf"\(\s*({_NUMBER})\s*,\s*({_NUMBER})\s*\)\s*,\s*\(\s*({_NUMBER})\s*,\s*({_NUMBER})\s*\)"
)


def build_os_atlas_prompt(target: str) -> str:
    return (
        "In this UI screenshot, what is the position of the element corresponding "
        f'to the command "{target}" (with bbox)?'
    )


def parse_os_atlas(text: str, shot: Shot, model_size: tuple[int, int]) -> Point:
    """OS-Atlas answers in [0, 1000] normalized coordinates."""
    span_match = _BOX_SPAN.search(text)
    if "<|box_start|>" in text and not span_match:
        return no_position(text, shot)
    body = span_match.group(1) if span_match else text
    if pair := _BOX_PAIR.search(body):
        values: list[float] | None = [float(group) for group in pair.groups()]
    else:
        values = read_answer(body)
    if values is None:
        return no_position(text, shot)
    if not values or min(values) < 0:
        return Point(*shot.origin, found=False, note=NOT_FOUND)
    if not all(math.isfinite(value) for value in values) or max(values) > 1000:
        return no_position(text, shot)
    return place([value / 1000.0 for value in values], shot)
