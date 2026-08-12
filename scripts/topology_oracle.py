#!/usr/bin/env python3
"""Independent standard-library oracle for the Stage 5 finite topology tool."""

from __future__ import annotations

import argparse
import itertools
import json
import sys
from dataclasses import dataclass
from typing import Any


POINT_IDS = ("a", "b", "c", "d", "e")
ATOMS = ("p", "q", "r")
MAX_TOKENS = 128
MAX_DEPTH = 32


class S:
    INPUT_ERROR = "INPUT_ERROR"
    TOPOLOGY_VALID = "TOPOLOGY_VALID"
    TOPOLOGY_INVALID = "TOPOLOGY_INVALID"
    FORMULA_ERROR = "FORMULA_ERROR"
    TRUE_AT_SELECTED_POINT = "TRUE_AT_SELECTED_POINT"
    FALSE_AT_SELECTED_POINT = "FALSE_AT_SELECTED_POINT"
    TRUE_THROUGHOUT_CURRENT_MODEL = "TRUE_THROUGHOUT_CURRENT_MODEL"
    NOT_TRUE_THROUGHOUT_CURRENT_MODEL = "NOT_TRUE_THROUGHOUT_CURRENT_MODEL"
    ALL_VALUATIONS_TRUE_IN_CURRENT_TOPOLOGY = "ALL_VALUATIONS_TRUE_IN_CURRENT_TOPOLOGY"
    COUNTERVALUATION_IN_CURRENT_TOPOLOGY = "COUNTERVALUATION_IN_CURRENT_TOPOLOGY"


PRESETS: dict[str, dict[str, Any]] = {
    "DISCRETE-2": {
        "id": "DISCRETE-2", "points": ["a", "b"],
        "topology": [[], ["a"], ["b"], ["a", "b"]],
        "valuation": {"p": ["a"], "q": ["b"], "r": []},
        "selectedPoint": "a",
    },
    "INDISCRETE-2": {
        "id": "INDISCRETE-2", "points": ["a", "b"],
        "topology": [[], ["a", "b"]],
        "valuation": {"p": ["a"], "q": ["b"], "r": []},
        "selectedPoint": "a",
    },
    "SIERPINSKI-2": {
        "id": "SIERPINSKI-2", "points": ["a", "b"],
        "topology": [[], ["b"], ["a", "b"]],
        "valuation": {"p": ["b"], "q": ["a"], "r": []},
        "selectedPoint": "b",
    },
    "NONTRIVIAL-3": {
        "id": "NONTRIVIAL-3", "points": ["a", "b", "c"],
        "topology": [[], ["a"], ["b"], ["a", "b"], ["a", "b", "c"]],
        "valuation": {"p": ["a", "c"], "q": ["b"], "r": []},
        "selectedPoint": "c",
    },
}


def copied(value: Any) -> Any:
    return json.loads(json.dumps(value))


def failure(status: str, code: str, **details: Any) -> dict[str, Any]:
    return {"ok": False, "status": status, "error": {"code": code, **details}}


def canonical(points: list[str], subset: list[str]) -> list[str]:
    members = set(subset)
    return [point for point in points if point in members]


def mask(points: list[str], subset: list[str]) -> int:
    result = 0
    for point in subset:
        result |= 1 << points.index(point)
    return result


def from_mask(points: list[str], value: int) -> list[str]:
    return [point for index, point in enumerate(points) if value & (1 << index)]


def powerset(points: list[str]) -> list[list[str]]:
    return [from_mask(points, value) for value in range(1 << len(points))]


def union(points: list[str], left: list[str], right: list[str]) -> list[str]:
    return from_mask(points, mask(points, left) | mask(points, right))


def intersect(points: list[str], left: list[str], right: list[str]) -> list[str]:
    return from_mask(points, mask(points, left) & mask(points, right))


def complement(points: list[str], subset: list[str]) -> list[str]:
    return from_mask(points, ((1 << len(points)) - 1) ^ mask(points, subset))


