# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/localdive/grounding/qwen25_vl.py
# Role: Project support file; inspect the path and project documentation for its exact role.
# Declarations: callables: build_qwen25_vl_prompt, parse_qwen25_vl
# Imports/dependencies detected: re, localdive.grounding.answer, localdive.grounding.uitars, localdive.interfaces
# Execution context: Python CLI entry point is localdive.cli:main; npm wrapper is under npm/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
import re

from localdive.grounding.answer import NOT_FOUND, no_position, place, read_answer
from localdive.grounding.uitars import smart_resize
from localdive.interfaces import Point, Shot

# https://huggingface.co/Qwen/Qwen2.5-VL-7B-Instruct
# Qwen2.5-VL emits bbox_2d [x1, y1, x2, y2] in pixels of the smart_resize-d image
# (factor=28, min_pixels=4*28*28, max_pixels=16384*28*28 from preprocessor_config.json).
QWEN25_MIN_PIXELS = 4 * 28 * 28
_EMPTY_LIST = re.compile(r"(?:```(?:json)?\s*)?\[\s*\](?:\s*```)?", re.IGNORECASE)


def build_qwen25_vl_prompt(target: str) -> str:
    return f"Locate {target}, output its bbox coordinates using JSON format."


def parse_qwen25_vl(text: str, shot: Shot, model_size: tuple[int, int]) -> Point:
    """Qwen2.5-VL answers in pixels of the image after smart_resize."""
    values = read_answer(text)
    if values == [] or _EMPTY_LIST.fullmatch(text.strip()):
        return Point(*shot.origin, found=False, note=NOT_FOUND)
    if values is None:
        return no_position(text, shot)
    height, width = smart_resize(model_size[1], model_size[0], min_pixels=QWEN25_MIN_PIXELS)
    shares = [value / (height if index % 2 else width) for index, value in enumerate(values)]
    if min(shares) < 0 or max(shares) > 1:
        return no_position(text, shot)
    return place(shares, shot)
