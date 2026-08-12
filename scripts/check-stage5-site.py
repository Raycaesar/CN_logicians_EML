#!/usr/bin/env python3
"""Repository-wide source and preservation checks for Stage 5 closure."""

from __future__ import annotations

import hashlib
import re
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlparse


ROOT = Path(__file__).resolve().parent.parent
BASELINE = "791301e5737b707893fc0f0356ee6ab7853febfe"
CANDIDATE = "460af4c2f7080a6012b62d44f030560dc1e9ef0d"
HTML_PATHS = [
    Path("index.html"),
    Path("research-1.html"),
    Path("research-2.html"),
    Path("research-3.html"),
    Path("research-4.html"),
    Path("CLF.html"),
    Path("scholar.html"),
]


class Document(HTMLParser):
    def __init__(self, path: Path) -> None:
        super().__init__(convert_charrefs=True)
        self.path = path
        self.ids: list[str] = []
        self.hrefs: list[tuple[str, dict[str, str]]] = []
        self.assets: list[str] = []
        self.buttons: list[dict[str, str]] = []
        self.references: list[tuple[str, str]] = []
        self.h1_count = 0
        self.main_count = 0
        self.title_count = 0
        self.description_count = 0
        self.canonical_count = 0
        self.og_title_count = 0
        self.og_description_count = 0
        self.print_stylesheet_count = 0
        self.scripts: list[str] = []

    def handle_starttag(self, tag: str, attrs_list: list[tuple[str, str | None]]) -> None:
        attrs = {key: value or "" for key, value in attrs_list}
        if "id" in attrs:
            self.ids.append(attrs["id"])
        if tag == "a" and "href" in attrs:
            self.hrefs.append((attrs["href"], attrs))
        if tag in ("script", "img") and "src" in attrs:
            self.assets.append(attrs["src"])
        if tag == "link" and "href" in attrs:
            self.assets.append(attrs["href"])
            relations = set(attrs.get("rel", "").split())
            if "canonical" in relations:
                self.canonical_count += 1
            if "stylesheet" in relations and attrs.get("media") == "print":
                self.print_stylesheet_count += 1
        if tag == "script" and "src" in attrs:
            self.scripts.append(attrs["src"])
        if tag == "button":
            self.buttons.append(attrs)
        if tag == "h1":
            self.h1_count += 1
        if tag == "main":
            self.main_count += 1
        if tag == "title":
            self.title_count += 1
        if tag == "meta" and attrs.get("name") == "description":
            self.description_count += 1
        if tag == "meta" and attrs.get("property") == "og:title":
            self.og_title_count += 1
        if tag == "meta" and attrs.get("property") == "og:description":
            self.og_description_count += 1
        for attribute in ("aria-controls", "aria-labelledby", "aria-describedby"):
            if attribute in attrs:
                for target in attrs[attribute].split():
                    self.references.append((attribute, target))


def git_bytes(revision: str, path: str) -> bytes:
    return subprocess.check_output(
        ["git", "show", f"{revision}:{path}"],
        cwd=ROOT,
        stderr=subprocess.DEVNULL,
    )


def git_lines(*args: str) -> list[str]:
    completed = subprocess.run(
        ["git", *args],
        cwd=ROOT,
        check=True,
        capture_output=True,
        text=True,
    )
    return [line for line in completed.stdout.splitlines() if line]


def local_target_exists(source: Path, raw_url: str) -> bool:
    parsed = urlparse(raw_url)
    if parsed.scheme or parsed.netloc or raw_url.startswith(("mailto:", "javascript:")):
        return True
    decoded = unquote(parsed.path)
    if not decoded:
        return True
    relative = decoded.lstrip("/") if decoded.startswith("/") else decoded
    candidate = (ROOT / source.parent / relative).resolve()
    try:
        candidate.relative_to(ROOT.resolve())
    except ValueError:
        return False
    if candidate.is_dir():
        candidate = candidate / "index.html"
    return candidate.is_file()


def extract(text: str, start: str, end: str) -> str:
    left = text.find(start)
    right = text.find(end, left + len(start))
    if left < 0 or right < 0:
        raise AssertionError(f"protected-range marker missing: {start!r} .. {end!r}")
    return text[left:right]


