#!/usr/bin/env python3
"""Validate Stage 4 governance, claim attribution, translation coverage, and preservation."""

from __future__ import annotations

from html.parser import HTMLParser
from pathlib import Path
import re
import subprocess
import sys


DEFAULT_BASELINE = "791301e5737b707893fc0f0356ee6ab7853febfe"
SPECIFICATION = "revision/04_stage4_tang_jin_source_claim_spec.md"
PAGES = {
    "research-3.html": {
        "claims": {f"T-{number:02d}" for number in range(1, 25)},
        "script": "js/research-3.js",
    },
    "research-4.html": {
        "claims": {f"J-{number:02d}" for number in range(1, 21)},
        "script": "js/research-4.js",
    },
}
TEX_PATTERN = re.compile(
    r"\$\$(?:.|\n)*?\$\$|(?<!\$)\$(?!\$)(?:\\.|[^$\n])*?\$|\\\[(?:.|\n)*?\\\]"
)
KEY_PATTERN = re.compile(r"^\s{12}([A-Za-z0-9_]+):", re.MULTILINE)


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.claim_attributes: list[tuple[int, str, str | None]] = []
        self.blocks: list[tuple[int, str, str | None]] = []
        self.i18n_keys: set[str] = set()
        self.text_parts: list[str] = []
        self.ignored_depth = 0

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attributes = dict(attrs)
        line, _ = self.getpos()
        claim_ids = attributes.get("data-claim-id")

        if "data-claim-id" in attributes:
            self.claim_attributes.append((line, tag, claim_ids))
        if "data-claim-block" in attributes:
            self.blocks.append((line, tag, claim_ids))
        if "data-i18n" in attributes and attributes["data-i18n"]:
            self.i18n_keys.add(attributes["data-i18n"])
        if tag in {"script", "style"}:
            self.ignored_depth += 1

    def handle_endtag(self, tag: str) -> None:
        if tag in {"script", "style"} and self.ignored_depth:
            self.ignored_depth -= 1

    def handle_data(self, data: str) -> None:
        if not self.ignored_depth:
            self.text_parts.append(data)


def claim_tokens(value: str | None) -> list[str]:
    return value.split() if value else []


def parse_page(path: Path) -> tuple[PageParser, str]:
    source = path.read_text(encoding="utf-8")
    parser = PageParser()
    parser.feed(source)
    parser.close()
    visible_text = re.sub(r"\s+", " ", " ".join(parser.text_parts)).strip()
    return parser, visible_text


def translation_keys(path: Path) -> tuple[list[str], list[str]]:
    source = path.read_text(encoding="utf-8")
    match = re.search(
        r"const translations = \{\s*zh: \{(?P<zh>.*?)^        \},\s*^        en: \{(?P<en>.*?)^        \}\s*^    \};",
        source,
        re.MULTILINE | re.DOTALL,
    )
    if not match:
        raise ValueError(f"could not locate bilingual translation object in {path}")
    return (
        KEY_PATTERN.findall(match.group("zh")),
        KEY_PATTERN.findall(match.group("en")),
    )


def source_at_commit(root: Path, baseline: str, filename: str) -> str:
    result = subprocess.run(
        ["git", "show", f"{baseline}:{filename}"],
        cwd=root,
        check=False,
        capture_output=True,
        text=True,
    )
    if result.returncode:
        raise RuntimeError(result.stderr.strip() or f"cannot read {baseline}:{filename}")
    return result.stdout


def visible_text(source: str) -> str:
    parser = PageParser()
    parser.feed(source)
    parser.close()
    return re.sub(r"\s+", " ", " ".join(parser.text_parts)).strip()


