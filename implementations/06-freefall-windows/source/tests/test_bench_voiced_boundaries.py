# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: tests/test_bench_voiced_boundaries.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: test_voiced_span_ends_at_the_last_sample_of_a_short_frame
# Imports/dependencies detected: struct, pytest, freefall.bench_live
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
import struct

import pytest

from freefall.bench_live import voiced_span


@pytest.mark.parametrize(("rate", "samples"), [(1000, 21), (20, 1)])
def test_voiced_span_ends_at_the_last_sample_of_a_short_frame(rate, samples):
    pcm = struct.pack("<h", 16000) * samples

    assert voiced_span(pcm, rate) == pytest.approx((0, samples / rate))
