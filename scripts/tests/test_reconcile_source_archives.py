import csv
import hashlib
import sys
import tempfile
import unittest
import zipfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from reconcile_source_archives import archive_relative, reconcile, safe_local_file, strip_audit_header


class HeaderTests(unittest.TestCase):
    def test_strips_line_comment_header_and_preserves_source(self):
        data = (b"# PERSONAL SKYDIVE \xe2\x80\x94 STATIC FILE AUDIT\n# File: x.py\n\nprint('ok')\n")
        self.assertEqual(strip_audit_header(data), b"print('ok')\n")

    def test_strips_block_comment_but_preserves_original_doc_comment(self):
        data = (b"/**\n * PERSONAL SKYDIVE \xe2\x80\x94 STATIC FILE AUDIT\n */\n\n"
                b"/** original */\nexport const a = 1;\n")
        self.assertEqual(strip_audit_header(data), b"/** original */\nexport const a = 1;\n")

    def test_preserves_python_docstring_before_line_header(self):
        data = (b'"""original"""\n# PERSONAL SKYDIVE \xe2\x80\x94 STATIC FILE AUDIT\n'
                b"# details\n\nimport os\n")
        self.assertEqual(strip_audit_header(data), b'"""original"""\nimport os\n')

    def test_preserves_non_utf8_and_unannotated_bytes(self):
        binary = b"\xff\x00"
        plain = b"print('unchanged')\n"
        self.assertIs(strip_audit_header(binary), binary)
        self.assertIs(strip_audit_header(plain), plain)


class PathTests(unittest.TestCase):
    def test_archive_root_is_removed(self):
        self.assertEqual(archive_relative("root/src/a.py", "root"), "src/a.py")

    def test_outside_root_is_ignored(self):
        self.assertIsNone(archive_relative("other/a.py", "root"))

    def test_traversal_and_windows_paths_are_rejected(self):
        for name in ("root/../a", "/root/a", r"root\..\a", "root/C:/a"):
            with self.subTest(name=name):
                self.assertIsNone(archive_relative(name, "root"))

    def test_local_symlinks_and_traversal_are_rejected(self):
        with tempfile.TemporaryDirectory() as tmp:
            source = Path(tmp) / "source"
            source.mkdir()
            real = source / "real.py"
            real.write_text("pass\n")
            link = source / "link.py"
            try:
                link.symlink_to(real)
            except (OSError, NotImplementedError):
                self.skipTest("symlinks unavailable")
            self.assertIsNone(safe_local_file(source, "link.py"))
            self.assertIsNone(safe_local_file(source, "../outside.py"))


class ReconcileTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)
        self.project = "09-opendive-bothari"
        self.directory = self.root / "implementations" / self.project
        self.source = self.directory / "source"
        self.source.mkdir(parents=True)
        (self.directory / "UPLOADED_ARCHIVE.txt").write_text(
            "Source root within ZIP: bundle\n", encoding="utf-8"
        )
        (self.root / "docs").mkdir()

    def tearDown(self):
        self.tmp.cleanup()

    def manifest(self, rows):
        fields = ["path", "annotated", "sha256_before"]
        with (self.directory / "FILE_AUDIT.csv").open("w", newline="", encoding="utf-8") as f:
            writer = csv.DictWriter(f, fieldnames=fields)
            writer.writeheader()
            writer.writerows(rows)

    def archive(self, members):
        path = self.root / "snapshot.zip"
        with zipfile.ZipFile(path, "w") as z:
            for name, data in members.items():
                z.writestr("bundle/" + name, data)
        return path

    def test_header_annotated_source_matches_archive(self):
        original = b"/** original */\nexport const x = 1;\n"
        target = self.source / "src" / "file.ts"
        target.parent.mkdir()
        target.write_bytes(b"/**\n * PERSONAL SKYDIVE \xe2\x80\x94 STATIC FILE AUDIT\n */\n\n" + original)
        self.manifest([{"path": "src/file.ts", "annotated": "true", "sha256_before": hashlib.sha256(original).hexdigest()}])
        rows = reconcile(self.root, self.project, self.archive({"src/file.ts": original}), {})
        self.assertIn("MATCH_AFTER_HEADER_STRIP", [r["status"] for r in rows])

    def test_existing_content_mismatch_is_reported_without_modification(self):
        original, old = b"original", b"existing-different"
        target = self.source / "src" / "app.js"
        target.parent.mkdir()
        target.write_bytes(old)
        self.manifest([{"path": "src/app.js", "annotated": "false", "sha256_before": hashlib.sha256(original).hexdigest()}])
        rows = reconcile(self.root, self.project, self.archive({"src/app.js": original}), {})
        self.assertIn("LOCAL_HASH_MISMATCH", [r["status"] for r in rows])
        self.assertEqual(target.read_bytes(), old)

    def test_archive_manifest_hash_mismatch_is_detected(self):
        self.manifest([{"path": "src/a", "annotated": "false", "sha256_before": hashlib.sha256(b"expected").hexdigest()}])
        rows = reconcile(self.root, self.project, self.archive({"src/a": b"different"}), {})
        self.assertIn("ARCHIVE_HASH_MISMATCH", [r["status"] for r in rows])

    def test_binary_asset_requires_matching_binary_manifest(self):
        payload = b"\x00binary"
        self.manifest([{"path": "assets/a.bin", "annotated": "false", "sha256_before": hashlib.sha256(payload).hexdigest()}])
        full_path = f"implementations/{self.project}/source/assets/a.bin"
        rows = reconcile(self.root, self.project, self.archive({"assets/a.bin": payload}), {full_path: hashlib.sha256(payload).hexdigest()})
        self.assertIn("BINARY_MANIFESTED_NOT_IMPORTED", [r["status"] for r in rows])

    def test_missing_manifest_entry_is_detected(self):
        self.manifest([])
        rows = reconcile(self.root, self.project, self.archive({"unlisted.txt": b"x"}), {})
        self.assertIn("UNMANIFESTED_ARCHIVE_MEMBER", [r["status"] for r in rows])

    def test_unsafe_manifest_path_is_detected(self):
        payload = b"x"
        self.manifest([{"path": "../escape", "annotated": "false", "sha256_before": hashlib.sha256(payload).hexdigest()}])
        rows = reconcile(self.root, self.project, self.archive({"inside.txt": payload}), {})
        self.assertIn("UNSAFE_MANIFEST_PATH", [r["status"] for r in rows])


if __name__ == "__main__":
    unittest.main()
