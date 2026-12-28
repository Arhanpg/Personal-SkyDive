#!/usr/bin/env python3
"""Read-only integrity reconciliation for the ten Personal-SkyDive ZIP snapshots.

Run from a Personal-SkyDive checkout, supplying each original archive as:
  python scripts/reconcile_source_archives.py \\
    --archive 01-opensky=/archives/opensky-main.zip \\
    --archive 02-open-skydive-valen=/archives/open-skydive-main.zip \\
    --report-csv /tmp/source-reconciliation.csv

The verifier compares ZIP members with FILE_AUDIT.csv sha256_before values and
with the imported source tree. For annotated files it strips the inserted audit
header in memory only. It never extracts, edits, or overwrites source files.
"""
from __future__ import annotations

import argparse
import csv
import hashlib
import re
import sys
import zipfile
from collections import Counter
from pathlib import Path, PurePosixPath

PROJECTS = {
    "01-opensky", "02-open-skydive-valen", "03-windows-skydive",
    "04-openskydive-thinkflow", "05-localdive", "06-freefall-windows",
    "07-zerodrag", "08-opendive-elreco", "09-opendive-bothari", "10-jiwa",
}
MARKER = "PERSONAL SKYDIVE — STATIC FILE AUDIT"
CRITICAL = {
    "ARCHIVE_MEMBER_MISSING", "ARCHIVE_HASH_MISMATCH", "LOCAL_FILE_MISSING",
    "LOCAL_HASH_MISMATCH", "UNMANIFESTED_ARCHIVE_MEMBER", "UNSAFE_ARCHIVE_PATH",
    "UNSAFE_LOCAL_PATH", "UNSAFE_MANIFEST_PATH", "DUPLICATE_MANIFEST_PATH",
    "DUPLICATE_ARCHIVE_PATH",
}
FIELDS = ("project", "path", "status", "archive_sha256", "manifest_sha256", "local_sha256")


