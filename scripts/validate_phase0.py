#!/usr/bin/env python3
"""Validate the Phase 0 product baseline and requirements traceability.

This checks documentation integrity only. It does not build or test the desktop app.
"""
from __future__ import annotations

import argparse
import csv
import re
from pathlib import Path

PHASE0 = Path("docs/PHASE_0")
REQUIRED_DOCS = (
    "README.md",
    "PRODUCT_CHARTER.md",
    "THREAT_MODEL.md",
    "DATA_CLASSIFICATION_AND_FLOWS.md",
    "ABUSE_CASES.md",
    "SOURCE_AND_LICENSING_BASELINE.md",
    "DECISION_LOG.md",
    "EXIT_CRITERIA.md",
    "SOFTWARE_REQUIREMENTS_SPECIFICATION.md",
    "TEST_STRATEGY.md",
    "CAPABILITY_REGISTER.csv",
    "REQUIREMENTS_TRACEABILITY.csv",
)


def read_csv(path: Path) -> list[dict[str, str]]:
    with path.open("r", encoding="utf-8-sig", newline="") as handle:
        return list(csv.DictReader(handle))


def validate(root: Path) -> list[str]:
    errors: list[str] = []
    base = root / PHASE0
    for name in REQUIRED_DOCS:
        if not (base / name).is_file():
            errors.append(f"Missing required Phase 0 file: {PHASE0 / name}")
    if errors:
        return errors

    capabilities = read_csv(base / "CAPABILITY_REGISTER.csv")
    trace = read_csv(base / "REQUIREMENTS_TRACEABILITY.csv")

    capability_ids = [row.get("capability_id", "").strip() for row in capabilities]
    if len(capabilities) != 42:
        errors.append(f"Expected 42 capability rows; found {len(capabilities)}")
    if len(set(capability_ids)) != len(capability_ids):
        errors.append("Capability IDs must be unique")
    expected_ids = {f"CAP-{number:03d}" for number in range(1, 43)}
    if set(capability_ids) != expected_ids:
        errors.append("Capability register must contain CAP-001 through CAP-042 exactly")

    required_capability_fields = (
        "name", "priority", "phase", "platform", "status",
        "acceptance_evidence", "owner",
    )
    for index, row in enumerate(capabilities, start=2):
        for field in required_capability_fields:
            if not row.get(field, "").strip():
                errors.append(f"Capability CSV row {index}: {field} is blank")
        if row.get("priority") not in {"P0", "P1", "P2"}:
            errors.append(f"Capability CSV row {index}: invalid priority")
        phases = row.get("phase", "").split("-")
        try:
            phase_numbers = [int(value) for value in phases]
            if len(phase_numbers) == 2:
                if phase_numbers[0] > phase_numbers[1]:
                    raise ValueError
            if any(number < 0 or number > 17 for number in phase_numbers):
                raise ValueError
        except ValueError:
            errors.append(f"Capability CSV row {index}: invalid phase range")

    threat_text = (base / "THREAT_MODEL.md").read_text(encoding="utf-8")
    threat_ids = set(re.findall(r"^\|\s*(T-\d{2})\s*\|", threat_text, re.MULTILINE))
    if len(threat_ids) < 18:
        errors.append(f"Expected at least 18 threat records; found {len(threat_ids)}")

    requirement_ids = [row.get("requirement_id", "").strip() for row in trace]
    test_ids = [row.get("planned_test_id", "").strip() for row in trace]
    if not trace:
        errors.append("Requirements traceability matrix is empty")
    if len(set(requirement_ids)) != len(requirement_ids):
        errors.append("Requirement IDs must be unique")
    if len(set(test_ids)) != len(test_ids):
        errors.append("Planned test IDs must be unique")

    known_capabilities = set(capability_ids)
    covered_threats: set[str] = set()
    for index, row in enumerate(trace, start=2):
        if not row.get("requirement", "").strip():
            errors.append(f"Traceability CSV row {index}: requirement is blank")
        if not row.get("planned_test_id", "").strip():
            errors.append(f"Traceability CSV row {index}: planned_test_id is blank")
        for capability_id in filter(None, row.get("capability_ids", "").split(";")):
            if capability_id != "N/A" and capability_id not in known_capabilities:
                errors.append(f"Traceability CSV row {index}: unknown capability {capability_id}")
        for threat_id in re.findall(r"T-\d{2}", row.get("threat_ids", "")):
            if threat_id not in threat_ids:
                errors.append(f"Traceability CSV row {index}: unknown threat {threat_id}")
            covered_threats.add(threat_id)

    for row in capabilities:
        if row.get("priority") == "P0" and not row.get("acceptance_evidence", "").strip():
            errors.append(f"{row.get('capability_id')}: P0 capability has no acceptance evidence")

    for threat_id in sorted(threat_ids):
        match = re.search(rf"^\|\s*{threat_id}\s*\|[^\n]*\|[^\n]*\|[^\n]*\|\s*(P0)\s*\|", threat_text, re.MULTILINE)
        if match and threat_id not in covered_threats:
            errors.append(f"P0 threat {threat_id} is not linked from requirements traceability")

    return errors


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1])
    args = parser.parse_args()
    errors = validate(args.root.resolve())
    if errors:
        print("Phase 0 baseline validation FAILED:")
        for error in errors:
            print(f"- {error}")
        return 1
    print("Phase 0 baseline validation PASSED (documentation/traceability only).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