def check_html() -> int:
    local_targets = 0
    dynamic_aria_targets = {"topology-explorer-title"}
    for relative in HTML_PATHS:
        source = (ROOT / relative).read_text(encoding="utf-8")
        document = Document(relative)
        document.feed(source)
        document.close()
        assert len(document.ids) == len(set(document.ids)), f"{relative}: duplicate id"
        assert document.h1_count == 1, f"{relative}: expected one h1"
        assert document.main_count == 1, f"{relative}: expected one main"
        assert document.title_count == 1, f"{relative}: expected one title"
        assert document.description_count == 1, f"{relative}: expected one description"
        assert document.og_title_count == 1, f"{relative}: expected one og:title"
        assert document.og_description_count == 1, f"{relative}: expected one og:description"
        expected_canonical = 0 if relative == Path("scholar.html") else 1
        assert document.canonical_count == expected_canonical, f"{relative}: canonical policy"
        assert document.print_stylesheet_count == 1, f"{relative}: print stylesheet missing"
        assert all(button.get("type") == "button" for button in document.buttons), (
            f"{relative}: button without explicit type=button"
        )
        ids = set(document.ids)
        for attribute, target in document.references:
            assert target in ids or target in dynamic_aria_targets, (
                f"{relative}: {attribute} points to missing #{target}"
            )
        for raw_url, attrs in document.hrefs:
            if attrs.get("target") == "_blank":
                relationships = set(attrs.get("rel", "").split())
                assert {"noopener", "noreferrer"}.issubset(relationships), (
                    f"{relative}: unsafe target=_blank for {raw_url}"
                )
            assert local_target_exists(relative, raw_url), f"{relative}: missing href {raw_url}"
            if not urlparse(raw_url).scheme:
                local_targets += 1
        for raw_url in document.assets:
            assert local_target_exists(relative, raw_url), f"{relative}: missing asset {raw_url}"
        if "katex@" in source:
            assert "katex@0.16.8" in source, f"{relative}: KaTeX version changed"
    return local_targets


def check_protected_material() -> None:
    current_html = (ROOT / "research-2.html").read_text(encoding="utf-8")
    baseline_html = git_bytes(BASELINE, "research-2.html").decode("utf-8")
    current_proof = extract(current_html, '<div id="proof-steps"', 'data-i18n="p_4_conclusion"')
    baseline_proof = extract(baseline_html, '<div id="proof-steps"', 'data-i18n="p_4_conclusion"')
    assert current_proof == baseline_proof, "Theme II proof HTML changed"

    current_script = (ROOT / "js/research-2.js").read_text(encoding="utf-8")
    baseline_script = git_bytes(BASELINE, "js/research-2.js").decode("utf-8")
    current_stepper = extract(current_script, "function formatProofText", "// Existing long-form translations")
    baseline_stepper = extract(baseline_script, "function formatProofText", "// Existing long-form translations")
    assert current_stepper == baseline_stepper, "Theme II proof-stepper functions changed"

    formula_pattern = re.compile(r"\\(?:Box|Diamond)|\\prec|\\sim")
    assert formula_pattern.findall(current_proof) == formula_pattern.findall(baseline_proof)

    portrait_paths = git_lines("ls-files", "portraits")
    assert len(portrait_paths) == 10, "expected ten tracked portraits"
    for path in portrait_paths:
        current_hash = hashlib.sha256((ROOT / path).read_bytes()).hexdigest()
        baseline_hash = hashlib.sha256(git_bytes(BASELINE, path)).hexdigest()
        assert current_hash == baseline_hash, f"portrait changed: {path}"


def check_css() -> int:
    stylesheets = sorted((ROOT / "css").glob("*.css")) + [ROOT / "style.css"]
    defined: set[str] = set()
    used: set[str] = set()
    for path in stylesheets:
        source = path.read_text(encoding="utf-8")
        defined.update(re.findall(r"(--[a-z0-9-]+)\s*:", source, re.I))
        used.update(re.findall(r"var\(\s*(--[a-z0-9-]+)", source, re.I))
    unknown = sorted(used - defined)
    assert not unknown, f"unknown CSS custom properties: {unknown}"
    topology_css = (ROOT / "css/topology-explorer.css").read_text(encoding="utf-8")
    assert "100vw" not in topology_css
    assert "@media (max-width: 30rem)" in topology_css
    assert "@media print" in topology_css
    assert "overflow-x: auto" in topology_css
    return len(used)


def check_repository_hygiene() -> tuple[int, int]:
    tracked = git_lines("ls-files")
    assert not any(path.startswith("_research_cache/") for path in tracked)
    assert not any("Zone.Identifier" in path for path in tracked)
    forbidden_suffixes = (".pdf", ".tif", ".tiff", ".ocr", ".scan")
    assert not any(path.lower().endswith(forbidden_suffixes) for path in tracked)
    sidecars = [
        path for path in ROOT.rglob("*:Zone.Identifier")
        if ".git" not in path.parts and "_research_cache" not in path.parts
    ]
    assert not sidecars, f"Zone.Identifier files present: {sidecars}"
    assert not any((ROOT / name).exists() for name in (
        "package.json", "package-lock.json", "yarn.lock", "pnpm-lock.yaml",
        "vite.config.js", "webpack.config.js",
    ))
    public_sources = "\n".join(
        (ROOT / path).read_text(encoding="utf-8", errors="replace")
        for path in tracked
        if path.endswith((".html", ".css", ".js"))
    )
    assert not re.search(r"\b(?:React|Vue|Angular)\b|createRoot\(|new Vue\(", public_sources)
    assert "client-side router" not in public_sources.lower()
    return len(tracked), len(sidecars)


