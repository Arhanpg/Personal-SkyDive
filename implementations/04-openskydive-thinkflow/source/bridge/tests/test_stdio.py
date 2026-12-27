# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: bridge/tests/test_stdio.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: test_only_the_bridge_itself_can_write_to_stdout
# Imports/dependencies detected: subprocess, sys
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
import subprocess
import sys

PROGRAM = """
import os, sys
from openskydive_bridge.stdio import claim_stdout
events = claim_stdout()
print("library chatter")
os.write(1, b"raw chatter\\n")
events.write("event line\\n")
events.flush()
"""


def test_only_the_bridge_itself_can_write_to_stdout():
    result = subprocess.run([sys.executable, "-c", PROGRAM], capture_output=True, text=True, timeout=10)
    assert result.stdout == "event line\n"
    assert "library chatter" in result.stderr and "raw chatter" in result.stderr
