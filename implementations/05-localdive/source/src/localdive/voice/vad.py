"""Voice activity detection on top of the sherpa-onnx Silero VAD."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/localdive/voice/vad.py
# Role: Voice capture, speech recognition, voice activity detection or spoken interaction.
# Declarations: types/classes: VadError, SpeechDetector; callables: __init__, is_speech, reset
# Imports/dependencies detected: __future__, pathlib, numpy, sherpa_onnx
# Execution context: Python CLI entry point is localdive.cli:main; npm wrapper is under npm/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

from __future__ import annotations

from pathlib import Path

import numpy as np
import sherpa_onnx

WINDOW_SIZE = 512
"""Samples per Silero window at 16 kHz (32 ms)."""


class VadError(RuntimeError):
    """The VAD model could not be loaded."""


class SpeechDetector:
    """Says for each block of 512 samples at 16 kHz whether somebody speaks."""

    def __init__(self, model: Path | str, *, threshold: float = 0.5) -> None:
        try:
            self._vad = sherpa_onnx.VadModel.create(
                sherpa_onnx.VadModelConfig(
                    silero_vad=sherpa_onnx.SileroVadModelConfig(
                        model=str(model),
                        threshold=threshold,
                        min_silence_duration=0.1,
                        min_speech_duration=0.06,
                        window_size=WINDOW_SIZE,
                    ),
                    sample_rate=16_000,
                    num_threads=1,
                    provider="cpu",
                )
            )
        except Exception as exc:
            raise VadError(f"cannot load the VAD model {model}: {exc}") from exc

    def is_speech(self, block: np.ndarray) -> bool:
        return bool(self._vad.is_speech(block))

    def reset(self) -> None:
        self._vad.reset()
