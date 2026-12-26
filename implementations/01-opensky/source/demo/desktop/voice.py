"""Recreate the male voice. Only lines 1–6 were played into the VM."""

# PERSONAL SKYDIVE — SOURCE-FIRST FILE AUDIT
# Batch 83 | file 7 of 41
# File: demo/desktop/voice.py
# Purpose: Offline Kokoro voice generation for the scripted desktop demo.
# ZIP manifest SHA-256: 0560b92ca09648b8a9cfaeacca1dbc534e64bd863dd428e3ace6fc0f37ae5591
# Full review: implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_83.md
# Original source body preserved unchanged.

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
