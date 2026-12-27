"""Pointer lane: the move threshold must compare against the last sent point.

A step smaller than MOVE_MIN_PX is dropped on purpose, but the pointer only
moves when a `move` line is sent. Remembering a dropped step as the new
reference makes every later small step look small too, so slow motion never
reaches the target.
"""
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: tests/test_gestures.py
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: callables: test_small_moves_accumulate_instead_of_being_lost, test_jitter_around_the_last_sent_point_is_still_dropped
# Imports/dependencies detected: freefall.point.gestures, freefall.point.wire
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.

from freefall.point.gestures import Gesture, Lane
from freefall.point.wire import Rect


def test_small_moves_accumulate_instead_of_being_lost():
    lane = Lane(Rect(0, 0, 300, 200))
    sent = []
    for i in range(11):  # eleven 2-px steps: 20 px of real motion
        sent += lane.lines(Gesture("move", i * 2 / 300, 0.5))
    assert sent == ["move 0 100", "move 4 100", "move 8 100", "move 12 100", "move 16 100", "move 20 100"]
    assert lane.cursor == (20, 100)


def test_jitter_around_the_last_sent_point_is_still_dropped():
    lane = Lane(Rect(0, 0, 300, 200))
    assert lane.lines(Gesture("move", 0.5, 0.5)) == ["move 150 100"]
    assert lane.lines(Gesture("move", 0.5033, 0.5)) == []  # 1 px
    assert lane.lines(Gesture("move", 0.5, 0.5)) == []  # back to the sent point
    assert lane.cursor == (150, 100)
