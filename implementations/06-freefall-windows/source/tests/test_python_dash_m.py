# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: tests/test_python_dash_m.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: run_module, test_python_dash_m_prints_usage, test_python_dash_m_passes_the_exit_code_through
# Imports/dependencies detected: os, subprocess, sys, pathlib
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
import os
import subprocess
import sys
from pathlib import Path

SRC = Path(__file__).resolve().parents[1] / "src"


def run_module(tmp_path, *args):
    env = {**os.environ, "PYTHONPATH": str(SRC)}
    return subprocess.run(
        [sys.executable, "-m", "freefall", *args],
        cwd=tmp_path,
        env=env,
        capture_output=True,
        text=True,
        timeout=60,
    )


def test_python_dash_m_prints_usage(tmp_path):
    result = run_module(tmp_path, "--help")
    assert result.returncode == 0, result.stderr
    assert "usage" in result.stdout.lower()


def test_python_dash_m_passes_the_exit_code_through(tmp_path):
    # replay on a folder with no runs returns 1 from main() (no SystemExit),
    # so this fails if __main__ drops main()'s return value.
    runs = tmp_path / "runs"
    runs.mkdir()
    result = run_module(tmp_path, "replay", str(runs))
    assert result.returncode == 1, result.stderr
    assert "no runs in" in result.stdout