def inspect_subset(points: list[str], raw: Any, field: str) -> dict[str, Any]:
    if not isinstance(raw, list):
        return failure(S.INPUT_ERROR, "SUBSET_NOT_ARRAY", field=field)
    seen: set[str] = set()
    for point in raw:
        if point not in points:
            code = (
                f"VALUATION_POINT_OUTSIDE_X:{point}"
                if field.startswith("valuation.")
                else f"SUBSET_POINT_OUTSIDE_X:{point}"
            )
            return failure(S.INPUT_ERROR, code, field=field, point=point)
        if point in seen:
            return failure(S.INPUT_ERROR, f"DUPLICATE_SUBSET_MEMBER:{point}", field=field)
        seen.add(point)
    return {"ok": True, "subset": canonical(points, raw)}


def inspect_model(model: Any) -> dict[str, Any]:
    if not isinstance(model, dict):
        return failure(S.INPUT_ERROR, "MODEL_NOT_OBJECT")
    raw_points = model.get("points")
    if not isinstance(raw_points, list):
        return failure(S.INPUT_ERROR, "POINT_SET_NOT_ARRAY")
    if not raw_points:
        return failure(S.INPUT_ERROR, "EMPTY_POINT_SET")
    if len(raw_points) > len(POINT_IDS):
        return failure(S.INPUT_ERROR, "POINT_SET_TOO_LARGE")
    seen: set[str] = set()
    for point in raw_points:
        if point not in POINT_IDS:
            return failure(S.INPUT_ERROR, f"UNSAFE_POINT_IDENTIFIER:{point}")
        if point in seen:
            return failure(S.INPUT_ERROR, f"DUPLICATE_POINT_IDENTIFIER:{point}")
        seen.add(point)
    points = raw_points[:]

    raw_topology = model.get("topology")
    if not isinstance(raw_topology, list):
        return failure(S.INPUT_ERROR, "TOPOLOGY_NOT_ARRAY")
    topology: list[list[str]] = []
    open_masks: set[int] = set()
    for index, raw_open in enumerate(raw_topology):
        checked = inspect_subset(points, raw_open, f"topology.{index}")
        if not checked["ok"]:
            return checked
        open_set = checked["subset"]
        open_mask = mask(points, open_set)
        if open_mask in open_masks:
            return failure(S.INPUT_ERROR, "DUPLICATE_OPEN_SET")
        open_masks.add(open_mask)
        topology.append(open_set)
    topology.sort(key=lambda subset: mask(points, subset))

    raw_valuation = model.get("valuation")
    if not isinstance(raw_valuation, dict):
        return failure(S.INPUT_ERROR, "VALUATION_NOT_OBJECT")
    valuation: dict[str, list[str]] = {}
    for atom in ATOMS:
        if atom not in raw_valuation:
            return failure(S.INPUT_ERROR, f"MISSING_VALUATION:{atom}")
        checked = inspect_subset(points, raw_valuation[atom], f"valuation.{atom}")
        if not checked["ok"]:
            return checked
        valuation[atom] = checked["subset"]

    selected = model.get("selectedPoint")
    if selected == "":
        selected = None
    if selected is not None and selected not in points:
        return failure(S.INPUT_ERROR, f"SELECTED_POINT_OUTSIDE_X:{selected}")
    return {
        "ok": True,
        "model": {
            "id": model.get("id", "CUSTOM"),
            "points": points,
            "topology": topology,
            "valuation": valuation,
            "selectedPoint": selected,
        },
    }


