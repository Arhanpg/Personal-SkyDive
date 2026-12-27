# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: tests/test_wav_write_validation.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: test_invalid_pcm_does_not_replace_an_existing_wav
# Imports/dependencies detected: pytest, freefall.audio.sources
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
import pytest

from freefall.audio.sources import write_wav


@pytest.mark.parametrize(("pcm", "rate"), [(b"\x00", 16000), (b"\x00\x00", 0)])
def test_invalid_pcm_does_not_replace_an_existing_wav(tmp_path, pcm, rate):
    path = tmp_path / "recording.wav"
    write_wav(path, b"\x00\x00" * 10, 16000)
    original = path.read_bytes()
    with pytest.raises(ValueError):
        write_wav(path, pcm, rate)
    assert path.read_bytes() == original
