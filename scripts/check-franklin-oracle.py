#!/usr/bin/env python3
"""Independent finite oracle for the Stage 5B Ladd-Franklin fragment."""

from __future__ import annotations

import argparse
import itertools
import json
import re
from dataclasses import dataclass
from typing import Iterable


TERMS = ("S", "P", "M")
TYPES = tuple(f"{number:03b}" for number in range(8))
STATEMENT_RE = re.compile(r"^(E|O)\((~?[SPM]),(~?[SPM])\)$")


@dataclass(frozen=True)
class Literal:
    term: str
    negated: bool = False


@dataclass(frozen=True)
class Statement:
    relation: str
    left: Literal
    right: Literal


def parse_literal(token: str) -> Literal:
    if not isinstance(token, str) or not re.fullmatch(r"~?[SPM]", token):
        raise ValueError("unknown or malformed term")
    return Literal(token[-1], token.startswith("~"))


def parse_statement(source: str) -> Statement:
    if not isinstance(source, str):
        raise ValueError("statement must be text")
    match = STATEMENT_RE.fullmatch(source)
    if not match:
        raise ValueError("only E/O relations over S/P/M are supported")
    relation, left, right = match.groups()
    return Statement(relation, parse_literal(left), parse_literal(right))


def render_literal(value: Literal) -> str:
    return f"{'~' if value.negated else ''}{value.term}"


def render_statement(value: Statement) -> str:
    return f"{value.relation}({render_literal(value.left)},{render_literal(value.right)})"


def contradictory(value: Statement) -> Statement:
    return Statement("O" if value.relation == "E" else "E", value.left, value.right)


def literal_holds(value: Literal, member_type: str) -> bool:
    bit = member_type[TERMS.index(value.term)] == "1"
    return not bit if value.negated else bit


def statement_holds(value: Statement, model: tuple[str, ...]) -> bool:
    witness = any(
        literal_holds(value.left, member_type)
        and literal_holds(value.right, member_type)
        for member_type in model
    )
    return not witness if value.relation == "E" else witness


def models() -> Iterable[tuple[str, ...]]:
    for mask in range(1, 256):
        yield tuple(member_type for index, member_type in enumerate(TYPES) if mask & (1 << index))


def statement_key(value: Statement) -> tuple[str, tuple[tuple[str, bool], ...]]:
    literals = tuple(sorted(
        ((value.left.term, value.left.negated), (value.right.term, value.right.negated))
    ))
    return value.relation, literals


def triad_key(values: Iterable[Statement]) -> tuple[tuple[str, tuple[tuple[str, bool], ...]], ...]:
    return tuple(sorted(statement_key(value) for value in values))


def generated_template_keys() -> frozenset[tuple[tuple[str, tuple[tuple[str, bool], ...]], ...]]:
    """Generate the historical template independently of the browser's six tests."""
    keys = set()
    for a, b, c in itertools.permutations(TERMS):
        for a_negative, b_negative, c_negative in itertools.product((False, True), repeat=3):
            a_lit = Literal(a, a_negative)
            b_lit = Literal(b, b_negative)
            c_lit = Literal(c, c_negative)
            opposite_b = Literal(b, not b_negative)
            keys.add(triad_key((
                Statement("E", a_lit, b_lit),
                Statement("E", c_lit, opposite_b),
                Statement("O", c_lit, a_lit),
            )))
    return frozenset(keys)


TEMPLATE_KEYS = generated_template_keys()


def statements_from_key(
    key: tuple[tuple[str, tuple[tuple[str, bool], ...]], ...]
) -> list[Statement]:
    return [
        Statement(
            relation,
            Literal(literals[0][0], literals[0][1]),
            Literal(literals[1][0], literals[1][1]),
        )
        for relation, literals in key
    ]


def is_template(values: list[Statement]) -> bool:
    return len(values) == 3 and triad_key(values) in TEMPLATE_KEYS


def first_joint_model(values: list[Statement]) -> tuple[str, ...] | None:
    return next((model for model in models() if all(statement_holds(item, model) for item in values)), None)


def first_countermodel(premises: list[Statement], conclusion: Statement) -> tuple[str, ...] | None:
    return next((
        model
        for model in models()
        if all(statement_holds(item, model) for item in premises)
        and not statement_holds(conclusion, model)
    ), None)


def analyze_argument(premises: list[Statement], conclusion: Statement) -> dict[str, object]:
    triad = [*premises, contradictory(conclusion)]
    template = is_template(triad)
    countermodel = first_countermodel(premises, conclusion)
    if template and countermodel is not None:
        status = "INTERNAL_INVARIANT_FAILURE"
    elif template:
        status = "LF_VALID_ARGUMENT"
    elif countermodel is not None:
        status = "COUNTERMODEL_FOUND"
    else:
        status = "OUTSIDE_LF_SCOPE"
    return {
        "status": status,
        "normalized": [render_statement(value) for value in triad],
        "witness": list(countermodel) if countermodel else None,
    }


def analyze_triad(values: list[Statement]) -> dict[str, object]:
    template = is_template(values)
    joint_model = first_joint_model(values)
    if template and joint_model is not None:
        status = "INTERNAL_INVARIANT_FAILURE"
    elif template:
        status = "LF_ANTILOGISM"
    else:
        status = "NOT_LF_ANTILOGISM"
    return {
        "status": status,
        "normalized": [render_statement(value) for value in values],
        "witness": list(joint_model) if joint_model else None,
    }


