"""Stand-ins for the area mode's input by kind and the overlay's answer to ``hands`` busy."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: bridge/tests/desk_fakes.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: types/classes: StillDesk; callables: overlay_ready, overlay_freed, __init__, pointer, since, left_down, keys
# Imports/dependencies detected: none detected
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.


class StillDesk:
    """A desk nobody touches: the pointer stays put, no key, wheel or other button, the left button up."""

    def __init__(self, at=(300.0, 200.0)):
        self.at = at

    def pointer(self):
        return self.at

    def since(self, kind):
        return 1e9

    def left_down(self):
        return False

    def keys(self):
        return None


async def overlay_ready(agreement, seconds):
    return None


def overlay_freed(agreement):
    return None
