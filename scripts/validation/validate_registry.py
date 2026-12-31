#!/usr/bin/env python3
"""Validate FormaUI registry JSON schemas, manifests, and path/integrity security rules."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[2]
SCHEMAS_DIR = ROOT / "registry" / "schemas"
MANIFESTS_DIR = ROOT / "registry" / "manifests"
REQUIRED_SCHEMAS = ("component.schema.json", "registry-index.schema.json")
DRAFT_2020_12 = "https://json-schema.org/draft/2020-12/schema"

NAME_RE = re.compile(r"^[a-z][a-z0-9-]*$")
SEMVER_RE = re.compile(
    r"^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)"
    r"(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?"
    r"(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$"
)
SHA256_RE = re.compile(r"^[a-f0-9]{64}$")
SAFE_PATH_RE = re.compile(r"^(?!/)(?![A-Za-z]:)(?!.*\\)(?!.*(?:^|/)\.\.(?:/|$))[A-Za-z0-9._@/-]+$")

ALLOWED_CATEGORIES = {"forms", "overlays", "navigation", "data-display", "advanced"}
ALLOWED_TIERS = {"native", "headless"}
ALLOWED_ORIGINS = {"original", "adapted"}
ALLOWED_FRAMEWORKS = {"react", "vue3", "svelte", "angular", "solid", "preact", "lit"}
ALLOWED_FILE_KINDS = {"component", "helper", "spec", "style", "type", "directive"}
ALLOWED_DIRECTIVES = {"use-client"}
REQUIRED_MANIFEST_KEYS = (
    "schemaVersion",
    "name",
    "version",
    "category",
    "tier",
    "license",
    "provenance",
    "styles",
    "registryDependencies",
    "frameworks",
)


def is_safe_relative_path(value: Any) -> bool:
    return isinstance(value, str) and bool(SAFE_PATH_RE.match(value))


def validate_manifest(data: Any, *, check_source_exists: bool = True) -> list[str]:
    errors: list[str] = []
    if not isinstance(data, dict):
        return ["manifest must be a JSON object"]

    for key in REQUIRED_MANIFEST_KEYS:
        if key not in data:
            errors.append(f"missing required field: {key}")

    if data.get("schemaVersion") != "1.0.0":
        errors.append("schemaVersion must be '1.0.0'")
    if not isinstance(data.get("name"), str) or not NAME_RE.match(data["name"]):
        errors.append("name must be kebab-case matching ^[a-z][a-z0-9-]*$")
    if not isinstance(data.get("version"), str) or not SEMVER_RE.match(data["version"]):
        errors.append("version must be valid semver")
    if data.get("category") not in ALLOWED_CATEGORIES:
        errors.append(f"category must be one of {sorted(ALLOWED_CATEGORIES)}")
    if data.get("tier") not in ALLOWED_TIERS:
        errors.append(f"tier must be one of {sorted(ALLOWED_TIERS)}")
    if not isinstance(data.get("license"), str) or not data["license"].strip():
        errors.append("license must be a non-empty SPDX string")

    provenance = data.get("provenance")
    if not isinstance(provenance, dict) or provenance.get("origin") not in ALLOWED_ORIGINS:
        errors.append(f"provenance.origin must be one of {sorted(ALLOWED_ORIGINS)}")

    styles = data.get("styles")
    if not isinstance(styles, list) or not all(is_safe_relative_path(s) for s in styles):
        errors.append("styles must be a list of safe relative POSIX paths")
    elif check_source_exists:
        for style_path in styles:
            if not (ROOT / style_path).is_file():
                errors.append(f"style source does not exist: {style_path}")

    reg_deps = data.get("registryDependencies")
    if not isinstance(reg_deps, list) or not all(
        isinstance(d, str) and NAME_RE.match(d) for d in reg_deps
    ):
        errors.append("registryDependencies must be a list of kebab-case component names")

    frameworks = data.get("frameworks")
    if not isinstance(frameworks, dict) or not frameworks:
        errors.append("frameworks must be a non-empty object")
        return errors

    for fw, target in frameworks.items():
        if fw not in ALLOWED_FRAMEWORKS:
            errors.append(f"unknown framework target: {fw}")
            continue
        if not isinstance(target, dict):
            errors.append(f"frameworks.{fw} must be an object")
            continue
        if not isinstance(target.get("versionRange"), str) or not target["versionRange"].strip():
            errors.append(f"frameworks.{fw}.versionRange must be a non-empty string")
        directives = target.get("directives", [])
        if not isinstance(directives, list) or not all(
            d in ALLOWED_DIRECTIVES for d in directives
        ):
            errors.append(f"frameworks.{fw}.directives contains unsupported value")
        files = target.get("files")
        if not isinstance(files, list) or not files:
            errors.append(f"frameworks.{fw}.files must be a non-empty list")
            continue
        for idx, entry in enumerate(files):
            prefix = f"frameworks.{fw}.files[{idx}]"
            if not isinstance(entry, dict):
                errors.append(f"{prefix} must be an object")
                continue
            src = entry.get("source")
            dst = entry.get("destination")
            if not is_safe_relative_path(src):
                errors.append(f"{prefix}.source is unsafe or invalid: {src!r}")
            elif check_source_exists and not (ROOT / src).is_file():
                errors.append(f"{prefix}.source does not exist: {src}")
            if not is_safe_relative_path(dst):
                errors.append(f"{prefix}.destination is unsafe or invalid: {dst!r}")
            if entry.get("kind") not in ALLOWED_FILE_KINDS:
                errors.append(f"{prefix}.kind must be one of {sorted(ALLOWED_FILE_KINDS)}")
            if "sha256" in entry and (
                not isinstance(entry["sha256"], str) or not SHA256_RE.match(entry["sha256"])
            ):
                errors.append(f"{prefix}.sha256 must be a 64-character lowercase hex digest")

    return errors


def run_self_checks() -> list[str]:
    """Exercise valid and negative security fixtures in memory."""
    errors: list[str] = []
    valid_fixture = {
        "schemaVersion": "1.0.0",
        "name": "button",
        "version": "0.1.0",
        "category": "forms",
        "tier": "native",
        "license": "Apache-2.0",
        "provenance": {"origin": "adapted", "upstreamLicense": "MIT"},
        "styles": ["packages/components/button/styles/button.css"],
        "registryDependencies": [],
        "frameworks": {
            "react": {
                "versionRange": ">=18.0.0",
                "directives": ["use-client"],
                "files": [
                    {
                        "source": "packages/components/button/react/Button.tsx",
                        "destination": "src/components/ui/button/Button.tsx",
                        "kind": "component",
                        "sha256": "a" * 64,
                    }
                ],
            }
        },
    }
    valid_errors = validate_manifest(valid_fixture, check_source_exists=True)
    if valid_errors:
        errors.append(f"self-check valid fixture failed unexpectedly: {valid_errors}")

    negative_cases = [
        ("path-traversal", lambda m: m["frameworks"]["react"]["files"][0].__setitem__("destination", "../evil.ts")),
        ("absolute-path", lambda m: m["frameworks"]["react"]["files"][0].__setitem__("source", "/etc/passwd")),
        ("windows-drive", lambda m: m["frameworks"]["react"]["files"][0].__setitem__("destination", "C:/evil.ts")),
        ("backslash", lambda m: m["frameworks"]["react"]["files"][0].__setitem__("destination", "src\\evil.ts")),
        ("bad-sha256", lambda m: m["frameworks"]["react"]["files"][0].__setitem__("sha256", "not-a-hash")),
        ("unknown-framework", lambda m: m["frameworks"].__setitem__("unknownfw", {"versionRange": "*", "files": []})),
        ("missing-license", lambda m: m.pop("license")),
    ]
    for label, mutate in negative_cases:
        candidate = json.loads(json.dumps(valid_fixture))
        mutate(candidate)
        if not validate_manifest(candidate, check_source_exists=False):
            errors.append(f"self-check negative fixture '{label}' unexpectedly passed")

    return errors


def main() -> int:
    errors: list[str] = []

    for schema_name in REQUIRED_SCHEMAS:
        schema_path = SCHEMAS_DIR / schema_name
        if not schema_path.is_file():
            errors.append(f"missing schema file: {schema_path.relative_to(ROOT)}")
            continue
        try:
            schema = json.loads(schema_path.read_text(encoding="utf-8"))
        except json.JSONDecodeError as exc:
            errors.append(f"invalid JSON in {schema_name}: {exc}")
            continue
        if schema.get("$schema") != DRAFT_2020_12:
            errors.append(f"{schema_name} must declare Draft 2020-12 $schema")
        if schema.get("type") != "object":
            errors.append(f"{schema_name} root type must be 'object'")

    errors.extend(run_self_checks())

    manifests = sorted(MANIFESTS_DIR.glob("*.json")) if MANIFESTS_DIR.is_dir() else []
    for manifest_path in manifests:
        try:
            data = json.loads(manifest_path.read_text(encoding="utf-8"))
        except json.JSONDecodeError as exc:
            errors.append(f"invalid JSON in {manifest_path.relative_to(ROOT)}: {exc}")
            continue
        for err in validate_manifest(data, check_source_exists=True):
            errors.append(f"{manifest_path.relative_to(ROOT)}: {err}")

    if errors:
        print("Registry validation failed:")
        for err in errors:
            print(f"- {err}")
        return 1

    print(
        f"Registry validation passed ({len(REQUIRED_SCHEMAS)} schemas, "
        f"8 security self-checks, {len(manifests)} manifest(s))."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
