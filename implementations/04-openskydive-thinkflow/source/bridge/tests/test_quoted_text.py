"""Quoted text in a request, read once also when quotes never close."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: bridge/tests/test_quoted_text.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: test_each_closed_quote_is_found_once, test_the_search_can_start_after_a_quote
# Imports/dependencies detected: re, pytest, openskydive_bridge.quoted_text
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
import re

import pytest

from openskydive_bridge.quoted_text import closed_quotes

MARK, QUOTE = re.compile(r"(?=“)"), re.compile(r"“(?P<words>[^”\n]+)(?P<closed>”?)")


@pytest.mark.parametrize("text,found", [
    ("“a”“b” “c”", ["a", "b", "c"]), ("“a “b” c”", ["a “b"]), ("“a\n“b”", ["b"]), ("“”“b”", ["b"]), ("“a “b “c", []), ("none", []),
])
def test_each_closed_quote_is_found_once(text, found):
    assert [quote["words"] for _, quote in closed_quotes(MARK, QUOTE, text, 0)] == found


def test_the_search_can_start_after_a_quote():
    assert [quote["words"] for _, quote in closed_quotes(MARK, QUOTE, "“a”“b”", 3)] == ["b"]