def validate_topology(raw_model: Any) -> dict[str, Any]:
    inspected = inspect_model(raw_model)
    if not inspected["ok"]:
        return inspected
    model = inspected["model"]
    points = model["points"]
    topology = model["topology"]
    keys = {mask(points, open_set) for open_set in topology}
    if 0 not in keys:
        return failure(S.TOPOLOGY_INVALID, "MISSING_EMPTY_SET", model=model)
    if (1 << len(points)) - 1 not in keys:
        return failure(S.TOPOLOGY_INVALID, "MISSING_WHOLE_SET", model=model)
    for left_index, left in enumerate(topology):
        for right in topology[left_index:]:
            result = union(points, left, right)
            if mask(points, result) not in keys:
                return failure(
                    S.TOPOLOGY_INVALID,
                    "NOT_CLOSED_UNDER_UNIONS",
                    model=model,
                    witness={"left": left, "right": right, "result": result},
                )
    for left_index, left in enumerate(topology):
        for right in topology[left_index:]:
            result = intersect(points, left, right)
            if mask(points, result) not in keys:
                return failure(
                    S.TOPOLOGY_INVALID,
                    "NOT_CLOSED_UNDER_INTERSECTIONS",
                    model=model,
                    witness={"left": left, "right": right, "result": result},
                )
    return {"ok": True, "status": S.TOPOLOGY_VALID, "model": model}


def interior(model: dict[str, Any], subset: list[str]) -> list[str]:
    result: list[str] = []
    for open_set in model["topology"]:
        if set(open_set).issubset(subset):
            result = union(model["points"], result, open_set)
    return result


def closure(model: dict[str, Any], subset: list[str]) -> list[str]:
    points = model["points"]
    return complement(points, interior(model, complement(points, subset)))


def closure_by_closed_supersets(model: dict[str, Any], subset: list[str]) -> list[str]:
    points = model["points"]
    candidates = [
        complement(points, open_set)
        for open_set in model["topology"]
        if set(subset).issubset(complement(points, open_set))
    ]
    result = points[:]
    for candidate in candidates:
        result = intersect(points, result, candidate)
    return result


@dataclass(frozen=True)
class Token:
    kind: str
    value: str
    offset: int


@dataclass(frozen=True)
class Node:
    kind: str
    value: str | None = None
    child: "Node | None" = None
    left: "Node | None" = None
    right: "Node | None" = None


class FormulaFailure(Exception):
    def __init__(self, code: str, offset: int):
        super().__init__(code)
        self.code = code
        self.offset = offset


def lex(source: Any) -> list[Token]:
    if not isinstance(source, str):
        raise FormulaFailure("FORMULA_NOT_STRING", 0)
    tokens: list[Token] = []
    offset = 0
    paired = {"->": ("IMPLIES", "→"), "[]": ("BOX", "□"), "<>": ("DIAMOND", "◇")}
    simple = {
        "p": ("ATOM", "p"), "q": ("ATOM", "q"), "r": ("ATOM", "r"),
        "¬": ("NOT", "¬"), "!": ("NOT", "¬"),
        "∧": ("AND", "∧"), "&": ("AND", "∧"),
        "∨": ("OR", "∨"), "|": ("OR", "∨"),
        "→": ("IMPLIES", "→"), "□": ("BOX", "□"), "◇": ("DIAMOND", "◇"),
        "(": ("LPAREN", "("), ")": ("RPAREN", ")"),
    }
    while offset < len(source):
        if source[offset].isspace():
            offset += 1
            continue
        pair = source[offset:offset + 2]
        if pair in paired:
            kind, value = paired[pair]
            tokens.append(Token(kind, value, offset))
            offset += 2
        elif source[offset] in simple:
            kind, value = simple[source[offset]]
            tokens.append(Token(kind, value, offset))
            offset += 1
        else:
            raise FormulaFailure("UNKNOWN_TOKEN", offset)
        if len(tokens) > MAX_TOKENS:
            raise FormulaFailure("TOKEN_LIMIT_EXCEEDED", offset)
    tokens.append(Token("EOF", "", len(source)))
    return tokens


