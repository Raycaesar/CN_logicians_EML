# Stage 5A — Formal Specification for the Ladd-Franklin and Topological-Semantics Tools

## 1. Status

`STATUS: IMPLEMENTABLE WITH DECLARED LIMITATIONS`

The two tools are implementable as bounded, source-traceable programs. The Ladd-Franklin tool is limited to the signed class-relation and three-term antilogism fragment documented below; it is not a reconstruction of her entire algebra and not a System D prover. The topology tool is a modern finite-topology model explorer with a separately labeled Tang 1938 historical layer; it is not a finite version of Tang's own Euclidean construction and cannot establish completeness.

Two primary items relevant to later reception—the full texts of Eugene Shen's 1927 paper and Ladd-Franklin's 1928 note—were not openly available in the bounded research pass. Their authoritative records and limited previews were inspected, but no transformation rule below depends on an inaccessible passage. Ladd's 1883 paper and Ladd-Franklin's 1912 paper provide the primary textual basis for the implemented historical notation, inconsistent triad, and rule of syllogism. This access limitation must remain visible in the implemented source note.

## 2. Scope and normative language

This document specifies replacements for only:

1. the four-button Theme I symbol selector in `research-1.html` / `js/research-1.js`; and
2. the Theme II CSS-shape notation mnemonic in `research-2.html` / `js/research-2.js`.

The current Theme I widget changes among four static explanations but accepts no structured statement, performs no licensed transformation, and tests no antilogism. The current Theme II widget only nests `\Box` or `\Diamond` in a displayed string and changes a CSS class; it constructs no topology, valuation, truth set, interior, or closure. These behaviors are the baseline to replace, not the target to preserve.

“MUST”, “MUST NOT”, “SHOULD”, and “MAY” below are implementation requirements. “Historical transcription” means a declared typographic rendering of a source expression, not a facsimile. “Modern normalization” means a formally specified comparison layer and must never be presented as Ladd-Franklin's or Tang's own notation.

Stage 5 implementation must not alter the protected research prose, formulas, source page numbers, bibliography, scholar records, routes, proof stepper, or site-wide visual system. The existing ignored `/_research_cache/` rule already covers `_research_cache/stage5/`; no additional ignore rule is required.

## 3. Bounded research register

### 3.1 Ladd-Franklin tool: 4 primary and 4 secondary sources inspected

