"""Carry out a request that is plain enough for the parser. No model decides anything here."""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: src/localdive/agent/instant.py
# Role: Task planning, agent orchestration, task/session loop or decision logic.
# Declarations: callables: carry_out, _run, _pointing
# Imports/dependencies detected: dataclasses, localdive.agent.commands, localdive.agent.executor, localdive.agent.result, localdive.safety.killswitch
# Execution context: Python CLI entry point is localdive.cli:main; npm wrapper is under npm/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

from dataclasses import asdict

from localdive.agent.commands import Command
from localdive.agent.executor import Executor
from localdive.agent.result import AgentResult, failure
from localdive.safety.killswitch import StoppedError


def carry_out(commands: list[Command], executor: Executor, *, show: bool = False) -> AgentResult:
    """Run the commands one after another and end at the first one that does not work."""
    executor.stop.reset()
    if show:
        # The later controls are often not on the screen yet, so the first one is the answer.
        commands = [_pointing(commands[0])]
    executor.bus.emit("plan", commands=[str(command) for command in commands])
    result = _run(commands, executor, show)
    executor.bus.emit("status", status="Done" if result.ok else "Stopped")
    executor.bus.emit("done", **asdict(result))
    return result


def _run(commands: list[Command], executor: Executor, show: bool) -> AgentResult:
    done: list[str] = []
    for number, command in enumerate(commands, start=1):
        executor.bus.emit("step", step=number, max_steps=len(commands))
        executor.step = number
        if show and command.action != "point":
            # There is nothing to point at, for example for a shortcut.
            done.append(f"{str(command)[0].upper()}{str(command)[1:]}.")
            continue
        try:
            result = executor.run(command)
        except StoppedError as exc:
            return failure(exc, number)
        if not result.ok:
            before = f" Done before that: {' '.join(done)}" if done else ""
            return AgentResult(
                False, result.error, number, f"{result.reason}{before}".strip(), result.code,
                result.fix,
            )  # fmt: skip
        done.append(result.summary)
    return AgentResult(True, " ".join(done), len(commands), code="done")


def _pointing(command: Command) -> Command:
    if command.action in {"goto", "press", "wait"} or not command.target:
        return command
    return Command("point", command.target)