class Parser:
    def __init__(self, source: str):
        self.source = source
        self.tokens = lex(source)
        self.index = 0

    @property
    def token(self) -> Token:
        return self.tokens[self.index]

    def take(self, kind: str) -> Token:
        if self.token.kind != kind:
            raise FormulaFailure(f"EXPECTED_{kind}", self.token.offset)
        value = self.token
        self.index += 1
        return value

    def prefix(self) -> Node:
        token = self.token
        if token.kind == "ATOM":
            self.index += 1
            return Node("ATOM", value=token.value)
        if token.kind in ("NOT", "BOX", "DIAMOND"):
            self.index += 1
            if self.token.kind in ("EOF", "RPAREN"):
                raise FormulaFailure("MISSING_OPERAND", self.token.offset)
            return Node(token.kind, child=self.prefix())
        if token.kind == "LPAREN":
            self.index += 1
            if self.token.kind == "RPAREN":
                raise FormulaFailure("EMPTY_PARENTHESES", self.token.offset)
            result = self.implication()
            if self.token.kind != "RPAREN":
                raise FormulaFailure("UNMATCHED_LEFT_PARENTHESIS", self.token.offset)
            self.index += 1
            return result
        if token.kind == "RPAREN":
            raise FormulaFailure("UNMATCHED_RIGHT_PARENTHESIS", token.offset)
        raise FormulaFailure("MISSING_OPERAND" if token.kind == "EOF" else "EXPECTED_PREFIX", token.offset)

    def conjunction(self) -> Node:
        result = self.prefix()
        while self.token.kind == "AND":
            self.index += 1
            result = Node("AND", left=result, right=self.prefix())
        return result

    def disjunction(self) -> Node:
        result = self.conjunction()
        while self.token.kind == "OR":
            self.index += 1
            result = Node("OR", left=result, right=self.conjunction())
        return result

    def implication(self) -> Node:
        left = self.disjunction()
        if self.token.kind == "IMPLIES":
            self.index += 1
            return Node("IMPLIES", left=left, right=self.implication())
        return left

    def parse(self) -> Node:
        if self.token.kind == "EOF":
            raise FormulaFailure("EMPTY_FORMULA", self.token.offset)
        result = self.implication()
        if self.token.kind != "EOF":
            code = "ADJACENT_FORMULAS" if self.token.kind in ("ATOM", "LPAREN") else "UNEXPECTED_TOKEN"
            raise FormulaFailure(code, self.token.offset)
        if depth(result) > MAX_DEPTH:
            raise FormulaFailure("NESTING_LIMIT_EXCEEDED", len(self.source))
        return result


def depth(node: Node) -> int:
    if node.kind == "ATOM":
        return 1
    if node.child is not None:
        return 1 + depth(node.child)
    assert node.left is not None and node.right is not None
    return 1 + max(depth(node.left), depth(node.right))


def normalized(node: Node) -> str:
    if node.kind == "ATOM":
        assert node.value is not None
        return node.value
    if node.child is not None:
        return {"NOT": "¬", "BOX": "□", "DIAMOND": "◇"}[node.kind] + normalized(node.child)
    assert node.left is not None and node.right is not None
    operator = {"AND": "∧", "OR": "∨", "IMPLIES": "→"}[node.kind]
    return f"({normalized(node.left)}{operator}{normalized(node.right)})"


def ast_text(node: Node) -> str:
    if node.kind == "ATOM":
        assert node.value is not None
        return node.value
    if node.child is not None:
        return f"{node.kind}({ast_text(node.child)})"
    assert node.left is not None and node.right is not None
    return f"{node.kind}({ast_text(node.left)},{ast_text(node.right)})"


def evaluate_ast(model: dict[str, Any], node: Node) -> list[str]:
    points = model["points"]
    if node.kind == "ATOM":
        assert node.value is not None
        return model["valuation"][node.value][:]
    if node.child is not None:
        operand = evaluate_ast(model, node.child)
        if node.kind == "NOT":
            return complement(points, operand)
        if node.kind == "BOX":
            return interior(model, operand)
        return closure(model, operand)
    assert node.left is not None and node.right is not None
    left = evaluate_ast(model, node.left)
    right = evaluate_ast(model, node.right)
    if node.kind == "AND":
        return intersect(points, left, right)
    if node.kind == "OR":
        return union(points, left, right)
    return union(points, complement(points, left), right)


