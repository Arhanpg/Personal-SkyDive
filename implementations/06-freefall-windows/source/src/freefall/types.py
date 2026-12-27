"""Shared value types used across providers, deciders, capture and the brain.

Kept dependency-free so every module (and every provider adapter) can import it.
"""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/freefall/types.py
# Role: Shared types, utilities, schemas, logging or common support routines.
# Declarations: types/classes: Message, DisplayGeometry, Frame, ToolSpec; callables: mime, b64, data_url
# Imports/dependencies detected: __future__, base64, dataclasses, typing
# Execution context: Python CLI/brain at freefall.cli:main; Rust/Tauri Windows GUI under clients/windows-app/src-tauri. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

from __future__ import annotations

import base64
from dataclasses import dataclass, field
from typing import Any, Literal


@dataclass
class Message:
    """One chat message. `content` is plain text; images travel separately."""

    role: Literal["system", "user", "assistant"]
    content: str


@dataclass
class DisplayGeometry:
    """Where a captured display sits in global screen space.

    The main display starts at (0, 0) and Y grows downward. Geometry is in
    Quartz points on macOS and physical pixels on Windows (scale 1).
    """

    display_id: int
    x: float
    y: float
    width_pt: float
    height_pt: float
    scale: float = 2.0  # backing pixels per point (Retina = 2)
    is_main: bool = True


@dataclass
class Frame:
    """One captured, downscaled, JPEG-encoded screen frame."""

    jpeg: bytes
    width: int  # screenshot pixel space the model sees (<= 1280 long edge)
    height: int
    t: float  # session clock seconds at capture
    seq: int = 0
    display: DisplayGeometry | None = None
    changed: bool = True  # passed the change gate
    diff: float = 0.0  # change score vs previous kept frame (0..255)
    label: str = ""  # e.g. "screen 1 of 2 (cursor here)"
    meta: dict[str, Any] = field(default_factory=dict)

    @property
    def mime(self) -> str:
        return "image/jpeg"

    def b64(self) -> str:
        return base64.b64encode(self.jpeg).decode("ascii")

    def data_url(self) -> str:
        return f"data:image/jpeg;base64,{self.b64()}"


@dataclass
class ToolSpec:
    """Optional function/tool description. The MVP drives models with the
    line-command grammar, so most adapters ignore tools."""

    name: str
    description: str
    parameters: dict[str, Any] = field(default_factory=dict)
