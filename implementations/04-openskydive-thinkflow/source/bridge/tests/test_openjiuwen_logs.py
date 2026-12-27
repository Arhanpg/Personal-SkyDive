# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: bridge/tests/test_openjiuwen_logs.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: _allow, test_a_real_run_logs_only_to_the_scrubbed_stderr_and_writes_no_files
# Imports/dependencies detected: io, logging, sys, pytest, openjiuwen.core.common.logging, openjiuwen.core.common.logging.log_config, openskydive_bridge.real_agent, openskydive_bridge.redact
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
import io
import logging
import sys

import pytest

pytest.importorskip("computer_use_agent")

from openjiuwen.core.common.logging import llm_logger  # noqa: E402
from openjiuwen.core.common.logging.log_config import configure_log_config, get_log_config_snapshot  # noqa: E402

from openskydive_bridge.real_agent import RealAgent  # noqa: E402
from openskydive_bridge.redact import REDACTED, Redactor, scrub_stderr  # noqa: E402

KEY = "or-v1-3f9c2a7be41d90"


async def _allow(title: str, code: str) -> bool:
    return True


async def test_a_real_run_logs_only_to_the_scrubbed_stderr_and_writes_no_files(model_server, monkeypatch, tmp_path):
    api_base, _ = model_server
    env = {"OPENSKYDIVE_PROVIDER": "custom", "OPENSKYDIVE_API_BASE": api_base, "OPENSKYDIVE_MODEL": "m",
           "OPENSKYDIVE_API_KEY": KEY}
    root = logging.getLogger()
    handlers, level, openjiuwen_config = root.handlers[:], root.level, get_log_config_snapshot()
    stderr = io.StringIO()
    monkeypatch.setattr(sys, "stderr", stderr)
    monkeypatch.setattr(sys, "stdout", stderr)
    monkeypatch.chdir(tmp_path)
    agent = RealAgent(env)
    try:
        scrub_stderr(Redactor.from_env(env))
        await agent.run("Where is the Chrome icon?", "c", lambda kind, data: None, _allow)
        llm_logger.error(f"model call failed with key {KEY}")
    finally:
        await agent.close()
        root.handlers[:] = handlers
        root.setLevel(level)
        configure_log_config(openjiuwen_config)
    assert KEY not in stderr.getvalue()
    assert stderr.getvalue().count(f"failed with key {REDACTED}") == 1
    assert list(tmp_path.rglob("*")) == []