def digest(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def strip_audit_header(data: bytes) -> bytes:
    """Remove exactly one injected line/block audit header without changing source files."""
    try:
        text = data.decode("utf-8")
    except UnicodeDecodeError:
        return data
    at = text.find(MARKER)
    if at < 0:
        return data
    for opener, closer in (("/*", "*/"), ("<!--", "-->")):
        start = text.rfind(opener, 0, at)
        previous_close = text.rfind(closer, 0, at)
        if start >= 0 and start > previous_close:
            close = text.find(closer, at)
            if close < 0:
                return data
            end = close + len(closer)
            if text.startswith("\r\n\r\n", end):
                end += 4
            elif text.startswith("\n\n", end):
                end += 2
            elif text.startswith("\r\n", end):
                end += 2
            elif text.startswith("\n", end):
                end += 1
            return (text[:start] + text[end:]).encode("utf-8")
    start = text.rfind("\n", 0, at) + 1
    boundary = re.search(r"\r?\n[ \t]*\r?\n", text[at:])
    end = at + boundary.end() if boundary else (text.find("\n", at) + 1 or len(text))
    return (text[:start] + text[end:]).encode("utf-8")


def archive_relative(member: str, root: str) -> str | None:
    if "\\" in member or "\x00" in member:
        return None
    path = PurePosixPath(member)
    if path.is_absolute() or ".." in path.parts:
        return None
    name = path.as_posix().rstrip("/")
    prefix = root.rstrip("/") + "/"
    if not name.startswith(prefix):
        return None
    rel = PurePosixPath(name[len(prefix):])
    if not rel.parts or rel.is_absolute() or ".." in rel.parts or any(":" in p for p in rel.parts):
        return None
    return rel.as_posix()


def unsafe_path(value: str) -> bool:
    path = PurePosixPath(value)
    return "\\" in value or "\x00" in value or path.is_absolute() or ".." in path.parts or any(":" in p for p in path.parts)


def load_source_root(project_dir: Path) -> str:
    meta = project_dir / "UPLOADED_ARCHIVE.txt"
    for line in meta.read_text(encoding="utf-8-sig").splitlines():
        key, sep, value = line.partition(":")
        if sep and key.strip().lower() == "source root within zip":
            root = value.strip().strip("/\\")
            p = PurePosixPath(root)
            if not root or p.is_absolute() or ".." in p.parts or "\\" in root or ":" in root:
                raise ValueError(f"Unsafe ZIP source root: {root!r}")
            return root
    raise ValueError(f"Source root not declared in {meta}")


def safe_local_file(source_dir: Path, rel: str) -> Path | None:
    p = PurePosixPath(rel)
    if p.is_absolute() or not p.parts or ".." in p.parts or any(":" in part for part in p.parts):
        return None
    if source_dir.is_symlink():
        return None
    root = source_dir.resolve()
    current = source_dir
    for part in p.parts:
        current = current / part
        if current.is_symlink():
            return None
    try:
        return current if current.resolve(strict=False).is_relative_to(root) else None
    except (OSError, RuntimeError):
        return None


def load_binary_hashes(repo_root: Path) -> dict[str, str]:
    manifest = repo_root / "docs" / "SOURCE_BINARY_ASSET_MANIFEST.csv"
    if not manifest.is_file():
        return {}
    with manifest.open(encoding="utf-8-sig", newline="") as stream:
        return {r["path"].strip(): r["sha256"].strip().lower()
                for r in csv.DictReader(stream) if r.get("path") and r.get("sha256")}


def reconcile(repo_root: Path, project: str, archive_path: Path, binary_hashes: dict[str, str]) -> list[dict[str, str]]:
    project_dir = repo_root / "implementations" / project
    source_dir = project_dir / "source"
    root = load_source_root(project_dir)
    with (project_dir / "FILE_AUDIT.csv").open(encoding="utf-8-sig", newline="") as stream:
        rows = list(csv.DictReader(stream))

    results: list[dict[str, str]] = []
    manifest: dict[str, dict[str, str]] = {}
    for row in rows:
        rel = row.get("path", "").strip()
        if not rel:
            continue
        if unsafe_path(rel):
            results.append({"project": project, "path": rel, "status": "UNSAFE_MANIFEST_PATH"})
            continue
        if rel in manifest:
            results.append({"project": project, "path": rel, "status": "DUPLICATE_MANIFEST_PATH"})
        manifest[rel] = row

    with zipfile.ZipFile(archive_path) as archive:
        members: dict[str, zipfile.ZipInfo] = {}
        for info in archive.infolist():
            if info.is_dir():
                continue
            rel = archive_relative(info.filename, root)
            if rel is None:
                if unsafe_path(info.filename):
                    results.append({"project": project, "path": info.filename, "status": "UNSAFE_ARCHIVE_PATH"})
                continue
            if rel in members:
                results.append({"project": project, "path": rel, "status": "DUPLICATE_ARCHIVE_PATH"})
            members[rel] = info

        for rel, row in manifest.items():
            info = members.get(rel)
            expected = row.get("sha256_before", "").strip().lower()
            if info is None:
                results.append({"project": project, "path": rel, "status": "ARCHIVE_MEMBER_MISSING", "manifest_sha256": expected})
                continue
            archived = archive.read(info)
            archive_hash = digest(archived)
            if not expected or archive_hash != expected:
                results.append({"project": project, "path": rel, "status": "ARCHIVE_HASH_MISMATCH", "archive_sha256": archive_hash, "manifest_sha256": expected})
                continue
            local = safe_local_file(source_dir, rel)
            if local is None:
                results.append({"project": project, "path": rel, "status": "UNSAFE_LOCAL_PATH", "archive_sha256": archive_hash, "manifest_sha256": expected})
                continue
            full_path = (Path("implementations") / project / "source" / PurePosixPath(rel)).as_posix()
            if not local.is_file():
                binary_hash = binary_hashes.get(full_path, "")
                status = "BINARY_MANIFESTED_NOT_IMPORTED" if binary_hash == archive_hash else "LOCAL_FILE_MISSING"
                results.append({"project": project, "path": rel, "status": status, "archive_sha256": archive_hash, "manifest_sha256": expected})
                continue
            local_bytes = local.read_bytes()
            local_hash = digest(local_bytes)
            comparable = strip_audit_header(local_bytes) if row.get("annotated", "").strip().lower() == "true" else local_bytes
            status = "MATCH_UNMODIFIED" if local_hash == archive_hash else (
                "MATCH_AFTER_HEADER_STRIP" if digest(comparable) == archive_hash else "LOCAL_HASH_MISMATCH"
            )
            results.append({"project": project, "path": rel, "status": status, "archive_sha256": archive_hash, "manifest_sha256": expected, "local_sha256": local_hash})

        for rel, info in members.items():
            if rel not in manifest:
                results.append({"project": project, "path": rel, "status": "UNMANIFESTED_ARCHIVE_MEMBER", "archive_sha256": digest(archive.read(info))})
    for row in results:
        for field in FIELDS:
            row.setdefault(field, "")
    return results


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo-root", type=Path, default=Path.cwd())
    parser.add_argument("--archive", action="append", default=[], metavar="PROJECT_ID=ZIP_PATH")
    parser.add_argument("--report-csv", type=Path)
    args = parser.parse_args(argv)
    archives: dict[str, Path] = {}
    for value in args.archive:
        project, sep, filename = value.partition("=")
        if not sep or project not in PROJECTS or not filename or project in archives:
            parser.error("use one PROJECT_ID=ZIP_PATH per project; valid IDs: " + ", ".join(sorted(PROJECTS)))
        archives[project] = Path(filename).expanduser()
    if not archives:
        parser.error("provide at least one --archive PROJECT_ID=ZIP_PATH")

    repo_root = args.repo_root.resolve()
    binary_hashes = load_binary_hashes(repo_root)
    all_rows: list[dict[str, str]] = []
    for project, archive in archives.items():
        if not archive.is_file():
            print(f"ERROR {project}: archive not found: {archive}", file=sys.stderr)
            return 2
        try:
            project_rows = reconcile(repo_root, project, archive.resolve(), binary_hashes)
        except (OSError, ValueError, RuntimeError, zipfile.BadZipFile, csv.Error) as exc:
            print(f"ERROR {project}: {exc}", file=sys.stderr)
            return 2
        all_rows.extend(project_rows)
        counts = Counter(row["status"] for row in project_rows)
        print(f"\n{project}")
        for status, count in sorted(counts.items()):
            print(f"  {status}: {count}")

    counts = Counter(row["status"] for row in all_rows)
    print("\nTOTAL")
    for status, count in sorted(counts.items()):
        print(f"  {status}: {count}")
    if args.report_csv:
        target = args.report_csv.expanduser()
        target.parent.mkdir(parents=True, exist_ok=True)
        with target.open("x", encoding="utf-8", newline="") as stream:
            writer = csv.DictWriter(stream, fieldnames=FIELDS)
            writer.writeheader()
            writer.writerows(all_rows)
        print(f"\nDetailed report: {target}")
    failures = sum(counts[name] for name in CRITICAL)
    print("\nResult: " + ("MISMATCHES FOUND" if failures else "NO CRITICAL MISMATCHES"))
    print("Read-only verification; no source or archive file was modified.")
    return 2 if failures else 0


if __name__ == "__main__":
    raise SystemExit(main())
