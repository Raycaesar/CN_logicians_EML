# Stage 4 Closure and Stage 5 Work Max Read-Only Audit

Audit date: 2026-08-12 (UTC)  
Repository: `Raycaesar/CN_logicians_EML`  
Candidate branch: `controlled-modernization`  
Candidate HEAD: `460af4c2f7080a6012b62d44f030560dc1e9ef0d`  
Direct pre-Stage-5 preservation baseline: `791301e5737b707893fc0f0356ee6ab7853febfe`

This was an independent read-only audit. The candidate repository was not edited. Temporary audit code and checkouts were kept outside the candidate worktree.

## 1. Executive verdict

`PASS SUBJECT TO LOCAL CONTROLLED REPAIRS`

All six Stage 4 P2 findings are closed. The Stage 5 formal specification, Franklin relation engine, finite-topology engine, formula semantics, validity boundaries, Tang boundary, and protected Shen proof are mathematically and historically sound within their declared scopes. A separately written audit oracle found no semantic disagreement.

There are no P0 or P1 findings. Five P2 findings remain:

1. the Stage 5 log identifies the wrong current HEAD and working-tree state and lacks a post-commit reconciliation;
2. the current baseline-to-candidate range fails `git diff --check` on four trailing-whitespace lines, contrary to the log's unreconciled cleanliness conclusion;
3. Franklin print output can omit later steps and print a pending-result prompt after navigation is hidden;
4. topology model-validation errors are announced globally but are not programmatically associated with the responsible model-editing groups; and
5. the exact interactive candidate still lacks the real-browser viewport, keyboard traversal, and rendered-print evidence required by the formal specification.

The first four are small local source/log repairs. The fifth is a bounded closure-evidence task. None changes the scholarly or mathematical design.

Independent audit coverage included:

- 4 topology presets, all 20 carrier subsets, and 112 subset-pair invariant cases;
- 564 independently parsed/evaluated formula cases, 17 malformed formulas, and 24 all-valuation checks;
- all 255 Franklin membership-type models, 48 oriented signed statements, 12,240 statement/model evaluations, all 17,296 three-statement combinations, and 600 independently sampled arguments;
- all 18 Franklin and 25 topology specification vectors;
- Stage 4 claim maps containing 60 Tang blocks and 40 Jin blocks;
- a fresh detached checkout at the candidate commit; and
- mechanical preservation checks against `791301e...`.

## 2. Candidate history and exact scope

### History

| Item | Independently established result |
|---|---|
| Candidate HEAD | `460af4c2f7080a6012b62d44f030560dc1e9ef0d` |
| Candidate parent | `791301e5737b707893fc0f0356ee6ab7853febfe` |
| Merge base with preservation baseline | `791301e5737b707893fc0f0356ee6ab7853febfe` |
| Commit distance | One direct child commit |
| Commit subject | `stage complete` |
| Commit author/date | Raycaesar, 2026-08-12T19:04:28+08:00 |
| Worktree state during audit | Clean, detached at the candidate commit |
| Range size | 29 paths; 10,345 insertions; 313 deletions |

### Exact changed-path inventory

The categories below are exhaustive and sum to all 29 paths in `git diff --name-status 791301e... 460af4c...`.

| Classification | Status and paths |
|---|---|
| Stage 4 closure | `M css/research.css`; `M js/scholar-page.js`; `M research-3.html`; `M research-4.html`; `M scholar.html`; `M revision/01_stage1_p1_repairs_implementation_log.md`; `M revision/02_stage2_shared_architecture_implementation_log.md`; `M revision/03_stage3_visual_accessibility_implementation_log.md`; `M revision/04_stage4_tang_jin_research_pages_implementation_log.md`; `M revision/04_stage4_tang_jin_source_claim_spec.md`; `A scripts/check-stage4.py`; `A scripts/check-scholar-fallback.js` |
| Stage 5 specification | `A revision/05a_stage5_interactive_tools_formal_spec.md` |
| Franklin implementation | `A css/franklin-explorer.css`; `A js/franklin-explorer.js`; `M research-1.html`; `M js/research-1.js` |
| Topology implementation | `A css/topology-explorer.css`; `A js/topology-explorer.js`; `M research-2.html`; `M js/research-2.js` |
| Stage 5 tests/oracles | `A scripts/check-franklin-explorer.js`; `A scripts/check-franklin-oracle.py`; `A scripts/check-topology-explorer.js`; `A scripts/topology_oracle.py`; `A scripts/check-theme2-integration.js`; `A scripts/check-stage5-site.py` |
| Logs/audits | `A revision/05_stage3_closure_and_stage4_work_audit.md`; `A revision/05_stage5_interactive_logic_tools_implementation_log.md` |

