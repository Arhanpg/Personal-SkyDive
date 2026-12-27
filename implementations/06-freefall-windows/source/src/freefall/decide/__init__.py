"""Decider registry.

Specs:
  local                          offline heuristics (default, no network)
  openai:gpt-6-luna              OpenAI Decisions API
  gemini-decision[:<model>]      Google Gemini Decisions API (gemini-decision-2
                                 by default, or gemini-decision-1); also
                                 spelled gemini:gemini-decision-2
  structured:<provider spec>     JSON answers from any provider, e.g.
                                 structured:openrouter:google/gemini-2.5-flash
  jev[:<model>]                  TypeSafe Jev (optional)
  jev:openrouter:<model>         Jev through OpenRouter's Decisions API,
                                 e.g. jev:openrouter:typesafe/jev-1.14
  nemotron[:<model>]             NVIDIA Nemotron 3.5 Decision on your own
                                 vLLM or SGLang server (text only, no key)
"""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/freefall/decide/__init__.py
# Role: Project support file; inspect the path and project documentation for its exact role.
# Declarations: callables: get_decider
# Imports/dependencies detected: __future__, importlib, ..config, ..providers, .base
# Execution context: Python CLI/brain at freefall.cli:main; Rust/Tauri Windows GUI under clients/windows-app/src-tauri. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

from __future__ import annotations

import importlib

from ..config import Config, ConfigError, split_spec
from ..providers import instantiate
from .base import Answer, Decider, Question

__all__ = ["get_decider", "Answer", "Decider", "Question", "DECIDERS"]

DECIDERS: dict[str, str] = {
    "local": "local",
    "heuristic": "local",
    "none": "local",
    "fake": "fake",
    "openai": "openai_decisions",
    "openai-decisions": "openai_decisions",
    "decisions": "openai_decisions",
    "gemini-decision": "gemini_decisions",
    # gemini:gemini-decision-2, spelled like openai:gpt-6-luna (public #1564, VIKSIT-GARG).
    "gemini": "gemini_decisions",
    "structured": "structured",
    "jev": "jev",
    "typesafe": "jev",
    "nemotron": "nemotron",
}


def get_decider(spec: str, config: Config | None = None) -> Decider:
    config = config or Config()
    kind, rest = split_spec(spec)
    mod_name = DECIDERS.get(kind)
    if mod_name is None:
        raise ConfigError(f"unknown decider {kind!r}; known: {', '.join(sorted(DECIDERS))}")
    try:
        module = importlib.import_module(f"{__name__}.{mod_name}")
    except ModuleNotFoundError as exc:
        raise ConfigError(f"decider {kind!r} is not available in this build ({exc.name})") from exc
    return instantiate(module, "Decider", rest, config)