def check_page(root: Path, baseline: str, filename: str, settings: dict[str, object]) -> list[str]:
    page_path = root / filename
    parser, current_text = parse_page(page_path)
    allowed = settings["claims"]
    script_path = root / str(settings["script"])
    errors: list[str] = []
    referenced: set[str] = set()

    print(f"{filename}: {len(parser.blocks)} substantive marked block(s)")
    for line, tag, value in parser.blocks:
        ids = claim_tokens(value)
        if not ids:
            errors.append(f"{filename}:{line}: <{tag}> is marked substantive but has no data-claim-id")
            print(f"  {line}: <{tag}> -> MISSING")
            continue
        print(f"  {line}: <{tag}> -> {', '.join(ids)}")

    for line, tag, value in parser.claim_attributes:
        ids = claim_tokens(value)
        if not ids:
            errors.append(f"{filename}:{line}: <{tag}> has an empty data-claim-id")
            continue
        for claim_id in ids:
            referenced.add(claim_id)
            if claim_id not in allowed:
                errors.append(f"{filename}:{line}: unknown claim ID {claim_id}")

    missing_claims = sorted(allowed - referenced)
    if missing_claims:
        errors.append(f"{filename}: expected dossier IDs not referenced: {', '.join(missing_claims)}")

    try:
        zh_keys, en_keys = translation_keys(script_path)
    except ValueError as error:
        errors.append(str(error))
    else:
        duplicate_zh = sorted({key for key in zh_keys if zh_keys.count(key) > 1})
        duplicate_en = sorted({key for key in en_keys if en_keys.count(key) > 1})
        if duplicate_zh:
            errors.append(f"{script_path.relative_to(root)}: duplicate Chinese keys: {', '.join(duplicate_zh)}")
        if duplicate_en:
            errors.append(f"{script_path.relative_to(root)}: duplicate English keys: {', '.join(duplicate_en)}")
        if set(zh_keys) != set(en_keys):
            missing_en = sorted(set(zh_keys) - set(en_keys))
            missing_zh = sorted(set(en_keys) - set(zh_keys))
            errors.append(
                f"{script_path.relative_to(root)}: bilingual key mismatch; "
                f"missing English={missing_en}, missing Chinese={missing_zh}"
            )
        unresolved = sorted(parser.i18n_keys - set(zh_keys))
        if unresolved:
            errors.append(f"{filename}: unresolved data-i18n keys: {', '.join(unresolved)}")

    baseline_source = source_at_commit(root, baseline, filename)
    current_source = page_path.read_text(encoding="utf-8")
    if visible_text(baseline_source) != current_text:
        errors.append(f"{filename}: visible substantive text differs from {baseline}")
    if TEX_PATTERN.findall(baseline_source) != TEX_PATTERN.findall(current_source):
        errors.append(f"{filename}: TeX fragment sequence differs from {baseline}")

    return errors


def check_governance_reconciliation(root: Path) -> list[str]:
    source = (root / SPECIFICATION).read_text(encoding="utf-8")
    errors: list[str] = []
    required_status = "STATUS: SUPERSEDED — USER AUTHORIZED DIRECT WEB-RESEARCH IMPLEMENTATION"
    if not source.startswith(required_status):
        errors.append(f"{SPECIFICATION}: missing superseded direct-research status")

    try:
        register_start = source.index("## 1A. Reconciliation of historical hold rows")
        register_end = source.index("## 2. Input inventory", register_start)
    except ValueError:
        return errors + [f"{SPECIFICATION}: cannot locate historical-hold reconciliation register"]

    historical_holds: set[str] = set()
    for line in source.splitlines():
        row = re.match(r"^\| `([TJ]-\d{3})` \|", line)
        if row and re.search(r"\| `HOLD-(?:EVIDENCE|PERMISSION)` \|$", line):
            historical_holds.add(row.group(1))

    dispositions = {
        "SUPERSEDED / RESOLVED-BY-SUBSEQUENT-RESEARCH",
        "OMITTED / NOT IMPLEMENTED",
        "UNRESOLVED / NOT IMPLEMENTED",
    }
    reconciled: dict[str, tuple[str, str]] = {}
    for line in source[register_start:register_end].splitlines():
        row = re.match(r"^\| `([TJ]-\d{3})` \| `([^`]+)` \| ([^|]+) \|", line)
        if row:
            reconciled[row.group(1)] = (row.group(2), row.group(3).strip())

    missing = sorted(historical_holds - reconciled.keys())
    extra = sorted(reconciled.keys() - historical_holds)
    if missing:
        errors.append(f"{SPECIFICATION}: unreconciled historical holds: {', '.join(missing)}")
    if extra:
        errors.append(f"{SPECIFICATION}: non-hold rows in reconciliation: {', '.join(extra)}")

    for claim_id, (disposition, dossier_ids) in sorted(reconciled.items()):
        if disposition not in dispositions:
            errors.append(f"{SPECIFICATION}: {claim_id} has unknown disposition {disposition!r}")
        if disposition.startswith("SUPERSEDED"):
            expected_prefix = claim_id[0]
            if not re.search(rf"`{expected_prefix}-\d{{2}}`", dossier_ids):
                errors.append(f"{SPECIFICATION}: {claim_id} is superseded without a matching dossier claim ID")

    print(f"{SPECIFICATION}: {len(historical_holds)} historical hold row(s) reconciled")
    return errors


def main() -> int:
    root = Path(__file__).resolve().parents[1]
    baseline = DEFAULT_BASELINE
    if len(sys.argv) == 2:
        baseline = sys.argv[1]
    elif len(sys.argv) > 2:
        print(f"Usage: {Path(sys.argv[0]).name} [BASELINE_COMMIT]", file=sys.stderr)
        return 2

    errors: list[str] = []
    errors.extend(check_governance_reconciliation(root))
    for filename, settings in PAGES.items():
        errors.extend(check_page(root, baseline, filename, settings))

    if errors:
        print("FAIL: Stage 4 validation errors", file=sys.stderr)
        for error in errors:
            print(f"  {error}", file=sys.stderr)
        return 1

    print(
        f"PASS: Stage 4 blocks, dossier IDs, dictionaries, data-i18n keys, "
        f"visible text, and TeX match the required contracts ({baseline})."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