### Scope and hygiene

- No route HTML file was added, deleted, or renamed. The only new HTML `href` targets are the two scoped explorer stylesheets; the only new script routes are the two explorer engines.
- No portrait path or blob changed. All ten portrait Git blob IDs and SHA-256 values match the baseline.
- No package manifest, lockfile, framework, build system, backend, client router, or other runtime dependency was added.
- KaTeX remains `0.16.8` on Theme II and Theme III.
- The only tracked binaries are the same ten portrait JPEG/PNG files present at the baseline. No PDF, scan, OCR output, bytecode, cache, archive, `node_modules`, or `Zone.Identifier` sidecar is tracked.
- No developer-specific `/home/...`, `/Users/...`, `/workspace/...`, `/root/...`, Windows drive path, or `file://` dependency appears. Neutral `<TEMP_DIR>` examples and loopback-server commands are documentary, not dependencies.
- `index.html`, `CLF.html`, `data/scholars.js`, publication material, team material, README, and all portraits are outside the changed range.
- Substantive public changes are limited to the authorized replacement tool surfaces and the separately labeled Tang/modern comparison cards. Tang/Jin Stage 4 changes are claim attributes only; their visible text and TeX are unchanged.

## 3. Stage 4 closure verification

| Finding | Result | Independent evidence |
|---|---|---|
| `S4-AUD-01` | Closed | The old first line now says `SUPERSEDED — USER AUTHORIZED DIRECT WEB-RESEARCH IMPLEMENTATION`. The governance note expressly denies retroactive approval. All 32 historical hold rows are reconciled: 18 resolved by later dossier evidence, 6 omitted/not implemented, and 8 unresolved/not implemented. Rows mapped only to a limitation remain unresolved rather than being converted into affirmative approval. |
| `S4-AUD-02` | Closed | Stage 4 log §42 records baseline `bef939a...`, candidate `791301e...`, and the exact 24-path Git inventory. Independent `git diff --name-status` comparison matches every status/path. |
| `S4-AUD-03` | Closed | An independent semantic review of all 60 marked Tang blocks and 40 Jin blocks found at least one valid dossier ID per substantive block and no merely decorative/mismatched attachment. The mappings preserve the dossier's claim strength and limitation boundaries. |
| `S4-AUD-04` | Closed | The scholar language button is statically `hidden disabled aria-disabled="true"`. No-JS, missing shared runtime, missing scholar data, and missing renderer checks retain the five-link bilingual directory and no inert language control. Normal valid, missing, unknown, and encoded-unknown routes remain safe. |
| `S4-AUD-05` | Closed | No unresolved `--color-text-muted` remains. The replacement token resolves to `--color-muted: #59636e`; a rendered exact-commit static shell computed `rgb(89, 99, 110)`. Contrast against white is 6.114:1. |
| `S4-AUD-06` | Closed | Path/cache/sidecar scans pass. From a fresh detached clone of `460af4c...`, `scripts/check-stage4.py`, `scripts/check-scholar-fallback.js`, and `scripts/check-stage5-site.py` all pass without an external helper or developer path. |

No Stage 4 repair remains open.

## 4. Stage 5 formal-specification audit

### Ladd-Franklin specification

The formal object is correctly bounded to signed exclusion/overlap relations on three base terms and the inconsistent-triad rule. It is not represented as a complete class algebra, System D, a general theorem prover, or a reconstruction of inaccessible Shen/Ladd-Franklin text.

Primary-source checks support the implemented fragment:

