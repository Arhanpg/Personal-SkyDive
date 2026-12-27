# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: tests/test_event_bus.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: test_unsubscribing_twice_keeps_other_handler, test_unsubscribing_one_handler_keeps_other_handler
# Imports/dependencies detected: localdive.events
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
from localdive.events import EventBus


def test_unsubscribing_twice_keeps_other_handler() -> None:
    bus = EventBus()
    received: list[str] = []
    unsubscribe_first = bus.on("update", lambda **data: received.append("first"))
    bus.on("update", lambda **data: received.append("second"))

    unsubscribe_first()
    unsubscribe_first()
    bus.emit("update")

    assert received == ["second"]


def test_unsubscribing_one_handler_keeps_other_handler() -> None:
    bus = EventBus()
    received: list[str] = []
    bus.on("update", lambda **data: received.append("first"))
    unsubscribe_second = bus.on("update", lambda **data: received.append("second"))

    unsubscribe_second()
    bus.emit("update")

    assert received == ["first"]
