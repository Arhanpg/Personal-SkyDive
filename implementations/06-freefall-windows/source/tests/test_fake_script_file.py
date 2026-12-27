"""`fake` replays a script from FREEFALL_FAKE_SCRIPT_FILE for offline benches.

A wrong path or a non-UTF-8 file used to escape as a raw OSError /
UnicodeDecodeError traceback from inside provider construction; the variable
is what the operator sets, so the error must name it.
"""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: tests/test_fake_script_file.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: test_missing_script_file_names_the_variable, test_non_utf8_script_file_names_the_variable, test_script_file_still_replays
# Imports/dependencies detected: pytest, freefall.providers.fake
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

import pytest

from freefall.providers.fake import create


def test_missing_script_file_names_the_variable(tmp_path, monkeypatch):
    monkeypatch.setenv("FREEFALL_FAKE_SCRIPT_FILE", str(tmp_path / "missing.txt"))
    with pytest.raises(ValueError, match="FREEFALL_FAKE_SCRIPT_FILE"):
        create("bench", None)


def test_non_utf8_script_file_names_the_variable(tmp_path, monkeypatch):
    path = tmp_path / "script.txt"
    path.write_bytes(b"\xff\xfe not utf-8 \x80")
    monkeypatch.setenv("FREEFALL_FAKE_SCRIPT_FILE", str(path))
    with pytest.raises(ValueError, match="FREEFALL_FAKE_SCRIPT_FILE"):
        create("bench", None)


def test_script_file_still_replays(tmp_path, monkeypatch):
    path = tmp_path / "script.txt"
    path.write_text('say "one"\n---\nsay "two"\n', encoding="utf-8")
    monkeypatch.setenv("FREEFALL_FAKE_SCRIPT_FILE", str(path))
    assert create("bench", None).scripts == ['say "one"\n', 'say "two"\n']