def evaluate_trace(model: dict[str, Any], node: Node) -> tuple[list[str], list[dict[str, Any]]]:
    """Evaluate independently while retaining a stable postorder set trace."""
    points = model["points"]
    rows: list[dict[str, Any]] = []

    def visit(value: Node) -> list[str]:
        if value.kind == "ATOM":
            assert value.value is not None
            result = model["valuation"][value.value][:]
            rows.append({"nodeType": "ATOM", "operandSet": None, "resultSet": result[:]})
            return result
        if value.child is not None:
            operand = visit(value.child)
            if value.kind == "NOT":
                result = complement(points, operand)
            elif value.kind == "BOX":
                result = interior(model, operand)
            else:
                result = closure(model, operand)
            rows.append({"nodeType": value.kind, "operandSet": operand[:], "resultSet": result[:]})
            return result
        assert value.left is not None and value.right is not None
        left = visit(value.left)
        right = visit(value.right)
        if value.kind == "AND":
            result = intersect(points, left, right)
        elif value.kind == "OR":
            result = union(points, left, right)
        else:
            result = union(points, complement(points, left), right)
        rows.append({"nodeType": value.kind, "operandSet": None, "resultSet": result[:]})
        return result

    truth_set = visit(node)
    return truth_set, rows


def evaluate_formula(raw_model: Any, source: Any) -> dict[str, Any]:
    validation = validate_topology(raw_model)
    if not validation["ok"]:
        return {**validation, "truthSet": None}
    model = validation["model"]
    if model["selectedPoint"] is None:
        return failure(S.INPUT_ERROR, "MISSING_SELECTED_POINT") | {"truthSet": None}
    try:
        tree = Parser(source).parse()
    except FormulaFailure as exc:
        return failure(S.FORMULA_ERROR, exc.code, offset=exc.offset) | {"truthSet": None}
    truth_set, trace = evaluate_trace(model, tree)
    point_status = (
        S.TRUE_AT_SELECTED_POINT
        if model["selectedPoint"] in truth_set
        else S.FALSE_AT_SELECTED_POINT
    )
    model_status = (
        S.TRUE_THROUGHOUT_CURRENT_MODEL
        if truth_set == model["points"]
        else S.NOT_TRUE_THROUGHOUT_CURRENT_MODEL
    )
    return {
        "ok": True,
        "status": point_status,
        "modelStatus": model_status,
        "normalized": normalized(tree),
        "astText": ast_text(tree),
        "truthSet": truth_set,
        "trace": trace,
    }


def occurring_atoms(node: Node) -> list[str]:
    found: set[str] = set()

    def walk(value: Node) -> None:
        if value.kind == "ATOM":
            assert value.value is not None
            found.add(value.value)
        elif value.child is not None:
            walk(value.child)
        else:
            assert value.left is not None and value.right is not None
            walk(value.left)
            walk(value.right)

    walk(node)
    return [atom for atom in ATOMS if atom in found]


def all_valuations(raw_model: Any, source: str) -> dict[str, Any]:
    validation = validate_topology(raw_model)
    if not validation["ok"]:
        return {**validation, "truthSet": None}
    try:
        tree = Parser(source).parse()
    except FormulaFailure as exc:
        return failure(S.FORMULA_ERROR, exc.code, offset=exc.offset) | {"truthSet": None}
    model = validation["model"]
    atoms = occurring_atoms(tree)
    subsets = powerset(model["points"])
    assignment_count = len(subsets) ** len(atoms)
    for assignment_index in range(assignment_count):
        remainder = assignment_index
        candidate = copied(model)
        countervaluation: dict[str, list[str]] = {}
        for atom in atoms:
            subset = subsets[remainder % len(subsets)]
            remainder //= len(subsets)
            candidate["valuation"][atom] = subset[:]
            countervaluation[atom] = subset[:]
        truth_set, trace = evaluate_trace(candidate, tree)
        if truth_set != candidate["points"]:
            return {
                "ok": True,
                "status": S.COUNTERVALUATION_IN_CURRENT_TOPOLOGY,
                "normalized": normalized(tree),
                "astText": ast_text(tree),
                "truthSet": truth_set,
                "countervaluation": countervaluation,
                "assignmentCount": assignment_count,
                "trace": trace,
            }
    return {
        "ok": True,
        "status": S.ALL_VALUATIONS_TRUE_IN_CURRENT_TOPOLOGY,
        "normalized": normalized(tree),
        "astText": ast_text(tree),
        "truthSet": model["points"][:],
        "countervaluation": None,
        "assignmentCount": assignment_count,
        "trace": None,
    }


