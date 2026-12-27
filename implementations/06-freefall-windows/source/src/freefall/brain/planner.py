"""Autonomous multitasking helpers: task queue, compound command chaining, and step scratchpad.

Clean-room MIT implementation inspired by hierarchical planning (Agent-S) and
Windows-first multi-step execution (Windows-Use).
"""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/freefall/brain/planner.py
# Role: Task planning, agent orchestration, task/session loop or decision logic.
# Declarations: types/classes: TaskQueue, StepScratchpad; callables: split_compound_request, __init__, enqueue, dequeue, peek, clear, items, __len__, record_ok, record_no_effect …
# Imports/dependencies detected: __future__, collections, dataclasses, re
# Execution context: Python CLI/brain at freefall.cli:main; Rust/Tauri Windows GUI under clients/windows-app/src-tauri. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

from __future__ import annotations

from collections import deque
from dataclasses import dataclass, field
import re


_CHAIN_SPLIT = re.compile(r"\s+(?:and\s+then|then)\s+", re.I)


def split_compound_request(text: str) -> list[str]:
    """Split a compound spoken request on explicit 'and then' / 'then' boundaries
    outside quotes so instant sub-steps can chain cleanly without extra LLM turns.

    Returns a single-element list when the phrase is not a compound chain.
    """
    cleaned = (text or "").strip()
    if not cleaned:
        return []
    # Do not split when quotes are present to avoid mangling literal typed text.
    if any(q in cleaned for q in ('"', "'", "\u201c", "\u201d")):
        return [cleaned]
    parts = [p.strip(" ,.") for p in _CHAIN_SPLIT.split(cleaned) if p.strip(" ,.")]
    return parts if len(parts) > 1 else [cleaned]


class TaskQueue:
    """FIFO multitasking queue for follow-up voice/text requests."""

    def __init__(self, maxlen: int = 32) -> None:
        self._q: deque[str] = deque(maxlen=maxlen)

    def enqueue(self, task: str) -> int:
        t = (task or "").strip()
        if t:
            self._q.append(t)
        return len(self._q)

    def dequeue(self) -> str | None:
        return self._q.popleft() if self._q else None

    def peek(self) -> str | None:
        return self._q[0] if self._q else None

    def clear(self) -> int:
        n = len(self._q)
        self._q.clear()
        return n

    def items(self) -> list[str]:
        return list(self._q)

    def __len__(self) -> int:
        return len(self._q)


@dataclass
class StepScratchpad:
    """Tracks multi-step autonomous progress and stuck-state recovery hints."""

    goal: str
    completed: list[str] = field(default_factory=list)
    failed_attempts: list[str] = field(default_factory=list)
    stuck_count: int = 0

    def record_ok(self, step: str) -> None:
        self.completed.append(step)
        self.stuck_count = 0

    def record_no_effect(self, step: str) -> str:
        self.failed_attempts.append(step)
        self.stuck_count += 1
        if self.stuck_count >= 2:
            return (
                f"Previous attempt '{step}' had no visual effect ({self.stuck_count}x). "
                "Try an alternative UI element, keyboard shortcut, or refocus the target window."
            )
        return f"'{step}' produced no visible change; verify target focus before retrying."

    def summary(self) -> str:
        done = "; ".join(self.completed[-5:]) if self.completed else "none yet"
        return f"Goal: {self.goal} | Completed ({len(self.completed)}): {done} | Stuck: {self.stuck_count}"
