"""Which agent the bridge runs: the jiuwen agent (the default) or the classic one (``OPENSKYDIVE_AGENT=classic``).

Apart from ``jiuwen_agent``, which needs openJiuwen, so that ``local_status`` (the doctor, Settings) can tell it
on a runtime that does not import.
"""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: bridge/openskydive_bridge/agent_choice.py
# Role: Task planning, agent orchestration, task/session loop or decision logic.
# Declarations: callables: chosen
# Imports/dependencies detected: .messages
# Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

from .messages import Message

AGENT_VARIABLE = "OPENSKYDIVE_AGENT"
BRAIN_VARIABLE = "OPENSKYDIVE_BRAIN"  # a realtime model as the agent's model (live_brain.BRAINS)
CHOICE = "jiuwen"
# The agent that was the default until the jiuwen agent became it (real_agent.RealAgent).
CLASSIC = "classic"
DEFAULT_CHOICES = ("", "default", CHOICE)


def chosen(env) -> bool:
    """Whether the bridge runs the jiuwen agent, the default, rather than the classic one (``OPENSKYDIVE_AGENT=classic``).

    Any other value is refused, not taken for the default: a misspelt choice would otherwise run the
    agent the user did not pick without a word (PR #6 coverage review).
    """
    value = (env.get(AGENT_VARIABLE) or "").strip().lower()
    if value in DEFAULT_CHOICES:
        return True
    if value == CLASSIC:
        return False
    raise ValueError(Message("failed.unknownAgent", variable=AGENT_VARIABLE, value=repr(value), classic=repr(CLASSIC), standard=repr(CHOICE)))
