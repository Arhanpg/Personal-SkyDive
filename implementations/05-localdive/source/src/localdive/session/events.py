# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/localdive/session/events.py
# Role: Local service, inter-process bridge, network transport, MCP or session protocol.
# Declarations: types/classes: Event, EventBus; callables: __init__, publish, subscribe, stream
# Imports/dependencies detected: __future__, asyncio, queue, threading, time, collections.abc, dataclasses
# Execution context: Python CLI entry point is localdive.cli:main; npm wrapper is under npm/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
from __future__ import annotations

import asyncio
import queue
import threading
import time
from collections.abc import AsyncIterator
from dataclasses import dataclass, field


@dataclass(frozen=True)
class Event:
    type: str
    data: dict
    ts: float = field(default_factory=time.monotonic)


class EventBus:
    """Fan events out to synchronous and asyncio consumers."""

    def __init__(self) -> None:
        self._queues: list[queue.SimpleQueue[Event]] = []
        self._async_queues: dict[int, tuple[asyncio.AbstractEventLoop, asyncio.Queue[Event]]] = {}
        self._next_async_id = 0
        self._lock = threading.RLock()

    def publish(self, event: Event) -> None:
        with self._lock:
            queues = tuple(self._queues)
            async_queues = tuple(self._async_queues.items())
        for subscriber in queues:
            subscriber.put(event)
        stale: list[int] = []
        for subscription_id, (loop, subscriber) in async_queues:
            try:
                loop.call_soon_threadsafe(subscriber.put_nowait, event)
            except RuntimeError:
                stale.append(subscription_id)
        if stale:
            with self._lock:
                for subscription_id in stale:
                    self._async_queues.pop(subscription_id, None)

    def subscribe(self) -> queue.SimpleQueue[Event]:
        subscriber: queue.SimpleQueue[Event] = queue.SimpleQueue()
        with self._lock:
            self._queues.append(subscriber)
        return subscriber

    async def stream(self) -> AsyncIterator[Event]:
        loop = asyncio.get_running_loop()
        subscriber: asyncio.Queue[Event] = asyncio.Queue()
        with self._lock:
            subscription_id = self._next_async_id
            self._next_async_id += 1
            self._async_queues[subscription_id] = (loop, subscriber)
        try:
            while True:
                yield await subscriber.get()
        finally:
            with self._lock:
                self._async_queues.pop(subscription_id, None)