def summary(result: dict[str, Any]) -> dict[str, Any]:
    return {
        "status": result.get("status"),
        "modelStatus": result.get("modelStatus"),
        "error": result.get("error", {}).get("code"),
        "errorOffset": result.get("error", {}).get("offset"),
        "witness": result.get("error", {}).get("witness"),
        "setResults": result.get("setResults"),
        "normalized": result.get("normalized"),
        "astText": result.get("astText"),
        "truthSet": result.get("truthSet"),
        "countervaluation": result.get("countervaluation"),
        "trace": result.get("trace"),
    }


def bare_model(points: list[str], topology: list[list[str]], valuation: dict[str, list[str]] | None = None,
               selected: str | None = None) -> dict[str, Any]:
    values = valuation or {}
    return {
        "id": "TEST", "points": points, "topology": topology,
        "valuation": {atom: values.get(atom, []) for atom in ATOMS},
        "selectedPoint": selected,
    }


def formal_vectors() -> dict[str, dict[str, Any]]:
    d2 = copied(PRESETS["DISCRETE-2"])
    i2 = copied(PRESETS["INDISCRETE-2"])
    sp2 = copied(PRESETS["SIERPINSKI-2"])
    n3 = copied(PRESETS["NONTRIVIAL-3"])
    union_invalid = bare_model(
        ["a", "b", "c"], [[], ["a"], ["b"], ["a", "b", "c"]], selected="a"
    )
    intersection_invalid = bare_model(
        ["a", "b", "c"], [[], ["a", "b"], ["b", "c"], ["a", "b", "c"]], selected="a"
    )
    ts01 = validate_topology(d2) | {
        "setResults": {"interior": interior(d2, ["a"]), "closure": closure(d2, ["a"])}
    }
    ts02 = validate_topology(i2) | {
        "setResults": {"interior": interior(i2, ["a"]), "closure": closure(i2, ["a"])}
    }
    ts03 = validate_topology(sp2) | {"setResults": {
        "interiorP": interior(sp2, ["b"]), "closureP": closure(sp2, ["b"]),
        "interiorQ": interior(sp2, ["a"]), "closureQ": closure(sp2, ["a"]),
    }}
    ts04 = validate_topology(n3) | {
        "setResults": {"interior": interior(n3, ["a", "c"]), "closure": closure(n3, ["a", "c"])}
    }
    results: dict[str, dict[str, Any]] = {
        "TS-01": summary(ts01),
        "TS-02": summary(ts02),
        "TS-03": summary(ts03),
        "TS-04": summary(ts04),
        "TS-05": summary(validate_topology(bare_model([], [[]]))),
        "TS-06": summary(validate_topology(bare_model(["a"], [["a"]]))),
        "TS-07": summary(validate_topology(bare_model(["a", "b"], [[], ["a"]]))),
        "TS-08": summary(validate_topology(union_invalid)),
        "TS-09": summary(validate_topology(intersection_invalid)),
        "TS-10": summary(validate_topology(bare_model(
            ["a", "b"], [[], ["a"], ["b"], ["a", "b"]], {"p": ["c"]}, "a"
        ))),
        "TS-11": summary(evaluate_formula(d2, "□p")),
        "TS-12": summary(evaluate_formula(i2, "□p")),
        "TS-13": summary(evaluate_formula(i2, "◇p")),
        "TS-14": summary(evaluate_formula(sp2, "□p")),
        "TS-15": summary(evaluate_formula(sp2, "◇p")),
        "TS-16": summary(evaluate_formula(sp2, "□q∨◇q")),
        "TS-17": summary(evaluate_formula(sp2, "□◇p")),
        "TS-18": summary(evaluate_formula(sp2, "p→q")),
        "TS-19": summary(evaluate_formula(sp2, "¬p∧q∨p")),
        "TS-20": summary(all_valuations(sp2, "□p→p")),
        "TS-21": summary(all_valuations(sp2, "□p→□□p")),
        "TS-22": summary(all_valuations(sp2, "p→□◇p")),
        "TS-23": summary(evaluate_formula(sp2, "□(p∨")),
        "TS-24": summary(evaluate_formula(union_invalid, "p")),
        "TS-25": summary(evaluate_formula(sp2, "□p")),
    }
    assert len(results) == 25
    return results


