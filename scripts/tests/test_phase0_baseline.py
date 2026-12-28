"""Unit tests for Phase 0 baseline validation (documentation only)."""
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from validate_phase0 import PHASE0, REQUIRED_DOCS, read_csv, validate


ROOT = Path(__file__).resolve().parents[2]
BASE = ROOT / PHASE0


class Phase0BaselineTests(unittest.TestCase):
    def test_required_documents_exist(self):
        missing = [name for name in REQUIRED_DOCS if not (BASE / name).is_file()]
        self.assertEqual([], missing)

    def test_capability_register_contains_42_unique_capabilities(self):
        rows = read_csv(BASE / "CAPABILITY_REGISTER.csv")
        ids = [row["capability_id"] for row in rows]
        self.assertEqual(42, len(rows))
        self.assertEqual(42, len(set(ids)))
        self.assertEqual("CAP-001", ids[0])
        self.assertEqual("CAP-042", ids[-1])

    def test_every_capability_has_acceptance_evidence(self):
        rows = read_csv(BASE / "CAPABILITY_REGISTER.csv")
        self.assertTrue(all(row["acceptance_evidence"].strip() for row in rows))

    def test_traceability_uses_known_capabilities(self):
        capability_ids = {
            row["capability_id"] for row in read_csv(BASE / "CAPABILITY_REGISTER.csv")
        }
        for row in read_csv(BASE / "REQUIREMENTS_TRACEABILITY.csv"):
            for capability_id in filter(None, row["capability_ids"].split(";")):
                self.assertIn(capability_id, capability_ids | {"N/A"})

    def test_traceability_has_unique_requirement_and_test_ids(self):
        rows = read_csv(BASE / "REQUIREMENTS_TRACEABILITY.csv")
        requirement_ids = [row["requirement_id"] for row in rows]
        test_ids = [row["planned_test_id"] for row in rows]
        self.assertEqual(len(requirement_ids), len(set(requirement_ids)))
        self.assertEqual(len(test_ids), len(set(test_ids)))

    def test_baseline_validator_passes(self):
        self.assertEqual([], validate(ROOT))


if __name__ == "__main__":
    unittest.main()