| Specification item | Primary evidence checked | Audit result |
|---|---|---|
| Overlined wedge as exclusion; plain wedge as incomplete exclusion/affirmative relation | Christine Ladd, “On the Algebra of Logic” (1883), pp. 25–26, in the [public scan](https://archive.org/details/studiesinlogic00gilmgoog) | Supported |
| Eight categorical forms and complement placement | Ladd 1883, pp. 25–26 | All eight mappings correct; universal forms do not add existential import |
| Theorem-II inconsistent triad and polarity pattern | Ladd 1883, pp. 37–41 | Supported; the six mechanical conditions are an exact normalization of the bounded pattern |
| Rule converting an argument to premises plus contradictory conclusion | Ladd 1883, pp. 40–41 | Supported |
| Any two inconsistent-triad members imply the contradictory of the third; order is immaterial | Ladd-Franklin, “Implication and Existence in Logic” (1912), pp. 647–649, [open copy](https://www.unav.es/gep/ImplicationExistenceLogic1912.pdf) | Supported |
| Set semantics and 255-model enumeration | Explicitly labeled modern reconstruction | Formally complete for emptiness/nonemptiness statements over three terms |

`LF-R1`–`LF-R10` each has either direct source support or an explicit modern formal justification. No unsupported cancellation, middle-term elimination, complement flip, distribution, inclusion inference, or inaccessible-source transformation is licensed.

### Topology specification

The specification correctly defines a finite topological model as

`M = (X, τ, V)`

with nonempty finite `X`, `τ ⊆ P(X)` containing `∅` and `X` and closed under arbitrary unions and finite intersections, and `V` mapping atoms to subsets of `X`. Its equations are correct:

- `Int(A) = ⋃{U ∈ τ | U ⊆ A}`;
- `Cl(A) = X \ Int(X \ A)`;
- negation is complement in `X`;
- conjunction/disjunction are intersection/union;
- implication is `(X \ [[φ]]) ∪ [[ψ]]`;
- `[[□φ]] = Int([[φ]])` and `[[◇φ]] = Cl([[φ]])`;
- truth at a point is membership in the complete truth set.

For a finite `τ`, the implementation's pairwise union/intersection tests plus `∅,X` are sufficient, while the visible explanation retains the ordinary topology axioms.

Every one of the 18 `LF-*` and 25 `TS-*` expected vectors was derived before comparison. Their expected normal forms, witnesses, countermodels/countervaluations, truth sets, selected-point statuses, and fixed-topology quantifiers are mathematically correct. No formal-specification repair is required.

## 5. Ladd-Franklin mathematical audit

### Exact computed relation

For a nonempty universe, the modern audit represents a model by the nonempty set of realized membership types from `{0,1}³`. For signed literals `L1,L2`:

- `EXCL(L1,L2)` is true iff no realized type satisfies both literals;
- `OVERLAP(L1,L2)` is true iff at least one realized type satisfies both literals.

All `2^8−1 = 255` possible nonempty realized-type sets are enumerated. Multiplicity cannot affect these existential/empty-intersection formulas, so this is complete for the implemented fragment.

| Operation | Input domain | Independently expected behavior | Candidate result |
|---|---|---|---|
| Categorical generator | One of eight source forms; two terms in `S,P,M` | Exact relation/polarity table from the specification | 8/8 correct |
| Contradict | One valid signed statement | Toggle only `EXCL ↔ OVERLAP`; preserve literals/order; involutive | Correct for every audited oriented statement |
| Relation symmetry | One valid statement | Swap literals; truth unchanged | Correct across all 255 models |
| Argument-to-triad | Exactly two premises and a conclusion | Preserve premises; contradict only the conclusion | Correct |
| Triad reorder | A valid three-statement list and permutation | Permute without changing statement data | Correct |
| Antilogism match | Three signed statements | Apply all six relation/incidence/polarity conditions | Exact agreement on all 17,296 oriented triples |
| Target derivation | Confirmed template plus target index | Retain two members and return the contradictory of the target | Correct for all three target roles; refuses unconfirmed input |
| Modern audit | Valid argument/triad | Find first canonical countermodel or joint model, or establish none in 255 cases | Exact independent agreement |

The independent exhaustive run covered 48 oriented signed statements, 12,240 statement/model truth values, 17,296 triples, 192 orientation-sensitive presentations of the template, 2,352 inconsistent but non-template triples, and 600 sampled arguments. Every candidate countermodel was re-evaluated independently.

### Adversarial cases

| Case | Expected | Candidate behavior |
|---|---|---|
| Exclusion/overlap versus ordinary OR | In model `100`, `S` is inhabited while `P` is not: propositional `S or P` would be true, but `O(S,P)` is false and `E(S,P)` true | Correct; the plain wedge is never parsed or voiced as OR |
| Reversed term order | Truth and template membership must be unchanged by swapping relation sides | Correct across the exhaustive oriented corpus |
| Malformed categorical form/unknown relation or term | `INPUT_ERROR`; no derivation | Correct |
| Invalid middle-term move | Countermodel, not forced derivation | `COUNTERMODEL_FOUND` with a correctly re-evaluating model |
| Universal-premise existential trap | A nonempty universe need not inhabit any named term | Correct canonical `000` countermodel |
| Inconsistent but non-template triple | `[E(S,P), O(S,P), E(S,M)]` has no joint model but is not the historical triangle template | `NOT_LF_ANTILOGISM`; modern audit reports no joint model; target derivation refused |
| Merely distinct/false triad | Superficial two-exclusion/one-overlap count with wrong polarity has a joint model | Correctly rejected with a joint model |
| Unsupported transformation | Must not guess or derive | `UNAVAILABLE` |

All supplied positive vectors pass. No mathematical P1 exists in this engine.

## 6. Ladd-Franklin historical-notation audit

The Chinese and English interfaces keep four layers separate:

1. source-supported categorical reading;
2. declared historical transcription using the wedge and term-complement marks;
3. modern signed/set normalization; and
4. modern 255-model semantic audit.

The visible and accessible names distinguish “overlined wedge, exclusion” from “plain wedge, incomplete exclusion/overlap”; neither language calls the latter ordinary “or.” Term complements are separate from the copula overline. Normalized `E/O` or set formulas are never styled as quotations or original glyphs.

The canonical displayed triad, the eight generated forms, and the rule that any two members yield the contradictory of the third agree with the inspected 1883 and 1912 primary texts. “Antilogism” is used as later terminology, while the 1883 object is also described as an inconsistent triad. The UI expressly calls its glyphs a web transcription rather than a facsimile. No program-generated expression is falsely presented as an original historical formula.

## 7. Topology-engine audit

The independent oracle did not import, execute, translate, or share evaluator code with `js/topology-explorer.js`. It read candidate requests/results only through a thin process boundary and separately implemented sets, topology validation, interior, closure, a parser, semantics, and valuation enumeration.

| Preset | Independent topology result | Required set results | Candidate comparison |
|---|---|---|---|
| `DISCRETE-2` | Valid powerset topology on `{a,b}` | `Int({a})=Cl({a})={a}` | Exact |
| `INDISCRETE-2` | Valid `{∅,X}` topology | `Int({a})=∅`; `Cl({a})=X` | Exact |
| `SIERPINSKI-2` | Valid `∅,{b},X` topology | `Int({b})={b}`; `Cl({b})=X`; `Int({a})=∅`; `Cl({a})={a}` | Exact |
| `NONTRIVIAL-3` | Valid `∅,{a},{b},{a,b},X` topology | `Int({a,c})={a}`; `Cl({a,c})={a,c}` | Exact |

For every one of the 20 subsets across the four carriers, independent and candidate `Int`/`Cl` results agree. Across all 112 subset pairs the audit verified:

- `Int(A) ⊆ A ⊆ Cl(A)`;
- interior and closure idempotence;
- `Int(A∩B)=Int(A)∩Int(B)`;
- `Cl(A∪B)=Cl(A)∪Cl(B)`;
- complement duality; and
- agreement between complement/interior closure and the intersection of closed supersets.

Malformed models, missing point sets, invalid valuations, missing topology axioms, and exact union/intersection witnesses fail closed and produce no formula truth set. No model-engine defect was found.

## 8. Formula-parser and semantic audit

The parser implements prefix `¬,□,◇`, then `∧`, then `∨`, with right-associative `→`; parentheses override precedence. Exact ASCII aliases `!`, `&`, `|`, `->`, `[]`, and `<>` normalize to the same AST.

Independent cases covered atoms, every Boolean/modal connective, implication, nested modalities, parentheses, whitespace, aliases, repeated subformulas, and the unparenthesized precedence cases `p∨q∧r`, `p∧q∨r`, and `p→q→r`. A fixed-seed bounded generator added 500 formulas to 64 explicit preset/formula pairs, for 564 comparisons total.

For every valid case, the candidate matched the independent complete truth set, selected-world membership result, and equality-to-`X` whole-model result. Twenty-four independent all-valuation enumerations also matched the candidate's first countervaluation or all-assignment result while keeping `X` and `τ` fixed.

Seventeen malformed forms—including empty input, unknown atoms, adjacent formulas, empty/unmatched parentheses, missing operands, repeated binary operators, illegal tokens, and malformed nesting—were rejected without a truth set. Candidate limit tests additionally cover the 128-token and depth-32 bounds. No parser or semantic defect was found.

## 9. Validity-terminology audit

| Visible/code term | Actual quantifier | Audit result |
|---|---|---|
| `TRUE_AT_SELECTED_POINT` | One selected point, current `V`, current `(X,τ)` | Exact |
| `TRUE_THROUGHOUT_CURRENT_MODEL` | Every point of `X`, current `V`, current `(X,τ)` | Exact |
| `ALL_VALUATIONS_TRUE_IN_CURRENT_TOPOLOGY` | Every assignment to atoms occurring in the formula; fixed finite `X,τ` | Exact and visibly qualified |
| `TOPOLOGY_VALID` | `τ` satisfies the topology axioms on `X` | It is not formula validity |
| `LF_VALID_ARGUMENT` | The contradicted conclusion completes the bounded, source-supported LF template; the modern fragment audit has no countermodel | Visibly qualified as rule-licensed, not general modal validity |
| `complete` | Finished proof navigation or finished finite enumeration | Context and finite scope are explicit |
| `theorem`, `S2`, `S4` | Protected historical prose, theorem numbers, or explicit non-attribution/limitation text | Not emitted as a finite-model conclusion |
| `satisfiable` / `holds` equivalents | Joint model, current valuation/model, or fixed-topology enumeration as stated locally | No quantifier upgrade |

The all-valuations help text expressly disclaims other topologies and all topological spaces. Static Tang text expressly denies completeness. No model-local computation is mislabeled general validity, theoremhood, soundness, completeness, S2, or S4. This strict P1 boundary passes.

## 10. Tang historical-boundary audit

The Stage 5 historical card agrees with the already audited Tang dossier and the inspected primary paper, Tang 1938, pp. 737–744:

- Boolean-ring postulates A–E and unary `x∞` postulates F1/F2 are presented as Tang's construction;
- the principal realization is the Euclidean plane, with centered circles defining interior;
- exterior, frontier, closure, possibility, and strict implication are stated in the paper's bounded algebraic/geometric setting;
- theorem 36 remains restricted to strict implications in represented theory `T` and assertibility in the interpretation; and
- Baylis's 1939 missing-converse limitation remains visible.

The executable `M=(X,τ,V)` workbench is labeled `MODERN FINITE MODEL`. McKinsey, Tarski, and later topological modal semantics are labeled later context. The interface neither attributes arbitrary finite topologies, S4 terminology, modern completeness, McKinsey–Tarski results, nor an unprinted theorem to Tang. No Tang-boundary repair is required.

## 11. Shen-proof preservation

Mechanical extraction from `research-2.html` and `js/research-2.js` shows byte-for-byte equality with `791301e...` for the protected five-step proof block and proof-stepper functions.

The five stage conclusions remain:

1. C10 simplification: `◇◇p ≺ ◇p`;
2. converse: `◇p ≺ ◇◇p`;
3. strict equivalence: `◇◇p = ◇p`;
4. C12 application: `◇p ≺ □◇◇p`;
5. strict-equivalence replacement: `◇p ≺ □◇p` (C11).

The direction remains System B + C10 + C12 ⊢ C11; the page attributes that direction to Y. T. Shen while describing the displayed proof as a modern reconstruction, not a verbatim manuscript. The last step still invokes historical strict-equivalence replacement rather than textual simplification.

Previous, Next, Reset, and Show all pass the controller harness. Language switching preserves the current proof stage. Newly revealed steps are marked for first-reveal KaTeX rendering; unavailable/throwing KaTeX leaves raw TeX and the complete proof readable. KaTeX remains 0.16.8. The topology explorer is a separate section and does not reinterpret or replace the proof.

## 12. Bilingual parity

Chinese and English dictionaries have identical key sets for both tools. Source IDs, statement objects, targets, rule traces, current Franklin step, topology/model/valuation data, selected point, formula, AST, truth sets, and result codes are language-neutral.

Independent state snapshots and the candidate controller checks show:

- switching language during a Franklin derivation preserves input, target, current step, countermodel/joint model, and final diagnosis;
- switching during topology evaluation preserves the model, formula, evaluation rows, selected point, and all-valuation result; and
- point/current-model/fixed-topology qualifications have equivalent quantifiers in both languages.

No bilingual mathematical divergence was found.

## 13. Accessibility and failure modes

### Verified behavior

- Controls are native buttons, selects, checkboxes, and a labeled text input in calculation order.
- Both scoped stylesheets provide visible `:focus-visible` treatment.
- Selected membership is represented by native checked state and text/count, not color alone.
- Historical glyphs have explicit spoken descriptions.
- Franklin statement groups reference the error block; reachable repeated-term errors set `aria-invalid` on the affected controls.
- The topology formula input references grammar, parse preview, and error elements.
- Dynamic summaries use restrained `role="status"`/`aria-live="polite"`; errors use `role="alert"`.
- Scrollable result/notation tables are labeled local regions rather than forcing page-level width.

The source order and controller tests support keyboard operation, but exact real-browser Tab traversal remains part of `S5-AUD-05` below.

### Failure matrix

| Failure | Result |
|---|---|
| No JavaScript | Static scholarly prose, Franklin signs/triad/derivation, Tang boundary, finite-model definition, worked topology example, and complete Shen proof remain readable; enhancement controls remain hidden/disabled |
| Missing shared runtime | Same fail-safe static state; no inert language or tool control |
| Missing Stage 5 engine/page script | Enhancement root remains hidden; static material remains |
| Missing scholar data/renderer | Five-link scholar directory remains; scholar language control remains hidden/disabled |
| Malformed model/invalid topology | Exact error/witness; evaluation disabled; no partial truth result |
| Malformed formula | Parse code/offset; no truth set |
| Unavailable KaTeX | Raw TeX and explicit fallback remain readable; proof is not lost |
| Storage read/write throws | Shared language initialization and switching continue; storage exceptions are contained |

### Remaining accessibility defect

Topology model-validation errors are placed in a global alert and duplicated in output, but `pointsFieldset`, `opensFieldset`, `valuationFieldset`, and the selected-point control do not reference `#topology-error`; no responsible group receives `aria-invalid`. Formula errors are associated, but model errors are not. This is `S5-AUD-04`.

## 14. Responsive and print

### Responsive

Source inspection found no `100vw`, page-level fixed minimum, or unbounded fixed-width explorer. Both workbenches use `min-width:0`, wrapping controls, single-column breakpoints, `overflow-wrap:anywhere`, and local table scroll wrappers. Table minimum widths are removed for print. The exact-commit static shell rendered at 1363 CSS px with document width 1348 and client width 1348, so it had no desktop horizontal overflow.

The exact candidate's scripts would not execute through the available immutable commit preview, and the browser surface exposes no viewport-resize capability. Therefore 320/375/768/1024 interactive measurements, long-state overflow checks, and actual keyboard traversal were not independently completed. Source contracts pass, but the formal acceptance evidence remains incomplete (`S5-AUD-05`).

### Print

Topology print rules retain the model/status/output blocks, force a closed trace open, and hide only the editor/live alert; invalid-model detail is also present in the printable output block. No topology print-state contradiction was found in source.

Franklin is different. `renderSteps()` creates only `steps.slice(0,currentStep+1)`, while `renderResult()` emits “Advance to the final step…” until the last step. Print CSS hides controls and step navigation but cannot reveal DOM nodes that were never created. Printing at the initial or an intermediate step therefore yields an incomplete step list and a stranded pending prompt rather than the current final diagnosis claimed by the log. This is `S5-AUD-03`.

## 15. Protected-content regression audit

| Protected area | Baseline comparison |
|---|---|
| Homepage scholarship/navigation | Unchanged |
| Tang/Jin dossiers | Unchanged |
| Tang/Jin public visible text and TeX | Unchanged; claim attributes only |
| Theme I protected historical paragraphs | Unchanged; the authorized four-button widget surface is replaced by the Franklin workbench/static explanation |
| Theme II protected historical prose | Unchanged; authorized mnemonic controls are removed and modern/Tang comparison cards plus the topology workbench are added |
| Shen proof HTML/formulas/stepper | Byte-for-byte protected-range match |
| `CLF.html` and its behavior | Unchanged |
| Scholar records and publication data | Unchanged |
| Publication status and team text | Unchanged |
| Portrait paths/binaries | 10/10 unchanged |
| Routes | No page route added, removed, or renamed |
| KaTeX | 0.16.8 unchanged |

Every substantive change is accounted for by Stage 4 closure, the Stage 5 formal specification, one of the two authorized explorer replacements, its tests/oracles, or the supplied logs/audit. No unintended scholarship regression was found.

## 16. Stage 5 log reliability

| Major log claim | Classification | Audit basis |
|---|---|---|
| Objective and no new public route/framework/backend/portrait | Verified | Exact changed-path and dependency inventory |
| “Starting and current HEAD” is `791301e...`; work remains in working tree | Incorrect | Current candidate is committed `460af4c...`, directly parented by `791301e...` |
| Stage 4 closure | Verified | All six findings independently closed |
| Exact created/modified file categories | Partially verified | The listed 29 paths are complete by category, but the log has no post-commit candidate/status reconciliation |
| Formal spec status and 43-vector count | Verified | One spec; 18 LF + 25 TS vectors |
| Source register/research | Partially verified | Register counts and accessible primary claims were checked; a log cannot independently prove its past browsing process, and A-P3/A-P4 are correctly described as limited-access context only |
| Franklin vectors, negatives, 255 models, 24 canonical templates | Verified | Candidate suites pass; separate exhaustive audit agrees on the larger oriented domain |
| Topology vectors and 112 invariant cases | Verified | Candidate suites and separate audit agree |
| Oracle independence | Verified structurally and by result | Repository Python oracles import no browser engine; the audit's separate oracle also agrees |
| Parser/model-error claims | Verified | Candidate tests plus independent valid/malformed corpus |
| Route and asset delivery | Verified | Static checks pass; an independent loopback run returned 200 for all 15 logged route/state URLs and all 27 local CSS/JS/portrait assets, and 404 for a deliberately missing path |
| Bilingual/failure/Shen preservation | Verified, with browser limitation | State/harness/mechanical checks pass; graphical keyboard evidence remains unavailable |
| Accessibility/responsive/print | Partially verified | Source/fake-DOM claims mostly pass; model-error association and Franklin intermediate-state print fail; actual viewport/print evidence is absent |
| Browser evidence unavailable; no screenshot/visual/print artifact claimed | Verified | The log is candid about this limitation |
| Mathematical and historical limitations | Verified | Wording matches engine quantifiers and source boundaries |
| `git diff --check -- .` / repository hygiene conclusion | Partially verified at implementation time, not reproducible for the candidate range | `git diff --check 791301e... 460af4c...` reports trailing whitespace in the supplied audit at lines 3–6 |
| “No known ... defect remains” and final readiness | Incorrect for current candidate | Contradicted by the five P2 items in this audit |

The log is strong on mathematical scope and unusually candid about unavailable graphical evidence. Its central reliability failure is temporal: it never reconciles implementation-time working-tree evidence to the committed candidate now under audit.

## 17. Remaining repair register

### `S5-AUD-01`

| Field | Required entry |
|---|---|
| Severity | P2 |
| Category | Candidate history / implementation-log reliability |
| File/location | `revision/05_stage5_interactive_logic_tools_implementation_log.md:12–18, 233–285, 476–484` |
| Observed behavior | The log calls `791301e...` both starting and current HEAD and says all work is uncommitted, while the audited implementation is committed as direct child `460af4c...`. It has categorical path lists but no exact post-commit status inventory. |
| Mathematical/historical evidence | Git object identity, parent, merge base, and the exact 29-path range; no scholarly dispute is involved. |
| Exact repair | Append a post-commit reconciliation naming baseline `791301e...`, candidate `460af4c...`, the exact 29 status/path entries, and the category split used in §2 of this audit. Preserve the implementation-time account as historical evidence; do not rewrite it as if the later commit was known. |
| Acceptance test | A parser compares the documented status/path table to `git diff --name-status 791301e... 460af4c...`; documented HEAD/parent equal Git; no sentence calls committed work an uncommitted working tree. |
| Blocks Stage 5 closure | Yes |

### `S5-AUD-02`

| Field | Required entry |
|---|---|
| Severity | P2 |
| Category | Repository hygiene / log reliability |
| File/location | `revision/05_stage3_closure_and_stage4_work_audit.md:3–6`; Stage 5 log §35 |
| Observed behavior | The four metadata lines contain trailing spaces. The current baseline-to-candidate `git diff --check` fails, while the unreconciled log concludes that the full diff and repository hygiene pass. |
| Mathematical/historical evidence | Direct Git whitespace diagnostic; content is unaffected. |
| Exact repair | Remove only the four trailing-space characters. Update the post-commit log reconciliation to record the range form of `git diff --check`, distinct from the implementation-time unstaged-diff command. |
| Acceptance test | `git diff --check 791301e... <repaired-HEAD>` exits 0; the file's visible text is unchanged. |
| Blocks Stage 5 closure | Yes |

### `S5-AUD-03`

| Field | Required entry |
|---|---|
| Severity | P2 |
| Category | Print / state representation |
| File/location | `js/franklin-explorer.js:1444–1450, 1528–1536`; `css/franklin-explorer.css:425–459`; formal spec C5.9; Stage 5 log §29 |
| Observed behavior | At initial/intermediate step, only already reached steps exist in the DOM and the result is a pending prompt. Print hides the navigation, leaving incomplete evidence and no usable way to reach the claimed diagnosis on paper. |
| Mathematical/historical evidence | The analysis already contains the complete licensed steps and diagnosis; the defect is solely which state is rendered for print. |
| Exact repair | Render all analysis steps in the DOM with screen-only progression visibility and reveal all for print, or use `beforeprint`/`afterprint` to print a complete result while restoring screen state. Print the actual final status and scope, not the pending interaction prompt. |
| Acceptance test | For every preset and custom error, print at step 1, a middle step, and the final step. Output contains current input/normalization, every licensed step/source, and correct final diagnosis; it contains no “advance” prompt; screen step state is unchanged after print. |
| Blocks Stage 5 closure | Yes |

### `S5-AUD-04`

| Field | Required entry |
|---|---|
| Severity | P2 |
| Category | Accessibility / error association |
| File/location | `js/topology-explorer.js:1326–1362, 1381, 1430–1437, 1781–1789` |
| Observed behavior | Formula errors are described by the formula input, but invalid carrier/open-set/valuation/selected-point errors are only a global alert/output. The responsible model group has no `aria-describedby` reference and no active invalid state. |
| Mathematical/historical evidence | Error codes and witnesses are correct; only the programmatic relationship to the relevant control group is missing. |
| Exact repair | Associate model fieldsets/selected-point control with a stable model-error element and set/remove `aria-invalid` on the responsible group/control based on the structured error field/code. Retain the alert and exact witness. |
| Acceptance test | In a real accessibility tree, trigger empty/oversized `X`, missing `∅/X`, union/intersection witness, invalid valuation, and missing point. The related group/control exposes the error description and invalid state; correction removes it; formula behavior is unchanged. |
| Blocks Stage 5 closure | Yes |

### `S5-AUD-05`

| Field | Required entry |
|---|---|
| Severity | P2 |
| Category | Closure evidence / responsive, keyboard, and rendered print verification |
| File/location | `revision/05a_stage5_interactive_tools_formal_spec.md:694–709`; Stage 5 log §§30, 36–37 |
| Observed behavior | Source/fake-DOM tests exist, but the exact interactive candidate has no recorded real-browser 320/375/768/1024/desktop run, Tab traversal, or rendered print artifact. The available immutable commit preview served candidate scripts inert, so this audit could verify only the rendered static shell at desktop width. |
| Mathematical/historical evidence | This is an explicit acceptance requirement, not a mathematical disagreement. The log itself records the unavailable evidence. |
| Exact repair | After `S5-AUD-03/04`, serve the exact repaired commit in a real browser and record viewport/keyboard/print results. Exercise longest formulas, maximum open-set lists, both languages, all error states, expanded explanations, and intermediate/final Franklin states. |
| Acceptance test | At 320, 375, 768, 1024, and desktop CSS px, `document.documentElement.scrollWidth <= clientWidth`; only intended local table scrollers overflow. Every control is reachable/operable in DOM order with visible focus. Language switches preserve state. Rendered print contains accurate current model/input, scopes, complete steps/traces, and no live-only artifacts. |
| Blocks Stage 5 closure | Yes |

## 18. Readiness for publication

Stage 4 is closed and publication-ready on the six audited issues. Stage 5's mathematical and historical implementation is credible and has no P1 blocker, but Stage 5 should not yet be declared closed. Publication should wait for the five bounded P2 repairs/evidence items in §17, followed by one exact-commit rerun of all repository suites and the independent oracle.

The auditor made no repository change, patch, commit, branch, pull request, route, public page, or scholarly-content revision.

## 19. Suggested next task

Run one controlled Stage 5 closure-repair pass limited to: post-commit log reconciliation and whitespace cleanup; Franklin complete-state print rendering; topology model-error association; and an exact-commit real-browser viewport/keyboard/print matrix. Then request a short read-only closure re-audit against the repaired commit.
