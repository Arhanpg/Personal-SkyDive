"""Find quoted text in a request, in time that grows with its length also when quotes never close."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: bridge/openskydive_bridge/quoted_text.py
# Role: Local service, inter-process bridge, network transport, MCP or session protocol.
# Declarations: callables: closed_quotes
# Imports/dependencies detected: re, collections.abc
# Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
import re
from collections.abc import Iterator


def closed_quotes(lead: re.Pattern[str], quote: re.Pattern[str], text: str,
                  start: int) -> Iterator[tuple[re.Match[str], re.Match[str]]]:
    """Each ``lead`` that ends at a quote, with the quote. ``quote`` runs to the end of its line when nothing closes it."""
    read = start
    for before in lead.finditer(text, start):
        if before.end() < read:
            continue  # inside a quote, or in text that is known to have no closing mark
        if found := quote.match(text, before.end()):
            read = found.end()
            if found["closed"]:
                yield before, found
