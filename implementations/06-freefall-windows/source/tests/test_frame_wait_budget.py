# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: tests/test_frame_wait_budget.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: test_frame_wait_uses_the_remaining_deadline_instead_of_a_full_poll, sleep
# Imports/dependencies detected: asyncio, types, freefall.capture, freefall.types
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
import asyncio
from types import SimpleNamespace

from freefall.capture import ring as ring_module
from freefall.types import Frame


def test_frame_wait_uses_the_remaining_deadline_instead_of_a_full_poll(monkeypatch):
    ring = ring_module.FrameRing()
    now = 0.0
    calls = []

    async def sleep(seconds):
        nonlocal now
        calls.append(seconds)
        now += seconds
        if now >= 1.0:
            ring.push(Frame(b"", 1, 1, now))

    loop = SimpleNamespace(time=lambda: now)
    monkeypatch.setattr(ring_module, "asyncio", SimpleNamespace(get_running_loop=lambda: loop, sleep=sleep))

    assert asyncio.run(ring.wait_for(lambda frame: True, timeout=0.25, poll=1.0)) is None
    assert calls == [0.25]
