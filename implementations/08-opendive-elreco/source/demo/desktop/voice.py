"""Recreate the male voice. Only lines 1–6 were played into the VM."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: demo/desktop/voice.py
# Role: Voice capture, speech recognition, voice activity detection or spoken interaction.
# Declarations: no function/class declarations detected by static scanner
# Imports/dependencies detected: pathlib, json, sys, numpy, soundfile, kokoro_onnx
# Execution context: Electron main at app/main.js; CLI bin/opendive.cjs; scripts/start.js orchestrates launch. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

from pathlib import Path
import json
import sys
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

work = Path(sys.argv[1])
lines = json.loads(Path(__file__).with_name("cut.json").read_text())["lines"]
k = Kokoro(str(work / "kokoro-v1.0.onnx"), str(work / "voices-v1.0.bin"))
v = 0.73 * k.get_voice_style("am_michael") + 0.27 * k.get_voice_style("am_fenrir")
for i, line in enumerate(lines):
    a, rate = k.create(line["text"], voice=v, speed=line["speed"], lang="en-us")
    x, y = np.flatnonzero(abs(a) > 0.004)[[0, -1]]
    a = a[max(0, x - 800) : y + 1300]
    a *= 0.85 / np.max(abs(a))
    sf.write(work / f"line{i}.wav", a, rate, subtype="PCM_16")