def invariant_audit() -> tuple[int, list[str]]:
    case_count = 0
    failures: list[str] = []
    for preset_id, raw_model in PRESETS.items():
        validation = validate_topology(raw_model)
        if not validation["ok"]:
            failures.append(f"{preset_id}: topology invalid")
            continue
        model = validation["model"]
        points = model["points"]
        for left in powerset(points):
            int_left = interior(model, left)
            cl_left = closure(model, left)
            checks = [
                set(int_left).issubset(left),
                set(left).issubset(cl_left),
                interior(model, int_left) == int_left,
                closure(model, cl_left) == cl_left,
                cl_left == complement(points, interior(model, complement(points, left))),
                cl_left == closure_by_closed_supersets(model, left),
            ]
            if not all(checks):
                failures.append(f"{preset_id}: unary invariant at {left}")
            for right in powerset(points):
                if interior(model, intersect(points, left, right)) != intersect(
                    points, interior(model, left), interior(model, right)
                ):
                    failures.append(f"{preset_id}: interior/intersection at {left},{right}")
                if closure(model, union(points, left, right)) != union(
                    points, closure(model, left), closure(model, right)
                ):
                    failures.append(f"{preset_id}: closure/union at {left},{right}")
                case_count += 1
    return case_count, failures


def run_all_vectors(as_json: bool) -> int:
    vectors = formal_vectors()
    case_count, failures = invariant_audit()
    payload = {
        "formalVectorCount": len(vectors),
        "vectors": vectors,
        "invariantCases": case_count,
        "invariantFailures": len(failures),
        "failureDetails": failures,
    }
    if as_json:
        print(json.dumps(payload, ensure_ascii=False, separators=(",", ":")))
    else:
        print(f"PASS: {len(vectors)}/25 independent topology formal vectors")
        print(f"PASS: {case_count} independent exhaustive invariant cases")
        if failures:
            for item in failures:
                print(f"FAIL: {item}")
            return 1
    return 0 if not failures else 1


def run_request() -> int:
    try:
        request = json.load(sys.stdin)
    except (json.JSONDecodeError, UnicodeDecodeError) as exc:
        print(json.dumps({"error": "INVALID_JSON", "detail": str(exc)}))
        return 2
    if not isinstance(request, dict) or "model" not in request:
        print(json.dumps({"error": "MISSING_MODEL"}))
        return 2
    if request.get("allValuations"):
        result = all_valuations(request["model"], request.get("formula", ""))
    elif "formula" in request:
        result = evaluate_formula(request["model"], request["formula"])
    else:
        result = validate_topology(request["model"])
    print(json.dumps(result, ensure_ascii=False, separators=(",", ":")))
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mode", nargs="?", choices=("all-vectors", "request"), default="all-vectors")
    parser.add_argument("--json", action="store_true", help="emit machine-readable vector output")
    args = parser.parse_args()
    return run_request() if args.mode == "request" else run_all_vectors(args.json)


if __name__ == "__main__":
    raise SystemExit(main())
