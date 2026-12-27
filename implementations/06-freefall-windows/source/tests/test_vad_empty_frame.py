# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: tests/test_vad_empty_frame.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: test_empty_frame_does_not_reset_speech_onset_or_repeat_partial
# Imports/dependencies detected: freefall.audio.vad
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
from freefall.audio.vad import EnergyVAD


def test_empty_frame_does_not_reset_speech_onset_or_repeat_partial():
    vad = EnergyVAD(rate=1000, start_ms=20)
    pcm = b"\x00\x20" * 10

    assert vad.feed(pcm) == []
    assert vad.feed(b"") == []
    (start,) = vad.feed(pcm)
    assert (start.kind, start.t) == ("start", 0.02)
    assert vad.feed(b"") == []
    (end,) = vad.flush()
    assert end.pcm == pcm * 2
