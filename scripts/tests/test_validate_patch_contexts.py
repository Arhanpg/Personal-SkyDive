import tempfile
import unittest
from pathlib import Path

from scripts.validate_patch_contexts import parse_unified_diff, validate_patch


class PatchContextValidationTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.root = Path(self.temp.name)
        (self.root / "src").mkdir()
        (self.root / "src" / "sample.py").write_text(
            "alpha\nbeta\ngamma\n", encoding="utf-8"
        )

    def tearDown(self):
        self.temp.cleanup()

    def write_patch(self, text):
        patch = self.root / "change.patch"
        patch.write_text(text, encoding="utf-8")
        return patch

    def test_valid_hunk_counts_and_context(self):
        patch = self.write_patch(
            "diff --git a/src/sample.py b/src/sample.py\n"
            "index 1111111..2222222 100644\n"
            "--- a/src/sample.py\n"
            "+++ b/src/sample.py\n"
            "@@ -1,3 +1,3 @@\n"
            " alpha\n-beta\n+delta\n gamma\n"
        )
        result = validate_patch(patch, self.root)[0]
        self.assertTrue(result.counts_ok)
        self.assertTrue(result.context_matched)
        self.assertEqual(result.matched_source_line, 1)

    def test_rejects_stale_context(self):
        patch = self.write_patch(
            "diff --git a/src/sample.py b/src/sample.py\n"
            "--- a/src/sample.py\n+++ b/src/sample.py\n"
            "@@ -1,2 +1,2 @@\n alpha\n-old-value\n+new-value\n"
        )
        result = validate_patch(patch, self.root)[0]
        self.assertTrue(result.counts_ok)
        self.assertFalse(result.context_matched)

    def test_rejects_wrong_hunk_counts(self):
        patch = self.write_patch(
            "diff --git a/src/sample.py b/src/sample.py\n"
            "--- a/src/sample.py\n+++ b/src/sample.py\n"
            "@@ -1,3 +1,3 @@\n alpha\n-beta\n+delta\n"
        )
        self.assertFalse(validate_patch(patch, self.root)[0].counts_ok)

    def test_parses_multiple_hunks(self):
        patch = (
            "diff --git a/src/sample.py b/src/sample.py\n"
            "--- a/src/sample.py\n+++ b/src/sample.py\n"
            "@@ -1,1 +1,1 @@\n-alpha\n+first\n"
            "@@ -3,1 +3,1 @@\n-gamma\n+last\n"
        )
        self.assertEqual([h.old_start for h in parse_unified_diff(patch)], [1, 3])

    def test_new_file_hunk_accepts_empty_old_side(self):
        (self.root / "src" / "new.py").write_text("created\n", encoding="utf-8")
        patch = self.write_patch(
            "diff --git a/src/new.py b/src/new.py\n"
            "--- /dev/null\n+++ b/src/new.py\n"
            "@@ -0,0 +1,1 @@\n+created\n"
        )
        result = validate_patch(patch, self.root)[0]
        self.assertTrue(result.counts_ok)
        self.assertTrue(result.context_matched)


if __name__ == "__main__":
    unittest.main()