FORM_MAP = {
    "NO_A_B": ("E", False, False),
    "SOME_A_B": ("O", False, False),
    "ALL_A_B": ("E", False, True),
    "SOME_A_NOT_B": ("O", False, True),
    "A_INCLUDES_ALL_B": ("E", True, False),
    "A_NOT_INCLUDE_ALL_B": ("O", True, False),
    "NOTHING_BESIDES_A_B": ("E", True, True),
    "SOMETHING_BESIDES_A_B": ("O", True, True),
}


def encode_form(form: str, left: str, right: str) -> Statement:
    relation, left_negative, right_negative = FORM_MAP[form]
    return Statement(relation, Literal(left, left_negative), Literal(right, right_negative))


def vector_results() -> dict[str, dict[str, object]]:
    results: dict[str, dict[str, object]] = {}

    normalized_inputs = {
        "LF-01": encode_form("SOME_A_B", "S", "P"),
        "LF-02": encode_form("NO_A_B", "S", "P"),
        "LF-03": encode_form("ALL_A_B", "S", "P"),
        "LF-04": encode_form("SOME_A_NOT_B", "S", "P"),
    }
    for vector_id, value in normalized_inputs.items():
        results[vector_id] = {
            "status": "NORMALIZED",
            "normalized": render_statement(value),
            "witness": None,
        }

    twice = contradictory(contradictory(parse_statement("E(S,~P)")))
    results["LF-05"] = {
        "status": "NORMALIZED",
        "normalized": render_statement(twice),
        "witness": None,
    }

    results["LF-06"] = analyze_triad([
        parse_statement("E(S,P)"), parse_statement("E(M,~P)"), parse_statement("O(S,M)")
    ])
    results["LF-07"] = analyze_argument(
        [parse_statement("E(S,P)"), parse_statement("E(M,~P)")], parse_statement("E(S,M)")
    )
    results["LF-08"] = analyze_argument(
        [parse_statement("E(S,P)"), parse_statement("O(S,M)")], parse_statement("O(M,~P)")
    )
    results["LF-09"] = analyze_argument(
        [parse_statement("E(M,~P)"), parse_statement("O(S,M)")], parse_statement("O(S,P)")
    )
    results["LF-10"] = analyze_argument(
        [parse_statement("E(M,~P)"), parse_statement("E(S,~M)")], parse_statement("E(S,~P)")
    )
    results["LF-11"] = analyze_argument(
        [parse_statement("E(P,~M)"), parse_statement("O(S,~M)")], parse_statement("O(S,~P)")
    )
    results["LF-12"] = analyze_argument(
        [parse_statement("O(M,~P)"), parse_statement("E(M,~S)")], parse_statement("O(S,~P)")
    )
    results["LF-13"] = analyze_argument(
        [parse_statement("E(P,~M)"), parse_statement("E(S,~M)")], parse_statement("E(S,~P)")
    )
    results["LF-14"] = analyze_triad([
        parse_statement("E(S,P)"), parse_statement("E(M,~P)"), parse_statement("O(S,~M)")
    ])
    results["LF-15"] = analyze_argument(
        [parse_statement("E(M,~P)"), parse_statement("E(S,~M)")], parse_statement("O(S,P)")
    )

    for vector_id, invalid in (("LF-16", "E(S,T)"), ("LF-17", "OR(S,P)")):
        try:
            parse_statement(invalid)
        except ValueError:
            results[vector_id] = {"status": "INPUT_ERROR", "normalized": None, "witness": None}
        else:
            raise AssertionError(f"{vector_id} was not rejected")

    results["LF-18"] = analyze_argument(
        [parse_statement("E(S,P)"), parse_statement("O(M,~P)")], parse_statement("E(S,~S)")
    )
    return results


EXPECTED = {
    "LF-01": ("NORMALIZED", None),
    "LF-02": ("NORMALIZED", None),
    "LF-03": ("NORMALIZED", None),
    "LF-04": ("NORMALIZED", None),
    "LF-05": ("NORMALIZED", None),
    "LF-06": ("LF_ANTILOGISM", None),
    "LF-07": ("LF_VALID_ARGUMENT", None),
    "LF-08": ("LF_VALID_ARGUMENT", None),
    "LF-09": ("LF_VALID_ARGUMENT", None),
    "LF-10": ("LF_VALID_ARGUMENT", None),
    "LF-11": ("LF_VALID_ARGUMENT", None),
    "LF-12": ("LF_VALID_ARGUMENT", None),
    "LF-13": ("COUNTERMODEL_FOUND", ["101"]),
    "LF-14": ("NOT_LF_ANTILOGISM", ["100"]),
    "LF-15": ("COUNTERMODEL_FOUND", ["000"]),
    "LF-16": ("INPUT_ERROR", None),
    "LF-17": ("INPUT_ERROR", None),
    "LF-18": ("OUTSIDE_LF_SCOPE", None),
}


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--json", action="store_true", help="print structured vector results")
    options = parser.parse_args()
    results = vector_results()
    assert len(results) == 18
    for vector_id, (status, witness) in EXPECTED.items():
        actual = results[vector_id]
        assert actual["status"] == status, (vector_id, actual["status"], status)
        assert actual["witness"] == witness, (vector_id, actual["witness"], witness)

    # Each independently generated template must be unsatisfiable.
    for key in TEMPLATE_KEYS:
        assert first_joint_model(statements_from_key(key)) is None

    if options.json:
        print(json.dumps(results, ensure_ascii=False, sort_keys=True))
    else:
        print("Franklin independent oracle: 18/18 formal vectors passed")
        print(f"Generated template normal forms: {len(TEMPLATE_KEYS)}")
        print("Semantic domain per audit: 255 nonempty membership-type models")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
