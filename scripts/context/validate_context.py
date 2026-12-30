#!/usr/bin/env python3
"""Validate required project context and changed-file bookkeeping."""

from __future__ import annotations

import argparse
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
REQUIRED_CONTEXT = (
    "context/CURRENT_STATE.md",
    "context/PROJECT_STATUS.md",
    "context/ACTIVE_TASKS.md",
    "context/NEXT_STEPS.md",
    "context/ARCHITECTURE_SNAPSHOT.md",
    "context/COMPONENT_STATUS.md",
    "context/KNOWN_ISSUES.md",
)
REQUIRED_RECORD_SECTIONS = (
    "Changed files",
    "Requirements affected",
    "Work completed",
    "Validation performed",
    "Remaining work",
)


def git_names(*args: str) -> set[str]:
    result = subprocess.run(
        ["git", "-C", str(ROOT), "diff", "--name-only", *args],
        check=True,
        capture_output=True,
        text=True,
    )
    return {name for name in result.stdout.splitlines() if name}


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base", help="base commit to compare with (three-dot diff)")
    args = parser.parse_args()
    errors: list[str] = []

    for relative in REQUIRED_CONTEXT:
        path = ROOT / relative
        if not path.is_file() or not path.read_text(encoding="utf-8").strip():
            errors.append(f"required context file is missing or empty: {relative}")

    records = sorted(
        path for path in (ROOT / "context/changes").glob("*.md") if path.name != "README.md"
    )
    if not records:
        errors.append("no change records found in context/changes/")
    for record in records:
        text = record.read_text(encoding="utf-8")
        for section in REQUIRED_RECORD_SECTIONS:
            marker = f"## {section}"
            if marker not in text:
                errors.append(f"{record.relative_to(ROOT)} is missing section: {section}")
                continue
            content = text.split(marker, maxsplit=1)[1].split("\n## ", maxsplit=1)[0]
            if not content.strip():
                errors.append(f"{record.relative_to(ROOT)} has an empty section: {section}")

    try:
        if args.base:
            changed = git_names(f"{args.base}...HEAD")
            changed |= git_names()
            changed |= git_names("--cached")
        else:
            changed = git_names("HEAD")
            changed |= git_names("--cached")
            untracked = subprocess.run(
                ["git", "-C", str(ROOT), "ls-files", "--others", "--exclude-standard"],
                check=True,
                capture_output=True,
                text=True,
            )
            changed |= set(untracked.stdout.splitlines())
    except subprocess.CalledProcessError as error:
        detail = error.stderr.strip() or "git diff failed"
        errors.append(f"could not determine changed files: {detail}")
        changed = set()

    project_changes = {path for path in changed if not path.startswith("context/")}
    if project_changes:
        if not any(path.startswith("context/") for path in changed):
            errors.append("project changes require an applicable context update")
        if not any(
            path.startswith("context/changes/") and path.endswith(".md") for path in changed
        ):
            errors.append("project changes require a changed context/changes/*.md record")

    if errors:
        print("Context validation failed:")
        for error in errors:
            print(f"- {error}")
        return 1

    print(f"Context validation passed ({len(records)} change record(s) checked).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
