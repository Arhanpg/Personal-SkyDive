#!/usr/bin/env python3
"""Read-only validator for unified-diff hunk counts and old-side source context.

Example:
  python scripts/validate_patch_contexts.py --patch fix.patch --source-root /path/to/upstream
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from dataclasses import asdict, dataclass
from pathlib import Path

HUNK_RE = re.compile(r"^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@")
DIFF_RE = re.compile(r"^diff --git a/(.+) b/(.+)$")


@dataclass
class Hunk:
    old_path: str
    new_path: str
    old_start: int
    old_expected: int
    new_start: int
    new_expected: int
    old_lines: list[str]
    new_lines: list[str]
    patch_line: int


@dataclass
class HunkResult:
    old_path: str
    patch_line: int
    old_expected: int
    old_actual: int
    new_expected: int
    new_actual: int
    counts_ok: bool
    context_matched: bool
    matched_source_line: int | None
    error: str | None = None


def _path_after_prefix(value: str, prefix: str) -> str:
    return value[len(prefix):] if value.startswith(prefix) else value


def parse_unified_diff(text: str) -> list[Hunk]:
    """Parse file and hunk blocks from a standard unified Git diff."""
    lines = text.splitlines()
    hunks: list[Hunk] = []
    old_path: str | None = None
    new_path: str | None = None
    index = 0

    while index < len(lines):
        diff_match = DIFF_RE.match(lines[index])
        if diff_match:
            old_path, new_path = diff_match.groups()
            index += 1
            continue
        if lines[index].startswith("--- "):
            old_path = _path_after_prefix(lines[index][4:], "a/")
            index += 1
            continue
        if lines[index].startswith("+++ "):
            new_path = _path_after_prefix(lines[index][4:], "b/")
            index += 1
            continue

        match = HUNK_RE.match(lines[index])
        if not match:
            index += 1
            continue
        if old_path is None or new_path is None:
            raise ValueError(f"hunk at patch line {index + 1} has no file header")

        old_start = int(match.group(1))
        old_expected = int(match.group(2) or 1)
        new_start = int(match.group(3))
        new_expected = int(match.group(4) or 1)
        patch_line = index + 1
        old_lines: list[str] = []
        new_lines: list[str] = []
        index += 1

        while index < len(lines):
            line = lines[index]
            if line.startswith("@@ ") or line.startswith("diff --git "):
                break
            if line.startswith("\\ No newline at end of file"):
                index += 1
                continue
            if line.startswith(" "):
                old_lines.append(line[1:])
                new_lines.append(line[1:])
            elif line.startswith("-"):
                old_lines.append(line[1:])
            elif line.startswith("+"):
                new_lines.append(line[1:])
            else:
                if line.startswith(("index ", "--- ", "+++ ")):
                    break
                raise ValueError(f"unexpected diff line at patch line {index + 1}: {line!r}")
            index += 1

        hunks.append(Hunk(old_path, new_path, old_start, old_expected,
                          new_start, new_expected, old_lines, new_lines, patch_line))
    return hunks


def _find_contiguous(source_lines: list[str], expected: list[str]) -> int | None:
    if not expected:
        return 1
    for offset in range(len(source_lines) - len(expected) + 1):
        if source_lines[offset:offset + len(expected)] == expected:
            return offset + 1
    return None


def validate_patch(patch_path: Path, source_root: Path) -> list[HunkResult]:
    patch_text = patch_path.read_text(encoding="utf-8")
    results: list[HunkResult] = []
    for hunk in parse_unified_diff(patch_text):
        counts_ok = (len(hunk.old_lines) == hunk.old_expected
                     and len(hunk.new_lines) == hunk.new_expected)
        if hunk.old_path == "/dev/null":
            matched_line = 1 if not hunk.old_lines else None
            error = None if not hunk.old_lines else "new-file hunk unexpectedly has old lines"
        else:
            source_path = source_root / hunk.old_path
            if not source_path.is_file():
                matched_line, error = None, f"source file not found: {source_path}"
            else:
                try:
                    source_lines = source_path.read_text(encoding="utf-8").splitlines()
                    matched_line = _find_contiguous(source_lines, hunk.old_lines)
                    error = None if matched_line is not None else "old-side context not found"
                except UnicodeDecodeError as exc:
                    matched_line, error = None, f"source is not UTF-8 text: {exc}"
        results.append(HunkResult(
            hunk.old_path, hunk.patch_line, hunk.old_expected, len(hunk.old_lines),
            hunk.new_expected, len(hunk.new_lines), counts_ok,
            matched_line is not None, matched_line, error))
    return results


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--patch", required=True, type=Path, help="unified Git patch")
    parser.add_argument("--source-root", required=True, type=Path,
                        help="root of matching upstream checkout")
    args = parser.parse_args()
    try:
        results = validate_patch(args.patch, args.source_root)
    except (OSError, ValueError) as exc:
        print(json.dumps({"ok": False, "error": str(exc)}, indent=2))
        return 2

    passed = sum(item.counts_ok and item.context_matched for item in results)
    ok = bool(results) and passed == len(results)
    print(json.dumps({
        "ok": ok,
        "patch": str(args.patch),
        "source_root": str(args.source_root),
        "hunks": len(results),
        "passed": passed,
        "results": [asdict(item) for item in results],
    }, indent=2))
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
