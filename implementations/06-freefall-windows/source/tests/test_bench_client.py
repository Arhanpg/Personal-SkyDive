"""A failed bench client start must not leak the log file or the child."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: tests/test_bench_client.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: types/classes: _Hub; callables: test_client_up_closes_the_log_and_reaps_the_child_when_it_never_connects, tracking_open, tracking_exec, fast_sleep, scenario
# Imports/dependencies detected: asyncio, sys, pathlib, pytest, freefall.bench_live, freefall.config
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

import asyncio
import sys
from pathlib import Path

import pytest

from freefall.bench_live import Bench
from freefall.config import Config


class _Hub:
    sessions: set = set()


def test_client_up_closes_the_log_and_reaps_the_child_when_it_never_connects(tmp_path, monkeypatch):
    if sys.platform == "win32":
        fake = tmp_path / "freefall.cmd"
        fake.write_text("@exit /b 3\r\n", encoding="utf-8")
    else:
        fake = tmp_path / "freefall"
        fake.write_text("#!/bin/sh\nexit 3\n", encoding="utf-8")
        fake.chmod(0o755)
    bench = Bench(Config(), freefall=fake, fixture=tmp_path, out_dir=tmp_path)
    bench.hub = _Hub()

    opened = []
    real_open = Path.open

    def tracking_open(self, *args, **kwargs):
        fh = real_open(self, *args, **kwargs)
        opened.append(fh)
        return fh

    monkeypatch.setattr(Path, "open", tracking_open)

    procs = []
    real_exec = asyncio.create_subprocess_exec

    async def tracking_exec(*args, **kwargs):
        proc = await real_exec(*args, **kwargs)
        procs.append(proc)
        return proc

    async def fast_sleep(_seconds):
        return None

    monkeypatch.setattr(asyncio, "create_subprocess_exec", tracking_exec)
    monkeypatch.setattr(asyncio, "sleep", fast_sleep)

    async def scenario():
        with pytest.raises(RuntimeError):
            await bench.client_up(tmp_path / "client.log")

    asyncio.run(scenario())
    assert opened and all(fh.closed for fh in opened)
    assert procs and procs[0].returncode is not None
