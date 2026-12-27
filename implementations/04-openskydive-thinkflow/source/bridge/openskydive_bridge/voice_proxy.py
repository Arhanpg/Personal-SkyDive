"""Which proxy a cloud voice connects through."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: bridge/openskydive_bridge/voice_proxy.py
# Role: Voice capture, speech recognition, voice activity detection or spoken interaction.
# Declarations: callables: proxy_for
# Imports/dependencies detected: urllib.parse, urllib.request, .model_config
# Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

from urllib.parse import urlsplit
from urllib.request import getproxies, proxy_bypass

from .model_config import on_this_computer

WINDOWS_SOCKS = "socks://"


def proxy_for(url: str) -> str | bool | None:
    """None: no proxy. True: websockets' own choice, which refuses the form that Windows gives its SOCKS setting in."""
    if on_this_computer(url):
        return None
    socks = getproxies().get("socks", "")
    if not socks.startswith(WINDOWS_SOCKS) or proxy_bypass(urlsplit(url).netloc):
        return True
    return "socks5h://" + socks.removeprefix(WINDOWS_SOCKS)
