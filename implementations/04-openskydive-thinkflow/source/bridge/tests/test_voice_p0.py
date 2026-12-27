"""Rapid speech and the visible reason for a blocked resume."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: bridge/tests/test_voice_p0.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: test_same_request_in_flight_is_not_queued_again, test_manual_pause_explains_how_to_continue
# Imports/dependencies detected: openskydive_bridge.arbiter, .test_live_voice
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

from openskydive_bridge.arbiter import pause_button
from .test_live_voice import App, LiveEvent, call, ear


async def test_same_request_in_flight_is_not_queued_again():
    app = App()
    try:
        await app.voice_on()
        for _ in range(2):
            await app.speak("请打开计算器")
            await app.backend.says(call("start_task", text="打开计算器"), LiveEvent("turn_done"))
        assert len(app.of("voice_request")) == 1
        assert not app.of("voice_queue")
    finally:
        await app.session.close()


async def test_manual_pause_explains_how_to_continue():
    app = App()
    try:
        await app.voice_on()
        await app.start()
        assert app.session._arbiter.signal(pause_button("Paused"))
        await app.speak("继续")
        await app.backend.says(ear("resume", "继续"), LiveEvent("turn_done"))
        assert app.session._arbiter.holder == "pause_button"
        assert "手动" in app.of("voice_alert")[-1].fields["text"]
    finally:
        await app.session.close()