def check_stage5_static_contracts() -> None:
    theme_one = (ROOT / "research-1.html").read_text(encoding="utf-8")
    theme_two = (ROOT / "research-2.html").read_text(encoding="utf-8")
    assert re.search(r'id="franklin-explorer"[^>]*hidden', theme_one)
    assert "交互核验需要 JavaScript" in theme_one
    assert re.search(r'id="topology-explorer"[^>]*hidden', theme_two)
    assert "The finite-model editor requires JavaScript" in theme_two
    assert "TANG 1938" in theme_two
    assert "MODERN FINITE MODEL" in theme_two
    assert "MODERN NOTATION" in theme_two
    assert "LATER THEOREM/CONTEXT" in theme_two
    assert "Int(V(p))={b}" in theme_two and "Cl(V(p))={a,b}" in theme_two
    topology_open = re.search(r'<section id="topology-explorer"[^>]*>', theme_two)
    assert topology_open and "hidden" in topology_open.group(0)
    assert theme_two.index("js/topology-explorer.js") < theme_two.index("js/research-2.js")
    assert theme_one.index("js/franklin-explorer.js") < theme_one.index("js/research-1.js")


def check_post_commit_reconciliation() -> None:
    log_path = ROOT / "revision/05_stage5_interactive_logic_tools_implementation_log.md"
    source = log_path.read_text(encoding="utf-8")
    assert f"Direct pre-Stage-5 baseline: `{BASELINE}`" in source
    assert f"Audited Stage 5 candidate: `{CANDIDATE}`" in source
    assert f"Candidate parent: `{BASELINE}`" in source
    assert "REAL-BROWSER CLOSURE EVIDENCE UNAVAILABLE IN THIS LOCAL ENVIRONMENT" in source
    assert f"git diff --check {BASELINE} <REPAIRED_HEAD>" in source

    parent = subprocess.check_output(
        ["git", "show", "-s", "--format=%P", CANDIDATE],
        cwd=ROOT,
        text=True,
    ).strip()
    assert parent == BASELINE, "audited Stage 5 candidate parent mismatch"

    inventory_start = source.index("### 43.2 Exact 29-path committed inventory")
    inventory_end = source.index("Category totals are", inventory_start)
    inventory = source[inventory_start:inventory_end]
    documented_rows = re.findall(
        r"^\| ([AM]) \| `([^`]+)` \| ([^|]+?) \|$",
        inventory,
        re.M,
    )
    documented = [(status, path) for status, path, _category in documented_rows]
    actual = [
        tuple(line.split("\t", 1))
        for line in git_lines("diff", "--name-status", BASELINE, CANDIDATE)
    ]
    assert len(documented) == 29, f"documented Stage 5 inventory has {len(documented)} paths"
    assert documented == actual, "documented Stage 5 inventory differs from Git"
    category_counts: dict[str, int] = {}
    for _status, _path, category in documented_rows:
        normalized_category = category.strip()
        category_counts[normalized_category] = category_counts.get(normalized_category, 0) + 1
    assert category_counts == {
        "Stage 4 closure": 12,
        "Stage 5 formal specification": 1,
        "Franklin implementation": 4,
        "topology implementation": 4,
        "Stage 5 tests/oracles": 6,
        "logs/audits": 2,
    }, f"unexpected Stage 5 inventory classifications: {category_counts}"

    supplied_audit = (ROOT / "revision/05_stage3_closure_and_stage4_work_audit.md").read_text(
        encoding="utf-8"
    ).splitlines()
    assert all(not supplied_audit[index].endswith((" ", "\t")) for index in range(2, 6)), (
        "supplied audit metadata still has trailing whitespace"
    )


def check_stage5_engine_core_preservation() -> None:
    boundaries = {
        "js/franklin-explorer.js": "    function createExplorer(toolRoot) {",
        "js/topology-explorer.js": "  class TopologyExplorerController {",
    }
    for relative, boundary in boundaries.items():
        current = (ROOT / relative).read_text(encoding="utf-8")
        candidate = git_bytes(CANDIDATE, relative).decode("utf-8")
        assert current.split(boundary, 1)[0] == candidate.split(boundary, 1)[0], (
            f"Stage 5 mathematical/state core changed: {relative}"
        )


def main() -> int:
    try:
        local_targets = check_html()
        check_protected_material()
        css_tokens = check_css()
        tracked_count, sidecar_count = check_repository_hygiene()
        check_stage5_static_contracts()
        check_post_commit_reconciliation()
        check_stage5_engine_core_preservation()
    except (AssertionError, subprocess.CalledProcessError) as error:
        print(f"FAIL: {error}", file=sys.stderr)
        return 1
    print(f"PASS: 7 HTML documents; {local_targets} local href targets and all local assets resolve")
    print("PASS: metadata, canonical policy, ARIA references, button types, and external-link safety")
    print("PASS: Theme II five-step proof HTML/functions/formulas match the audited Stage 4 candidate")
    print("PASS: ten portrait hashes match the audited Stage 4 candidate")
    print(f"PASS: CSS custom-property scan ({css_tokens} used tokens), 320px and print source contracts")
    print(f"PASS: repository hygiene across {tracked_count} tracked paths; {sidecar_count} sidecars")
    print("PASS: Stage 5 static no-JS, script-order, source-layer, and worked-example contracts")
    print("PASS: Stage 5 candidate identity, direct parent, and exact 29-path log reconciliation")
    print("PASS: Franklin/topology mathematical and state-engine cores match the audited candidate")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
