# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/localdive/events.py
# Role: Project support file; inspect the path and project documentation for its exact role.
# Declarations: types/classes: EventBus; callables: __init__, on, emit, unsubscribe
# Imports/dependencies detected: collections, collections.abc, threading, typing
# Execution context: Python CLI entry point is localdive.cli:main; npm wrapper is under npm/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
from collections import defaultdict
from collections.abc import Callable
from threading import RLock
from typing import Any

EventHandler = Callable[..., None]


class EventBus:
    def __init__(self) -> None:
        self._handlers: dict[str, list[EventHandler]] = defaultdict(list)
        self._lock = RLock()

    def on(self, kind: str, fn: EventHandler) -> Callable[[], None]:
        with self._lock:
            self._handlers[kind].append(fn)

        def unsubscribe() -> None:
            with self._lock:
                if fn in self._handlers[kind]:
                    self._handlers[kind].remove(fn)

        return unsubscribe

    def emit(self, kind: str, **data: Any) -> None:
        with self._lock:
            handlers = tuple(self._handlers[kind])
        for handler in handlers:
            handler(**data)


bus = EventBus()
