"""Audio: sources (WAV, mic), energy VAD, pluggable STT, voice pipeline."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/freefall/audio/__init__.py
# Role: Audio processing, echo/noise handling or speech output.
# Declarations: no function/class declarations detected by static scanner
# Imports/dependencies detected: .sources, .stt, .vad, .voice
# Execution context: Python CLI/brain at freefall.cli:main; Rust/Tauri Windows GUI under clients/windows-app/src-tauri. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

from .sources import mic_chunks, read_wav, wav_chunks, write_wav
from .stt import FakeSTT, make_stt
from .vad import EnergyVAD, rms_dbfs
from .voice import VoiceEvent, VoicePipeline

__all__ = [
    "EnergyVAD",
    "FakeSTT",
    "VoiceEvent",
    "VoicePipeline",
    "make_stt",
    "mic_chunks",
    "read_wav",
    "rms_dbfs",
    "wav_chunks",
    "write_wav",
]