| ID | Source and inspected access | Use in this specification |
|---|---|---|
| `A-P1` | Christine Ladd, “On the Algebra of Logic,” in *Studies in Logic* (1883), pp. 17–71; [public scan](https://archive.org/details/studiesinlogic00gilmgoog), especially pp. 25–26 and 37–41 | Primary authority for the wedge signs, eight proposition forms, Theorem II, and rule of syllogism |
| `A-P2` | Christine Ladd-Franklin, “Implication and Existence in Logic,” *The Philosophical Review* 21.6 (1912), 641–665; [open copy](https://www.unav.es/gep/ImplicationExistenceLogic1912.pdf), especially 647–649 | Primary later explanation of the inconsistent triad and the fact that any two members imply the contradictory of the third |
| `A-P3` | Eugene Shen, “The Ladd-Franklin Formula in Logic: The Antilogism,” *Mind* 36.141 (1927), 54–60; [Oxford record](https://doi.org/10.1093/mind/XXXVI.141.54) and first-page preview only | Bibliographic and reception context only; no inaccessible transformation is implemented |
| `A-P4` | Christine Ladd-Franklin, “The Antilogism,” *Mind* 37.148 (1928), 532–534; [Oxford record](https://academic.oup.com/mind/article-abstract/XXXVII/148/532/981332) and limited preview only | Authority for later terminology and chronology only; no inaccessible rule is implemented |
| `A-S1` | I. Susan Russinoff, “The Syllogism's Final Solution,” *Bulletin of Symbolic Logic* 5.4 (1999), 451–469; [article copy](https://people.math.ethz.ch/~halorenz/4students/Literatur/RussinoffSyllo.pdf) | Modern model-theoretic explanation and limitations |
| `A-S2` | Julia M. Parker, “An Explication of the Antilogism in Christine Ladd-Franklin's ‘Algebra of Logic’,” *Convergence* (2019–2020); [MAA serial essay](https://old.maa.org/press/periodicals/convergence/an-explication-of-the-antilogism-in-christine-ladd-franklins-algebra-of-logic) | Page-linked transcription and pedagogical cross-check of the 1883 derivation and rule |
| `A-S3` | Sara L. Uckelman, “What Problem Did Ladd-Franklin (Think She) Solve(d)?,” *Notre Dame Journal of Formal Logic* 62.3 (2021), 527–552; [repository record and accepted text](https://durham-repository.worktribe.com/output/1249554/what-problem-did-ladd-franklin-think-she-solved) | Historical boundary around what problem and class of syllogisms was treated |
| `A-S4` | Roy T. Cook, “Understanding Christine Ladd-Franklin's Logic,” *Australasian Journal of Logic* 22.4 (2025), 366–395; [open journal PDF](https://ojs.victoria.ac.nz/ajl/article/download/8246/8667/16185) | Current technical reconstruction of the eight forms, Theorem II, symmetry, and rule |

The site's existing Jin material was checked only to preserve its evidential boundary: Jin's audited passage concerns an eight-form classification and does not supply an antilogism formula or a complete reconstruction. It is not an additional source for the transformation engine.

### 3.2 Topological-semantics tool: 3 primary/historical and 3 secondary sources inspected

| ID | Source and inspected access | Use in this specification |
|---|---|---|
| `B-P1` | Tang Tsao-Chen, “Algebraic Postulates and a Geometric Interpretation for the Lewis Calculus of Strict Implication,” *Bulletin of the AMS* 44.10 (1938), 737–744; [DOI and text](https://doi.org/10.1090/S0002-9904-1938-06860-7), full page images inspected | Primary authority for the Boolean setting, unary operation, Euclidean-circle construction, modal operations, and restricted theorem direction |
| `B-P2` | J. C. C. McKinsey, “A Solution of the Decision Problem for the Lewis Systems S2 and S4, with an Application to Topology,” *JSL* 6.4 (1941), 117–134; [DOI/record](https://doi.org/10.2307/2267105) | Later historical comparison; no Tang claim is inferred from it |
| `B-P3` | J. C. C. McKinsey and Alfred Tarski, “The Algebra of Topology,” *Annals of Mathematics* 45.1 (1944), 141–191; [DOI/record and text](https://doi.org/10.2307/1969080) | Later closure-algebra context, kept chronologically and substantively separate from Tang |
| `B-S1` | Charles A. Baylis, review of Tang 1938, *JSL* 4.1 (1939), 27; [DOI/record](https://doi.org/10.2307/2266218), page image inspected | Contemporary authority for the missing-converse limitation |
| `B-S2` | Robert Goldblatt, “Mathematical Modal Logic: A View of Its Evolution,” in *Handbook of the History of Logic*, vol. 7 (2006), especially 10–13; [author-hosted text](https://homepages.ecs.vuw.ac.nz/~rob/papers/modalhist.pdf) | Modern reconstruction of Tang and later interior/closure-algebra context |
| `B-S3` | G. Bezhanishvili, N. Bezhanishvili, J. Lucero-Bryan, and J. van Mill, “On Modal Logics Arising from Scattered Locally Compact Hausdorff Spaces,” *APAL* 170.5 (2019), 558–577; [author-hosted text](https://staff.fnwi.uva.nl/j.vanmill/papers/papers2019/APAL_on%20logics%20arising%20fom%20locally%20compact%20scattered%20spaces.pdf), especially 558 | Authoritative modern statement of the box/interior and diamond/closure convention and bounded historical sequence |

The already audited `revision/04a_tang_tsao_chen_research_dossier.md` remains the claim-level authority for the Tang public layer. Stage 5 must not silently expand its claims.

# Part A — Ladd-Franklin technique tool

## A1. Exact pedagogical object

The tool MUST teach and operate on this bounded object:

> signed relations of exclusion and incomplete exclusion between class terms, and Ladd-Franklin's test that converts a three-term categorical argument into a specified inconsistent triad (later called an antilogism).

It MUST NOT present itself as any of the following:

- Ladd-Franklin's complete algebra of logic;
- a free-form theorem prover;
- a propositional or modal-logic calculator;
- an implementation of System D;
- a reconstruction of every transformation in Shen 1927;
- a syllogism engine with existential import added to universal premises; or
- an implementation of Ladd's more general sums, products, identities, elimination calculus, or resolution of arbitrary problems.

## A2. Historical notation and its declared normalization

### A2.1 Two copulas

For web typography this specification transcribes the source signs as follows:

| Declared transcription | Source role | Source reading | Modern set normalization |
|---|---|---|---|
| `A \bar\vee B` | wedge with a negative/overline mark; exclusion or negative copula | “A is-not B”; A is wholly excluded from B | `A ∩ B = ∅` |
| `A \vee B` | incomplete wedge; incomplete exclusion or affirmative copula | “A is in part B”; A is not wholly excluded from B | `A ∩ B ≠ ∅` |

The overline belongs to the wedge sign, not to either term. A separate overline on `A` or `B` denotes the complement of that class relative to the selected universe of discourse. The two copulas are contradictories: changing only the copula changes exclusion to asserted overlap or overlap to exclusion. Both relations are symmetric as class relations.

The plain wedge MUST NOT be named, parsed, voiced, or translated as ordinary Boolean or propositional disjunction. In particular, `A \vee B` here is one relational statement asserting a witness in `A ∩ B`; it is not the truth-functional formula “A or B.” The implemented visual treatment SHOULD distinguish the historical copula from the site's modern modal/propositional `∨`, and its accessible name MUST say “incomplete exclusion” or “overlap relation,” not merely “or.”

### A2.2 The eight source-supported forms

Let `U` be a chosen universe, `Ā = U \ A`, and `B̄ = U \ B`. The following table is normative. The `EXCL` and `OVERLAP` names are Stage 5 modern normalization tokens, not historical notation.

| Historical transcription | Source gloss | Normalized relation | Set condition |
|---|---|---|---|
| `A \bar\vee B` | No A is B | `EXCL(A,B)` | `A ∩ B = ∅` |
| `A \vee B` | Some A is B | `OVERLAP(A,B)` | `A ∩ B ≠ ∅` |
| `A \bar\vee B̄` | All A is B | `EXCL(A,NOT B)` | `A ⊆ B` |
| `A \vee B̄` | Some A is not B | `OVERLAP(A,NOT B)` | `A \ B ≠ ∅` |
| `Ā \bar\vee B` | A includes all B | `EXCL(NOT A,B)` | `B ⊆ A` |
| `Ā \vee B` | A does not include all B | `OVERLAP(NOT A,B)` | `B \ A ≠ ∅` |
| `Ā \bar\vee B̄` | There is nothing besides A and B | `EXCL(NOT A,NOT B)` | `U ⊆ A ∪ B` |
| `Ā \vee B̄` | There is something besides A and B | `OVERLAP(NOT A,NOT B)` | `U \ (A ∪ B) ≠ ∅` |

Universal/exclusion forms do not assert that either named class has a member. Particular/incomplete-exclusion forms do assert a witness. The tool MUST preserve that asymmetry and MUST NOT infer a particular conclusion from universal premises merely because a traditional mnemonic assumes existential import.

### A2.3 Universe and zero signs

Ladd's `∞` denotes the selected universe of discourse and `0` the zero/empty class in the inspected discussion. The outer exclusion in the transcribed Theorem II uses her convention that a suppressed `∞` can mark the compound as unable to coexist or “exist.” These signs MAY appear in a source explanation and exact example, but they are not editable operands in the Stage 5 structured language. This avoids pretending that the tool implements the full historical class algebra.

## A3. Formal input language

### A3.1 Abstract syntax

The browser engine MUST store language-neutral structured data with this exact shape:

```text
Term       ::= "S" | "P" | "M"
Literal    ::= { "term": Term, "negated": Boolean }
Relation   ::= "EXCL" | "OVERLAP"
Statement  ::= {
                 "relation": Relation,
                 "left": Literal,
                 "right": Literal
               }

ArgumentInput ::= {
                    "mode": "argument",
                    "premises": [Statement, Statement],
                    "conclusion": Statement
                  }

TriadInput    ::= {
                    "mode": "triad",
                    "statements": [Statement, Statement, Statement],
                    "targetIndex": 0 | 1 | 2 | null
                  }
```

For tables and test fixtures only, this specification abbreviates `EXCL` as `E`, `OVERLAP` as `O`, and a complemented literal as `~S`, `~P`, or `~M`. Thus `E(S,~P)` is the machine-neutral normalization of “All S is P.” The browser MUST NOT use `~` as its visible historical complement glyph.

### A3.2 User entry

The interface MUST provide structured controls, not unrestricted natural-language parsing. A user may:

1. choose `argument` or `triad` mode;
2. choose exclusion or incomplete exclusion for each statement;
3. choose one of `S`, `P`, or `M` on each side;
4. toggle complement independently on each literal;
5. in guided mode, choose a source-supported categorical phrase or preset, which generates the same schema; and
6. in a confirmed antilogism, choose which member is treated as the target.

The categorical phrase helper MUST use the eight mappings in A2.2. It MUST show its generated signed relation before analysis. It MUST NOT silently reinterpret “All S is P” as `E(P,~S)`; the correct encoding is `E(S,~P)`, equivalent by relation symmetry only to `E(~P,S)`.

Each statement in an antilogism analysis must relate two distinct base terms. An input such as `E(S,~S)` may be evaluated by the modern semantic audit only when it occurs in argument mode, but it is outside the historical three-term rule. Unknown terms, unknown relations, missing members, extra premises, and nested complement input are syntax errors.

## A4. Semantics used by the program

### A4.1 Relation semantics

For the modern audit only, an interpretation is `I = (U,S^I,P^I,M^I)`, where `U` is nonempty and each term denotes a subset of `U`. Complement is relative to `U`. For any literals `L1,L2`:

```text
I ⊨ EXCL(L1,L2)    iff [[L1]]I ∩ [[L2]]I = ∅
I ⊨ OVERLAP(L1,L2) iff [[L1]]I ∩ [[L2]]I ≠ ∅
```

This set semantics is a declared modern normalization. It is used to produce countermodels and to guard the historical rule; it is not described as Ladd-Franklin's model theory.

### A4.2 Complete bounded semantic audit

For the three base terms, every individual has one of eight membership types in `{0,1}^3`. A model relevant to this language is determined by the nonempty set of types it realizes. The audit therefore enumerates all `2^8 - 1 = 255` nonempty sets of types in a fixed lexicographic order. Multiple individuals of one type cannot change the truth of an `EXCL` or `OVERLAP` statement, so this enumeration is complete for satisfiability and entailment in this bounded relational fragment.

The audit MUST:

- find and display the first canonical countermodel when the premises do not entail the conclusion;
- report whether a triad is jointly satisfiable;
- treat an empty class as allowed unless an `OVERLAP` statement supplies a witness;
- include the `000` membership type, so a nonempty universe does not create existential import for `S`, `P`, or `M`; and
- never upgrade semantic entailment outside the historical template into “valid by Ladd-Franklin's rule.”

## A5. Licensed transformations

No other transformation may be performed. In the source column, page references are to the printed work.

| Rule | Historical source | Preconditions | Exact output | Reversible? | Status |
|---|---|---|---|---|---|
| `LF-R1 CATEGORICAL-ENCODE` | `A-P1`, pp. 25–26 | One of the eight source forms and two selected base terms | The corresponding signed `EXCL`/`OVERLAP` statement in A2.2 | Yes, within the phrase table | Historically explicit mapping; token names modern |
| `LF-R2 HISTORICAL-RENDER` | `A-P1`, pp. 25–26 | A valid normalized statement | Wedge copula plus source-style term complement marks | Yes | Modern typography of original notation, not facsimile |
| `LF-R3 SET-NORMALIZE` | `A-P1`; `A-S1`, `A-S4` | A valid normalized statement and declared universe | Empty- or nonempty-intersection condition | Yes in this bounded language | Modern reconstruction |
| `LF-R4 CONTRADICT` | `A-P1`, p. 25; `A-P2`, pp. 647–649 | A valid statement | Toggle `EXCL ↔ OVERLAP`; preserve both literals and their order | Yes; involutive | Historically explicit |
| `LF-R5 ARGUMENT-TO-TRIAD` | `A-P1`, pp. 40–41 | Exactly two premises and one conclusion | `[premise1, premise2, LF-R4(conclusion)]` | Yes when the conclusion role is retained | Historically explicit rule of syllogism |
| `LF-R6 RELATION-SYMMETRY` | `A-P1`, class reading; `A-S4` | One `EXCL` or `OVERLAP` statement | Swap left and right literals only | Yes | Historically licensed class-relation symmetry |
| `LF-R7 TRIAD-REORDER` | `A-P2`, pp. 647–649; `A-S4` | Three statements | A permutation of the statement list, retaining stable source indices | Yes | Historically explicit statement-order indifference; canonical sorting modern |
| `LF-R8 ANTILOGISM-MATCH` | `A-P1`, pp. 39–41 | A three-statement triad | Template result and a condition-by-condition trace from A6 | No data mutation | Historically explicit rule, mechanically normalized |
| `LF-R9 TARGET-DERIVE` | `A-P2`, pp. 647–649 | `LF-R8` has passed and one member is marked as target | The contradictory of that target is the conclusion licensed by the other two | Yes by selecting a different target; not a local rewrite | Historically explicit metainference |
| `LF-R10 SEMANTIC-AUDIT` | `A-S1`, `A-S4`; exact bounded algorithm in A4.2 | Syntactically valid input | Satisfiability, entailment, or first canonical countermodel | No | Modern independent guard/reconstruction |

Uniform renaming of `S`, `P`, and `M` is permitted only inside `LF-R8` template matching and MUST be shown as matching metadata, not as a transformation of the user's statements. The program MUST NOT flip a term's complement mark, distribute a relation, eliminate a middle term, or infer an inclusion unless one of the rules above licenses the exact move.

## A6. Antilogism definition and recognition algorithm

### A6.1 Historical object

A declared typographic transcription of Ladd's 1883 Theorem II is:

```text
((a \bar∨ b)(b̄ \bar∨ c)(c ∨ a)) \bar∨
```

The final exclusion sign uses the source convention with the universe term suppressed: the compound of the three component propositions cannot coexist. In normalized relational order the inner triad is:

```text
E(a,b), E(c,~b), O(c,a)
```

Ladd-Franklin's 1912 verbal example has the same structure: no `a` is `b`; no `c` is non-`b`; and some `a` is `c` cannot all be true. “Antilogism” is the later name; “inconsistent triad” is appropriate when describing the 1883 result.

### A6.2 Mechanical recognition conditions

A triad is recognized if and only if all conditions below pass:

1. It contains exactly three statements: exactly two `EXCL` and exactly one `OVERLAP`.
2. It contains exactly three distinct base terms.
3. Each statement relates two different base terms.
4. The three unordered base-term pairs are all different; equivalently, the incidence graph is a triangle and every base term occurs exactly twice in distinct statements.
5. Exactly one base term is common to the two `EXCL` statements; its two occurrences have opposite complement polarity.
6. Each of the other two base terms occurs once in an `EXCL` and once in the `OVERLAP`, with the same complement polarity in both occurrences.

The trace MUST show each condition and the actual term/polarity values. A nearby or visually similar pattern is not sufficient.

### A6.3 Argument validity and target derivation

For an argument with two premises and conclusion `C`, the engine forms the triad containing the premises and `contradict(C)`. If and only if A6.2 passes, the result is `LF_VALID_ARGUMENT`. For an already confirmed triad, any two members entail the contradictory of the third. The UI may therefore let the user select any one target, but it MUST display the operation as:

```text
two retained members + confirmed inconsistent-triad template
    ⇒ contradictory of selected third member
```

It MUST NOT say that one relation was algebraically “solved for” by an unlisted cancellation operation.

### A6.4 Limits of classical reformulation

The modern set audit explains why the bounded template is inconsistent and supplies countermodels. It does not establish that Ladd used contemporary Tarskian semantics, first-order quantifiers, truth tables, or a modern completeness proof. Conversely, the historical wedge relations are not truth-functional connectives. The interface MUST visibly label every display as one of:

- `ORIGINAL SOURCE READING / 原始文献读法`;
- `HISTORICAL TRANSCRIPTION / 历史转写`;
- `MODERN SET NORMALIZATION / 现代集合规范化`; or
- `MODERN SEMANTIC AUDIT / 现代语义核验`.

## A7. Required interactive behavior

The replacement SHOULD be a compact workbench with the following sequence:

1. **Guided example or structured input.** Presets include the source triad, Barbara, Baroco, Bocardo, an invalid-middle case, and an existential-import trap.
2. **Normalization preview.** Show the categorical phrase, signed relation, historical transcription, and modern set condition side by side.
3. **Argument conversion.** In argument mode, explicitly contradict the conclusion and retain its source index.
4. **Template trace.** Evaluate all six A6.2 conditions; never jump directly to a result badge.
5. **Licensed conclusion.** On success, show the selected-target derivation and cite `A-P1`/`A-P2`. On failure, show the failed condition and, where one exists, a modern membership-type countermodel.
6. **Reset.** Restore a documented preset without reloading the page.

The exact final status codes are:

```text
NORMALIZED
LF_ANTILOGISM
LF_VALID_ARGUMENT
NOT_LF_ANTILOGISM
COUNTERMODEL_FOUND
OUTSIDE_LF_SCOPE
INPUT_ERROR
INTERNAL_INVARIANT_FAILURE
```

`OUTSIDE_LF_SCOPE` is required when the modern audit finds entailment but the historical three-term template does not apply. `INTERNAL_INVARIANT_FAILURE` is required if a template-certified argument nevertheless receives a semantic countermodel; ordinary users must see a safe error, not a result.

## A8. Machine-checkable Ladd-Franklin test vectors (18)

Rule traces below use `R1`–`R10` for `LF-R1`–`LF-R10`. `CM{...}` lists realized membership types in `S,P,M` order, with `1` for membership. The test runner MUST compare structured values, not rendered prose.

| ID | Input | Expected normalized representation | Expected sequence | Final status | Historical/formal reason |
|---|---|---|---|---|---|
| `LF-01` | historical plain wedge `S ∨ P` | `O(S,P)`; `S∩P≠∅` | `R1,R3` | `NORMALIZED` | Incomplete exclusion asserts overlap; it is not Boolean OR |
| `LF-02` | historical overlined wedge `S \bar∨ P` | `E(S,P)`; `S∩P=∅` | `R1,R3` | `NORMALIZED` | Source exclusion relation |
| `LF-03` | guided phrase “All S is P” | `E(S,~P)`; `S⊆P` | `R1,R2,R3` | `NORMALIZED` | Complement belongs on `P`; `E(P,~S)` would reverse the inclusion |
| `LF-04` | guided phrase “Some S is not P” | `O(S,~P)`; `S\P≠∅` | `R1,R2,R3` | `NORMALIZED` | Particular negative form asserts a witness |
| `LF-05` | `E(S,~P)` then contradict twice | `E→O→E`, literals unchanged | `R4,R4` | `NORMALIZED` | The copulas are contradictories and contradiction is involutive |
| `LF-06` | triad `[E(S,P),E(M,~P),O(S,M)]` | same triad; common exclusion term `P:+/-`; other signs agree | `R8,R10` | `LF_ANTILOGISM` | Exact Theorem-II pattern; semantic audit finds no joint model |
| `LF-07` | premises `E(S,P),E(M,~P)`; conclusion `E(S,M)` | negated conclusion `O(S,M)` completes `LF-06` | `R5,R8,R9,R10` | `LF_VALID_ARGUMENT` | First two members imply the contradictory of the overlap member |
| `LF-08` | premises `E(S,P),O(S,M)`; conclusion `O(M,~P)` | negated conclusion `E(M,~P)` completes `LF-06` | `R5,R8,R9,R10` | `LF_VALID_ARGUMENT` | Any member may be selected as target |
| `LF-09` | premises `E(M,~P),O(S,M)`; conclusion `O(S,P)` | negated conclusion `E(S,P)` completes `LF-06` | `R5,R8,R9,R10` | `LF_VALID_ARGUMENT` | Any member may be selected as target |
| `LF-10` | Barbara: `E(M,~P),E(S,~M) ⊢ E(S,~P)` | triad `[E(M,~P),E(S,~M),O(S,~P)]` | `R1,R5,R8,R10` | `LF_VALID_ARGUMENT` | Middle `M` has opposite signs in the two exclusions; other signs agree |
| `LF-11` | Baroco: `E(P,~M),O(S,~M) ⊢ O(S,~P)` | triad `[E(P,~M),O(S,~M),E(S,~P)]` | `R1,R5,R8,R10` | `LF_VALID_ARGUMENT` | Source example, printed “Baroko”; conventional name Baroco |
| `LF-12` | Bocardo: `O(M,~P),E(M,~S) ⊢ O(S,~P)` | triad `[O(M,~P),E(M,~S),E(S,~P)]` | `R1,R5,R8,R10` | `LF_VALID_ARGUMENT` | Source example, printed “Bokardo”; conventional name Bocardo |
| `LF-13` | `E(P,~M),E(S,~M) ⊢ E(S,~P)` | failed triad has `~M/~M` in the exclusions; `CM{101}` | `R5,R8,R10` | `COUNTERMODEL_FOUND` | Invalid middle-term manipulation: an S may be M and not P |
| `LF-14` | triad `[E(S,P),E(M,~P),O(S,~M)]` | other term `M` changes polarity between exclusion and overlap; joint model `CM{100}` | `R8,R10` | `NOT_LF_ANTILOGISM` | Superficial two-exclusion/one-overlap count is insufficient |
| `LF-15` | `E(M,~P),E(S,~M) ⊢ O(S,P)` | three exclusions after conclusion contradiction; `CM{000}` | `R5,R8,R10` | `COUNTERMODEL_FOUND` | Universal premises supply no existential import |
| `LF-16` | statement `E(S,T)` | none; unknown term `T` | syntax validation only | `INPUT_ERROR` | Grammar is exactly `S,P,M` |
| `LF-17` | statement `OR(S,P)` | none; unknown relation `OR` | syntax validation only | `INPUT_ERROR` | Prevents propositional-OR/exclusion confusion |
| `LF-18` | `E(S,P),O(M,~P) ⊢ E(S,~S)` | modern audit: entailed; historical pair/triangle conditions fail | `R5,R8,R10` | `OUTSIDE_LF_SCOPE` | A tautological set consequence is not evidence of an LF antilogism |

# Part B — Finite topological-semantics tool

## B1. Three-layer scholarly architecture

The interface MUST keep these layers visibly and programmatically distinct. A language switch must not collapse their labels.

### Layer 1 — Tang 1938 historical construction

This is a source-cited explanatory layer, not an editable finite model.

1. Tang begins with a Boolean ring with unit (`A`–`E`) and adds a unary operation transcribed as `x^∞` with:

   ```text
   F1: x^∞ x = x^∞
   F2: (xy)^∞ = x^∞ y^∞
   ```

2. In his principal geometric realization, `1` is the Euclidean plane, Boolean elements are point sets, multiplication is intersection, and complement is relative to `1`.
3. A point belongs to `x^∞` exactly when some Euclidean circle centered at that point lies wholly within `x`. In modern terminology this is `Int(x)`.
4. Tang gives:

   ```text
   interior: x^∞
   exterior: (1-x)^∞
   frontier: 1 - x^∞ - (1-x)^∞
   closure:  1 - (1-x)^∞
   ```

5. He defines possibility by `◇x = 1-(1-x)^∞`, so possibility corresponds to closure and the dual `~◇~x` to interior.
6. His strict implication can be normalized as:

   ```text
   x ≺ y = ~◇(x~y) = (x ⊃ y)^∞
   ```

   It is the interior of the material implication, equivalently the exterior of the counterexample set `x ∩ (1-y)`. The hooked historical sign and source punctuation must be labeled as transcription when normalized.
7. Tang derives the Lewis principles he treats from his algebraic postulates. His theorem 36 is restricted to strict implications in the represented theory `T` and assertibility in his interpretation.
8. Baylis's contemporary review identifies the missing converse: Tang does not show that the Lewis postulates imply the whole `A`–`F2` algebraic postulate set. The construction therefore MUST NOT be advertised as an exact sound-and-complete semantics for S2.

Tang used Euclidean point sets and centered circles. He did not present arbitrary finite topological spaces, did not call the main construction an S4 semantics, and did not prove the modern completeness claim “S4 is valid exactly in all topological spaces.”

### Layer 2 — Modern finite topological model semantics

This is the executable layer. It is explicitly modern and is defined in B2–B7.

### Layer 3 — Modern comparison with Tang

Only the following comparisons are safe:

- Tang's `x^∞` in the principal plane construction is mathematically the topological interior of `x`.
- Tang's defined possibility operation is closure, dual to interior.
- The modern convention `□ = Int` and `◇ = Cl` preserves that operation-level comparison.
- McKinsey 1941 and McKinsey–Tarski 1944 are later developments in the history of topological/closure-algebraic semantics.
- A finite topology is a computational teaching model for the modern definitions, not a model that Tang constructed and not evidence for Tang's completeness.

The UI MUST label material as `TANG 1938`, `MODERN FINITE MODEL`, `MODERN NOTATION`, or `LATER THEOREM/CONTEXT`. Chronology alone must not be converted into a claim of causal influence.

## B2. Exact finite model structure and bounds

An executable model is:

```text
M = (X, τ, V)
```

where:

- `X` is a finite nonempty set of point identifiers;
- `1 ≤ |X| ≤ 5`;
- `τ ⊆ P(X)` is represented as a duplicate-free list of subsets of `X`;
- `V : {p,q,r} → P(X)` is a total valuation; and
- evaluation at a point additionally requires a selected `x ∈ X`.

Point identifiers MUST be unique, nonempty, and restricted to a safe display alphabet such as `a`–`e`. Machine serialization MUST use arrays in the declared point order; set equality ignores array order, but canonical output sorts by that order. A valuation containing a point outside `X`, a duplicate open set in serialized input, or an open set containing an outside point is an input error.

The bound of five points is a product constraint, not a mathematical claim. It keeps the custom-topology controls, all-valuation checks over three atoms (`2^(5·3) = 32768` assignments), output tables, and keyboard interaction bounded.

## B3. Topology validation

The engine MUST check all of the following before evaluating any formula:

1. `∅ ∈ τ`;
2. `X ∈ τ`;
3. for every `U,V ∈ τ`, `U ∪ V ∈ τ`; and
4. for every `U,V ∈ τ`, `U ∩ V ∈ τ`.

Because `τ` itself is finite, closure under binary unions plus `∅` is equivalent to closure under arbitrary unions of subfamilies of `τ`; closure under binary intersections plus `X` is equivalent to closure under finite intersections, including the empty intersection. The implementation may therefore use the pairwise algorithm above, but its explanation MUST still state the ordinary arbitrary-union and finite-intersection axioms.

Validation order is deterministic: nonempty `X`, subset hygiene, duplicates, `∅`, `X`, then pairwise unions and intersections in canonical set order. On failure the engine MUST report the first witness, for example `U∪V={a,b} is absent`. It MUST NOT attempt modal evaluation on an invalid topology.

Canonical set order is increasing bit-mask value in the declared point order (`a` is the least-significant bit), and pair witnesses are checked lexicographically in that order. This makes error witnesses and oracle comparisons reproducible.

## B4. Set operations and modal semantics

For every `A ⊆ X`:

```text
complement(A) = X \ A
Int(A)        = ⋃ { U ∈ τ | U ⊆ A }
Cl(A)         = X \ Int(X \ A)
```

The closure identity is the normative implementation definition; tests SHOULD also independently verify that it is the intersection of all closed supersets of `A`.

For a formula `φ`, its truth set is written `[[φ]]M`:

```text
[[p]]M       = V(p)                         (and likewise q,r)
[[¬φ]]M      = X \ [[φ]]M
[[φ ∧ ψ]]M  = [[φ]]M ∩ [[ψ]]M
[[φ ∨ ψ]]M  = [[φ]]M ∪ [[ψ]]M
[[φ → ψ]]M  = (X \ [[φ]]M) ∪ [[ψ]]M
[[□φ]]M     = Int([[φ]]M)
[[◇φ]]M     = Cl([[φ]]M)
```

Truth at the selected point is membership:

```text
M,x ⊨ φ iff x ∈ [[φ]]M
```

Truth throughout the current model means `[[φ]]M = X`. These are different result fields and MUST never be conflated.

## B5. Formula language and parser

### B5.1 Grammar

Whitespace is ignored between tokens. The grammar is:

```text
formula      ::= implication
implication  ::= disjunction [ "→" implication ]
disjunction  ::= conjunction { "∨" conjunction }
conjunction  ::= prefix { "∧" prefix }
prefix       ::= atom
               | "¬" prefix
               | "□" prefix
               | "◇" prefix
               | "(" formula ")"
atom         ::= "p" | "q" | "r"
```

Precedence is prefix operators, then `∧`, then `∨`, then `→`. Conjunction and disjunction associate left; implication associates right. For example, `p→q→r` parses as `p→(q→r)`, while `¬p∧q∨p` parses as `(¬p∧q)∨p`.

For keyboard-only entry the lexer MAY accept these exact ASCII aliases and must immediately normalize them in the preview:

```text
!  = ¬      &  = ∧      |  = ∨      -> = →
[] = □      <> = ◇
```

No implicit conjunction, constants, equality, quantifiers, announcement operators, epistemic operators, user-defined atoms, or alternate meanings for `[]`/`<>` are allowed. Atom names are case-sensitive.

### B5.2 Parser output and limits

The parser MUST produce an AST with only these node types:

```text
ATOM(name)
NOT(child)
AND(left,right)
OR(left,right)
IMPLIES(left,right)
BOX(child)
DIAMOND(child)
```

It MUST also produce a fully parenthesized Unicode normalized display. Input is capped at 128 non-whitespace tokens and nesting depth 32. Unknown characters, empty parentheses, missing operands, adjacent atoms, unmatched parentheses, or an exceeded bound produce `FORMULA_ERROR` with a source offset; no partial truth result is shown.

## B6. Required outputs

For every custom or preset state, the executable layer MUST expose:

1. the canonical point set `X`;
2. the entered open sets `τ`;
3. topology verdict and, on failure, an exact witness;
4. the selected valuation `V(p),V(q),V(r)`;
5. the selected point, or a prompt if none is selected;
6. the normalized formula and an expandable AST;
7. one stable postorder row for every AST-node occurrence, including repeated subformulas;
8. each node's truth set;
9. for every `BOX`/`DIAMOND` node, its operand set and resulting `Int`/`Cl` set;
10. the complete formula truth set;
11. truth or falsity at the selected point; and
12. whether the formula is true throughout the current model.

The output vocabulary MUST use the following qualified labels:

```text
TRUE_AT_SELECTED_POINT
FALSE_AT_SELECTED_POINT
TRUE_THROUGHOUT_CURRENT_MODEL
NOT_TRUE_THROUGHOUT_CURRENT_MODEL
ALL_VALUATIONS_TRUE_IN_CURRENT_TOPOLOGY
COUNTERVALUATION_IN_CURRENT_TOPOLOGY
TOPOLOGY_VALID
TOPOLOGY_INVALID
FORMULA_ERROR
INPUT_ERROR
INTERNAL_INVARIANT_FAILURE
```

It MUST NOT use “theorem,” “proved,” “modal validity,” or “valid in topology” for a single valuation or a single model.

## B7. Principle checking and exact quantification

The default evaluation is for the current valuation only. A separate, explicitly requested principle check MAY enumerate every subset assignment to each distinct atom occurring in the entered formula while holding `X` and `τ` fixed. For `k` distinct atoms it checks exactly `2^(|X|k)` valuations.

The result text MUST say one of:

- “true for the current valuation in this model”;
- “true for every valuation of the occurring atoms in this fixed finite topology”; or
- “countervaluation found in this fixed finite topology.”

The checker MUST return the first canonical countervaluation and the formula truth set when one exists. It MUST NOT quantify over other topologies, other point sets, substitutions of arbitrary formulas for atoms, or all topological spaces. A successful finite brute-force check is not a soundness, completeness, or theoremhood result.

Sample buttons may check `□p→p` (T), `□p→□□p` (4), and `p→□◇p` (B-shaped comparison) under this fixed-topology/all-valuations quantifier. They MUST be described as sample formulas, not as a history of Tang's postulates.

## B8. Verified model presets

All presets are labeled modern examples. The listed calculations were independently enumerated during Stage 5A and are normative test fixtures.

| ID | `X` | `τ` | Valuation and selected point | Verified calculations |
|---|---|---|---|---|
| `DISCRETE-2` | `{a,b}` | `∅,{a},{b},{a,b}` | `p={a}`, `q={b}`, `r=∅`; point `a` | `Int(p)=Cl(p)={a}` |
| `INDISCRETE-2` | `{a,b}` | `∅,{a,b}` | `p={a}`, `q={b}`, `r=∅`; point `a` | `Int(p)=∅`; `Cl(p)={a,b}` |
| `SIERPINSKI-2` | `{a,b}` | `∅,{b},{a,b}` | `p={b}`, `q={a}`, `r=∅`; point `b` | `Int(p)={b}`; `Cl(p)=X`; `Int(q)=∅`; `Cl(q)={a}` |
| `NONTRIVIAL-3` | `{a,b,c}` | `∅,{a},{b},{a,b},{a,b,c}` | `p={a,c}`, `q={b}`, `r=∅`; point `c` | `Int(p)={a}`; `Cl(p)={a,c}` |

Preset identifiers, point order, open sets, and valuations MUST remain stable so browser and oracle outputs are comparable.

## B9. Required interaction design

The replacement SHOULD use one bounded workbench, not a site-wide redesign:

1. A non-editable **Tang 1938 source card** presents Layer 1 with page citations and the Baylis limitation.
2. A visibly separate **modern finite model** area offers the four presets and a custom model editor.
3. The custom editor builds `X`, chooses members of `τ` from `P(X)`, chooses atom valuations, and selects a point. It validates before enabling formula evaluation.
4. A formula field and accessible operator buttons feed the exact parser. The normalized parse appears before evaluation.
5. Results expose topology witnesses, truth sets, subformula sets, and point/model scope in text and set notation.
6. A separately labeled all-valuations action states its quantifier before it runs.
7. Reset restores the selected preset. Changing `X` must remove invalid set members, clear a now-missing point, and require revalidation; it must never silently assign a replacement point.

No output may depend on shape, animation, or color alone. A shape MAY illustrate a set only after the textual set is present and identical.

## B10. Independent oracle design for both tools

Stage 5 implementation SHOULD add one small Python-standard-library oracle at:

```text
scripts/stage5_formal_oracle.py
```

It is not created in Stage 5A. Its requirements are:

1. It MUST NOT import, translate, execute, or share source code with the browser engines.
2. It MUST expose independent `ladd`, `topology`, and `all-vectors` command modes.
3. Its Ladd mode independently implements literal set semantics, the six A6.2 template checks, contradiction, and the 255-model audit.
4. Its topology mode independently checks topology axioms, computes interior and closure, tokenizes/parses the B5 grammar, and recursively evaluates truth sets.
5. JSON input and output use sorted point arrays and the abstract tokens in this specification; rendered HTML is never an oracle input.
6. `all-vectors` owns an independently transcribed copy of all `LF-*` and `TS-*` fixtures below and exits nonzero on the first mismatch.
7. The browser test suite may compare its structured result to oracle JSON, but browser production code and the oracle must share neither evaluator code nor generated bundles.
8. The oracle MUST check both `Cl(A)=X\Int(X\A)` and the closed-superset definition, and treat disagreement as `INTERNAL_INVARIANT_FAILURE`.

Expected command contract for the later implementation:

```text
python3 scripts/stage5_formal_oracle.py all-vectors
python3 scripts/stage5_formal_oracle.py ladd --json <case.json>
python3 scripts/stage5_formal_oracle.py topology --json <case.json>
```

Exit `0` means the requested computation completed and its JSON result was emitted, including mathematically false/countermodel results. Exit `2` means invalid input. Exit `1` means an oracle invariant or expected-vector mismatch. Tests MUST compare the JSON status rather than treating every exit `0` as “valid.”

## B11. Machine-checkable topology test vectors (25)

`D2=DISCRETE-2`, `I2=INDISCRETE-2`, `SP2=SIERPINSKI-2`, and `N3=NONTRIVIAL-3` abbreviate the four B8 presets; `SP2` is deliberately not called `S2`, to avoid confusion with Lewis's modal system. `Eval(F)` means the complete postorder evaluation required by B6. All displayed sets are canonical arrays in actual fixtures.

| ID | Input | Expected normalized/calculated output | Expected sequence | Expected final status field(s) | Formal reason |
|---|---|---|---|---|---|
| `TS-01` | preset `D2` | topology true; `Int({a})=Cl({a})={a}` | validate, set ops | `TOPOLOGY_VALID` | Powerset topology |
| `TS-02` | preset `I2` | topology true; `Int({a})=∅`, `Cl({a})=X` | validate, set ops | `TOPOLOGY_VALID` | Indiscrete topology |
| `TS-03` | preset `SP2` | topology true; p/q calculations exactly B8 | validate, set ops | `TOPOLOGY_VALID` | Nontrivial two-point topology |
| `TS-04` | preset `N3` | topology true; `Int(p)={a}`, `Cl(p)={a,c}` | validate, set ops | `TOPOLOGY_VALID` | Nontrivial three-point topology |
| `TS-05` | `X=∅, τ={∅}` | error `EMPTY_POINT_SET` | structural validation | `INPUT_ERROR` | Model requires nonempty X |
| `TS-06` | `X={a}, τ={{a}}` | `MISSING_EMPTY_SET` | topology validation | `TOPOLOGY_INVALID` | `∅∉τ` |
| `TS-07` | `X={a,b}, τ={∅,{a}}` | `MISSING_WHOLE_SET` | topology validation | `TOPOLOGY_INVALID` | `X∉τ` |
| `TS-08` | `X={a,b,c}, τ={∅,{a},{b},X}` | union witness `{a}∪{b}={a,b}` absent | topology validation | `TOPOLOGY_INVALID` | Not union-closed |
| `TS-09` | `X={a,b,c}, τ={∅,{a,b},{b,c},X}` | intersection witness `{a,b}∩{b,c}={b}` absent | topology validation | `TOPOLOGY_INVALID` | Not finite-intersection-closed |
| `TS-10` | `X={a,b}`, valid discrete τ, `V(p)={c}` | `VALUATION_POINT_OUTSIDE_X:c` | structural validation | `INPUT_ERROR` | Valuations must be subsets of X |
| `TS-11` | `D2`, formula `□p`, point `a` | AST `BOX(p)`; operand/result `{a}`; truth set `{a}`; point true; not throughout | parse, Eval | `TRUE_AT_SELECTED_POINT` + `NOT_TRUE_THROUGHOUT_CURRENT_MODEL` | Interior in a discrete space is identity |
| `TS-12` | `I2`, formula `□p`, point `a` | truth set `∅`; point false; not throughout | parse, Eval | `FALSE_AT_SELECTED_POINT` + `NOT_TRUE_THROUGHOUT_CURRENT_MODEL` | No nonempty proper open subset |
| `TS-13` | `I2`, formula `◇p`, point `a` | truth set `X`; point true; throughout | parse, Eval | `TRUE_AT_SELECTED_POINT` + `TRUE_THROUGHOUT_CURRENT_MODEL` | Closure of nonempty proper set is X |
| `TS-14` | `SP2`, formula `□p`, point `b` | truth set `{b}`; point true; not throughout | parse, Eval | `TRUE_AT_SELECTED_POINT` + `NOT_TRUE_THROUGHOUT_CURRENT_MODEL` | `p={b}` is open |
| `TS-15` | `SP2`, formula `◇p`, point `b` | truth set `X`; point true; throughout | parse, Eval | `TRUE_AT_SELECTED_POINT` + `TRUE_THROUGHOUT_CURRENT_MODEL` | `p={b}` has closure X |
| `TS-16` | `SP2`, formula `□q∨◇q`, point `b` | modal rows `□q=∅`, `◇q={a}`; complete truth set `{a}` | parse, Eval | `FALSE_AT_SELECTED_POINT` + `NOT_TRUE_THROUGHOUT_CURRENT_MODEL` | `q={a}` is closed but has empty interior |
| `TS-17` | `SP2`, formula `□◇p` | postorder: `p={b}`, `◇p=X`, `□◇p=X` | parse, Eval | `TRUE_AT_SELECTED_POINT` + `TRUE_THROUGHOUT_CURRENT_MODEL` | Requires both modal intermediate sets |
| `TS-18` | `SP2`, formula `p→q`, point `b` | AST `IMPLIES(p,q)`; truth set `{a}`; point false; not throughout | parse, Eval | `FALSE_AT_SELECTED_POINT` + `NOT_TRUE_THROUGHOUT_CURRENT_MODEL` | Material implication is complement/union |
| `TS-19` | `SP2`, formula `¬p∧q∨p` | normalized `((¬p∧q)∨p)`; truth set `X` | parse, Eval | `TRUE_AT_SELECTED_POINT` + `TRUE_THROUGHOUT_CURRENT_MODEL` | Verifies prefix/and/or precedence |
| `TS-20` | `SP2`, all-valuation check `□p→p` | all 4 assignments to p yield X | parse, enumerate, Eval | `ALL_VALUATIONS_TRUE_IN_CURRENT_TOPOLOGY` | Interior is contained in its operand |
| `TS-21` | `SP2`, all-valuation check `□p→□□p` | all 4 assignments to p yield X | parse, enumerate, Eval | `ALL_VALUATIONS_TRUE_IN_CURRENT_TOPOLOGY` | Interior is idempotent |
| `TS-22` | `SP2`, all-valuation check `p→□◇p` | countervaluation `p={a}`; truth set `{b}` | parse, enumerate, Eval | `COUNTERVALUATION_IN_CURRENT_TOPOLOGY` | Demonstrates fixed-topology failure without a global claim |
| `TS-23` | valid `SP2`, formula `□(p∨` | parse error at end, no truth set | tokenize, parse | `FORMULA_ERROR` | Missing operand/parenthesis |
| `TS-24` | invalid topology from `TS-08`, formula `p` | formula evaluation absent; union witness retained | topology validation, gate | `TOPOLOGY_INVALID` | Invalid models cannot yield modal results |
| `TS-25` | `SP2`, formula `□p`, selected point `b` | truth set `{b}`; point true; throughout false | parse, Eval, scope labels | `TRUE_AT_SELECTED_POINT` + `NOT_TRUE_THROUGHOUT_CURRENT_MODEL` | Explicitly separates point truth from whole-model truth |

# Part C — Cross-tool acceptance specification

## C1. Functional requirements

### Ladd-Franklin

- `LF-FR-01`: Accept only the A3 structured language and guided generators.
- `LF-FR-02`: Render all four views—source phrase, historical transcription, signed normalization, and set normalization—from one language-neutral statement.
- `LF-FR-03`: Apply only `LF-R1` through `LF-R10`, with a visible license/source for every step.
- `LF-FR-04`: Test every A6.2 condition and support all three target choices.
- `LF-FR-05`: Produce a canonical modern countermodel for invalid arguments where one exists.
- `LF-FR-06`: Implement every `LF-*` vector exactly.

### Topology

- `TS-FR-01`: Keep Tang, modern finite model, and later comparison layers distinct.
- `TS-FR-02`: Validate topology before formula evaluation and expose exact failure witnesses.
- `TS-FR-03`: Parse only B5 and calculate every B4 truth set.
- `TS-FR-04`: Show all modal intermediate sets, point truth, and whole-model truth.
- `TS-FR-05`: Quantify principle checks exactly as B7.
- `TS-FR-06`: Implement every `TS-*` vector exactly.

## C2. Mathematical invariants

The implementation and independent oracle MUST assert:

1. `contradict(contradict(s)) = s` for every Ladd statement.
2. Relation symmetry preserves statement truth.
3. Every `LF-R8` success is semantically inconsistent across all 255 membership-type models.
4. Every `LF_VALID_ARGUMENT` has no bounded countermodel.
5. Every emitted countermodel satisfies all premises and falsifies the conclusion when reevaluated.
6. Every open set and valuation remains a subset of `X`.
7. `Int(A) ⊆ A ⊆ Cl(A)`.
8. `Int(Int(A)) = Int(A)` and `Cl(Cl(A)) = Cl(A)`.
9. `Int(A∩B)=Int(A)∩Int(B)` and `Cl(A∪B)=Cl(A)∪Cl(B)`.
10. `Cl(A)=X\Int(X\A)` and agrees with intersection of closed supersets.
11. Every formula truth set is a subset of `X`.
12. Point truth equals membership in the complete formula truth set.
13. `TRUE_THROUGHOUT_CURRENT_MODEL` occurs if and only if the complete truth set equals `X`.

An invariant failure is never a pedagogical “false” result; it is `INTERNAL_INVARIANT_FAILURE`, disables the affected result, and leaves the static explanation readable.

## C3. Error cases

The Ladd engine MUST handle unknown/missing terms, unsupported relation tokens, repeated base terms where the template requires distinct terms, wrong premise counts, incomplete statements, and impossible target indices. The topology engine MUST handle empty/oversized `X`, duplicate/unsafe identifiers, malformed subsets, missing topology axioms, union/intersection witnesses, invalid valuations, missing selected points, malformed/oversized formulas, and excessive nesting. Errors must identify the field and preserve the user's other valid state.

Neither tool may use an uncaught exception as a diagnostic. Initialization failure must leave its no-JavaScript/static explanation intact and keep enhancement-only controls hidden or disabled.

## C4. Source traceability requirements

- Every historical notation card, historical formula, transformation explanation, Tang construction statement, and limitation MUST carry one or more source IDs from section 3 and a page/location where available.
- Every modern normalization MUST be labeled modern at the block level, not only in a distant disclaimer.
- Browser source metadata SHOULD store stable local source IDs; translated labels may change, IDs may not.
- The implementation MUST NOT cite Shen 1927 for a transformation not verified from accessible text.
- Tang theorem output MUST retain the restricted direction and Baylis limitation.
- Finite model calculations cite modern semantic definitions, never Tang as if he supplied the finite model.

## C5. Accessibility and UI invariants

1. All controls work by keyboard with native buttons, radios, checkboxes, selects, and labeled text inputs where practical.
2. Focus order follows the calculation order; visible focus is retained.
3. Relation type, polarity, topology validity, set membership, truth scope, and errors are conveyed in text/symbols, never color alone.
4. Dynamic result summaries use a restrained `aria-live="polite"`; long step/subformula tables are not repeatedly announced in full.
5. Set editors expose selected members by accessible name and count.
6. Historical glyphs have explicit spoken labels, especially “overlined wedge, exclusion” and “plain wedge, incomplete exclusion.”
7. Math and set tables use local horizontal scrolling only when necessary; neither tool may create whole-page overflow at 320 CSS pixels.
8. Reset and preset actions state what will change and return focus predictably.
9. Printed output includes current input/model, normalized form, result scope, steps/intermediate sets, and source labels; enhancement controls may be omitted from print.

## C6. Bilingual invariants

- All visible labels, instructions, diagnostics, status explanations, source-layer labels, and no-JavaScript text have reviewed Chinese and English entries.
- `html.lang` and the toggle's accessible name update through the existing shared runtime.
- Mathematical tokens, source IDs, model IDs, statement objects, topology, valuation, formula AST, selected point, selected target, step progress, and results are language-neutral state.
- Switching language re-renders labels only. It MUST NOT reset, reparse differently, reorder sets, change a target, change the selected point, or rerun with a different valuation.
- Switching Chinese → English → Chinese and English → Chinese → English must yield the exact same serialized state and mathematical output.
- Chinese and English result text must express the same quantifier: current valuation, selected point, current model, or all valuations in the fixed topology.

## C7. No-JavaScript and failure behavior

Before successful initialization, all editable enhancement controls MUST be hidden or disabled and absent from the tab order. Static HTML MUST still contain:

- for Theme I: the two copulas, their non-disjunction warning, the canonical inconsistent triad, one licensed derivation, and a statement that interactive checking requires JavaScript;
- for Theme II: Tang's construction and limitation, the exact modern model/semantics definitions, one fully worked Sierpiński calculation, and a statement that model editing requires JavaScript.

If the shared runtime or page script fails, no wrong formula/model result, blank research section, or inert focusable control may appear. Existing research prose remains readable. Successful initialization reveals controls only after the engine, translations, required roots, and initial invariant checks all pass.

## C8. Acceptance test strategy

Stage 5 implementation is acceptable only when all of the following pass:

1. browser unit tests for all 18 `LF-*` and all 25 `TS-*` vectors;
2. the independent Python oracle's same 43 vectors;
3. browser/oracle structured-result comparison for every vector;
4. exhaustive 255-model cross-check for every LF rule-certified argument fixture;
5. exhaustive subset checks for B8 presets and every topology invariant in C2;
6. parser precedence, associativity, alias, malformed-input, token-limit, and depth-limit tests;
7. current-valuation versus all-valuations scope tests;
8. keyboard-only operation of every input, preset, step, target, evaluation, language, and reset control;
9. Chinese/English round-trip state serialization equality;
10. no-JavaScript, missing shared runtime, and missing page-script checks;
11. 320-pixel viewport and print checks; and
12. a source-ID scan proving that every historical/transformation block has a known source and every modern block has an explicit layer label.

The total formal test-vector register in this specification is **43**: **18 Ladd-Franklin** and **25 topology**.

## C9. Stage 5A implementation boundary and unresolved issues

This specification creates no browser implementation and authorizes no content rewrite. A later Stage 5 implementation may replace only the two scoped widget surfaces and add their bounded engines, styles, tests, and one independent oracle.

The following issues remain deliberately unresolved but do not block the bounded tools:

1. The inaccessible full text of Shen 1927 may contain useful expository transformations, but none may be added until directly checked.
2. The inaccessible portion of Ladd-Franklin 1928 may refine later terminology, but the tool's rules remain anchored to the accessible 1883 and 1912 primary texts.
3. No formal equivalence between Ladd-Franklin's full logic and modern System D has been established; the tool makes none.
4. Tang's theorem 36 has not been converted into an unrestricted modern completeness theorem and must not be so described.
5. Finite-topology calculations illustrate modern semantics only; they answer no question of causal transmission from Tang to McKinsey or Tarski.
