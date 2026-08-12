# Stage 5 Interactive Logic Tools — Unified Implementation Log

## 1. Stage objective

Stage 5 replaced two weak pedagogical widgets with bounded, mathematically executable research tools while retaining the repository as a static HTML/CSS/vanilla-JavaScript site:

- Theme I now contains a Ladd-Franklin technique explorer for the source-supported signed-relation and antilogism fragment.
- Theme II now contains a finite topological semantics explorer that validates and evaluates `M = (X, τ, V)`.

This was not a new public-content-page stage. No route, framework, backend, build system, portrait, generic proof assistant, or client-side router was added.

## 2. Starting branch and commit — implementation-time evidence

- Starting branch: `controlled-modernization`
- Implementation-time starting `HEAD`: `791301e5737b707893fc0f0356ee6ab7853febfe`
- Stage 4 candidate's direct preservation baseline: `bef939af10582d17dff5de234b1624d5aec08793`

At the time this implementation account was written, all Stage 4 closure and Stage 5 work remained in the working tree. No Git write operation was performed by Codex. This paragraph is implementation-time evidence; the later committed candidate is reconciled in §43.

## 3. Stage 4 closure repairs

The bounded Stage 4 closure pass was present before Stage 5 implementation and was re-audited at Stage 5 closure:

- `S4-AUD-01`: the obsolete approval status is now a truthful supersession status. The historical hold rows are reconciled to dossier claim IDs where later research resolved them, otherwise marked omitted/not implemented or retained as unresolved without fabricated approval.
- `S4-AUD-02`: the Stage 4 log retains its implementation-time evidence and adds a post-commit reconciliation for direct baseline `bef939af10582d17dff5de234b1624d5aec08793`, audited candidate `791301e5737b707893fc0f0356ee6ab7853febfe`, and the exact 24-path committed inventory.
- `S4-AUD-03`: every designated substantive Tang and Jin block has one or more existing dossier claim IDs. No new claim ID or public claim was created.
- `S4-AUD-04`: the scholar language toggle is statically hidden/disabled and becomes usable only after the shared runtime and scholar renderer succeed. Dependency failures retain the five-link bilingual directory without an inert toggle.
- `S4-AUD-05`: the undefined `--color-text-muted` use was replaced by the existing `--color-muted` token.
- `S4-AUD-06`: developer-specific paths were replaced by repository-relative commands or neutral placeholders, and the reusable Stage 4 checks were retained under `scripts/`.

`scripts/check-stage4.py` and `scripts/check-scholar-fallback.js` pass in the final Stage 5 working tree.

## 4. Stage 5A formal specification

`revision/05a_stage5_interactive_tools_formal_spec.md` begins with:

`STATUS: IMPLEMENTABLE WITH DECLARED LIMITATIONS`

It defines 43 normative formal vectors: 18 Franklin vectors (`LF-01`–`LF-18`) and 25 topology vectors (`TS-01`–`TS-25`). It also fixes each tool's language, mathematical invariants, error states, source boundary, accessibility behavior, bilingual behavior, no-JavaScript fallback, print requirements, and independent-oracle strategy.

## 5. Historical-source boundary

The Stage 5A bounded research register records:

- Franklin: 4 primary and 4 secondary sources inspected.
- Topology/Tang comparison: 3 primary or historical and 3 secondary sources inspected.

Historical transcription, later exposition, modern normalization, and site-authored reconstruction are labeled separately. No implementation rule depends on the inaccessible text of Shen 1927 or the inaccessible portion of Ladd-Franklin 1928. The executable finite topology is identified as a modern teaching model, not a construction used by Tang.

## 6. Franklin formal model

The Franklin engine uses language-neutral data structures for:

- base terms `S`, `P`, and `M` and their complements;
- exclusion `E(A,B)`, normalized as `A ∩ B = ∅`;
- incomplete exclusion/overlap `O(A,B)`, normalized as `A ∩ B ≠ ∅`;
- a three-statement inconsistent-triad candidate;
- a two-premise argument plus the contradictory of its conclusion;
- rule trace, current step, final diagnosis, and bounded semantic audit.

The plain wedge is not parsed or displayed as Boolean disjunction.

## 7. Franklin implementation

The Theme I implementation is bounded to:

- `research-1.html` for the static source explanation and enhancement root;
- `js/franklin-explorer.js` for language-neutral formal state, transformations, diagnostics, and rendering;
- `js/research-1.js` for shared runtime, language, accordion, and successful-initialization gating;
- `css/franklin-explorer.css` for the scoped workbench, responsive, focus, and print presentation.

The explorer supports presets, structured relation editing, historical and normalized views, licensed step progression, triad or argument diagnostics, reset, and error handling. It does not scrape mathematical state from rendered strings.

## 8. Franklin transformations

Only the ten rules specified as `LF-R1` through `LF-R10` are executable. Each emitted step carries its source/license and whether it is historical or a declared modern reconstruction. The engine performs normalization, contradiction, permitted reordering, the six-condition antilogism test, and the bounded set-semantic audit exactly as Stage 5A specifies.

Unsupported general elimination, System D reasoning, arbitrary theorem proving, and unverified Shen/Ladd-Franklin transformations remain unavailable.

## 9. Franklin historical/modern notation boundary

The static and interactive surfaces distinguish:

- original-source readings of the overlined wedge and plain wedge;
- declared web transcription of those historical glyphs;
- signed `E/O` normalization;
- modern set normalization;
- site-authored guided reconstruction and independent finite audit.

The implementation does not present a normalized set formula as a historical quotation.

## 10. Franklin test vectors

All 18 Stage 5A Franklin vectors pass in the browser engine. The independent Python oracle agrees with all 18 structured results. The vectors cover the four categorical generators, contradiction involution, canonical antilogism, each conclusion-target derivation, invalid arguments with countermodels, unknown terms, OR/exclusion confusion, and an entailed argument outside the bounded Ladd-Franklin template.

## 11. Franklin negative tests

All 8 Franklin negative tests pass. They cover malformed or missing input, unsupported relation tokens, invalid term order or term use, unsupported transformations, false antilogism identification, and false-positive validity. The exhaustive engine audit also checks all 255 nonempty membership-type models and certifies 24 canonical template forms.

## 12. Topological model definition

The executable model is exactly:

`M = (X, τ, V)`

- `X` is a nonempty ordered carrier of one to five unique safe identifiers from `a`–`e`.
- `τ` is a duplicate-free family of subsets of `X`.
- `V` is total on `p`, `q`, and `r` and maps each atom to a subset of `X`.
- point evaluation additionally requires a selected member of `X`.

Set output is canonical in the declared point order. Mathematical state is independent of DOM text and language labels.

## 13. Topology validation algorithm

`js/topology-explorer.js` validates in deterministic order:

1. nonempty, bounded, unique, safe `X`;
2. subset and valuation hygiene;
3. duplicate serialized open sets;
4. `∅ ∈ τ`;
5. `X ∈ τ`;
6. every pairwise union in canonical mask order;
7. every pairwise intersection in canonical mask order.

For a finite family, the binary tests plus `∅` and `X` mechanically establish the ordinary arbitrary-union and finite-intersection topology conditions. The first missing union or intersection is retained as an exact set witness. Formula evaluation is gated off for an invalid topology.

## 14. Interior algorithm

For `A ⊆ X`, the browser engine computes:

`Int(A) = ⋃ { U ∈ τ | U ⊆ A }`.

Open sets are converted to canonical bit masks, every open subset of `A` contributes to the union, and the result is converted back to the declared point order. The displayed `Int(A)` table and every `□` result come from this operation.

## 15. Closure algorithm

The normative browser calculation is:

`Cl(A) = X \ Int(X \ A)`.

The browser invariant audit and independent Python oracle separately compute the intersection of all closed supersets and require agreement with the complement/interior definition. The displayed `Cl(A)` table and every `◇` result come from this operation.

## 16. Formula grammar

The recursive-descent parser accepts only:

```text
formula      ::= implication
implication  ::= disjunction [ "→" implication ]
disjunction  ::= conjunction { "∨" conjunction }
conjunction  ::= prefix { "∧" prefix }
prefix       ::= p | q | r | "¬" prefix | "□" prefix | "◇" prefix | "(" formula ")"
```

It normalizes the exact ASCII aliases `!`, `&`, `|`, `->`, `[]`, and `<>`; implements prefix, conjunction, disjunction, and right-associative implication precedence; caps input at 128 tokens and AST depth 32; reports a source offset for parse errors; and never uses JavaScript `eval`.

## 17. Formula evaluation semantics

The evaluator computes a postorder truth-set row for every AST occurrence:

- atom: its valuation set;
- negation: set complement in `X`;
- conjunction/disjunction: set intersection/union;
- implication: complement of the left truth set union the right truth set;
- box: interior of the operand truth set;
- diamond: closure of the operand truth set.

It exposes the normalized formula, AST text, intermediate sets, final truth set, membership truth at the selected point, and whether the final truth set equals `X`. Invalid models and formulas produce no partial truth result.

## 18. Model presets

The four stable modern presets are implemented exactly as specified:

| Preset | Carrier/open-set summary | Normative checked result |
|---|---|---|
| `DISCRETE-2` | `X={a,b}`, full powerset | `Int({a})=Cl({a})={a}` |
| `INDISCRETE-2` | `τ={∅,X}` | `Int({a})=∅`, `Cl({a})=X` |
| `SIERPINSKI-2` | `τ={∅,{b},X}` | `Int({b})={b}`, `Cl({b})=X`, `Int({a})=∅`, `Cl({a})={a}` |
| `NONTRIVIAL-3` | `τ={∅,{a},{b},{a,b},X}` | `Int({a,c})={a}`, `Cl({a,c})={a,c}` |

All four are invariant-audited before the UI can initialize. Reset restores the last selected preset. Editing `X` projects sets to the new carrier, clears a removed selected point without choosing a replacement, and requires revalidation.

## 19. Tang historical versus modern finite-topology boundary

Theme II now contains four explicit labels:

- `TANG 1938` for Tang's Boolean-ring postulates, unary operation, Euclidean-circle/interior construction, possibility/strict-implication reading, restricted theorem direction, and Baylis limitation;
- `MODERN FINITE MODEL` for the executable `M = (X, τ, V)` workbench;
- `MODERN NOTATION` for `□ = Int` and `◇ = Cl` and the fully worked Sierpiński-type example;
- `LATER THEOREM/CONTEXT` for McKinsey, Tarski, and later semantic context.

The finite presets are never described as Tang's models or as evidence that Tang proved completeness.

## 20. Validity terminology policy

Machine output uses only the qualified Stage 5A statuses, including:

- `TRUE_AT_SELECTED_POINT` / `FALSE_AT_SELECTED_POINT`;
- `TRUE_THROUGHOUT_CURRENT_MODEL` / `NOT_TRUE_THROUGHOUT_CURRENT_MODEL`;
- `ALL_VALUATIONS_TRUE_IN_CURRENT_TOPOLOGY` / `COUNTERVALUATION_IN_CURRENT_TOPOLOGY`;
- topology, formula, input, and internal-invariant statuses.

The separate all-valuations action enumerates only assignments to atoms occurring in the formula while `X` and `τ` remain fixed. Its visible explanation says that it does not quantify over other topologies or all topological spaces. One-model truth is never labeled theoremhood or modal validity.

## 21. Independent topology oracle

`scripts/topology_oracle.py` is a Python-standard-library implementation independent of the browser code. It separately:

- validates finite topologies and deterministic witnesses;
- computes interior and closure;
- cross-checks closure by closed supersets;
- tokenizes/parses the approved grammar;
- evaluates formula truth sets and postorder traces;
- enumerates fixed-topology valuations;
- owns an independent transcription of `TS-01`–`TS-25`;
- accepts a JSON `request` mode and returns exit 2 for malformed JSON.

The browser and oracle agree on all 25 topology vectors, including statuses, errors/offsets, topology witnesses, preset set calculations, normalization, AST text, truth sets, modal traces, and the first countervaluation. Combined with `scripts/check-franklin-oracle.py`, independent-oracle agreement is 43/43 formal vectors.

## 22. Exhaustive semantic invariants

For every subset `A` and pair `A,B` of every preset carrier, both the browser checker and Python oracle verify:

- `Int(A) ⊆ A ⊆ Cl(A)`;
- interior and closure idempotence;
- `Int(A∩B)=Int(A)∩Int(B)`;
- `Cl(A∪B)=Cl(A)∪Cl(B)`;
- complement duality;
- agreement with the closed-superset closure definition.

There are 112 exhaustive preset subset-pair cases in each implementation: 16 for each two-point preset and 64 for the three-point preset. Formula tests additionally verify truth-set containment, selected-point membership, and whole-model equality.

## 23. Files created

Stage 4 closure support:

- `scripts/check-stage4.py`
- `scripts/check-scholar-fallback.js`

Stage 5A:

- `revision/05a_stage5_interactive_tools_formal_spec.md`

Stage 5B:

- `css/franklin-explorer.css`
- `js/franklin-explorer.js`
- `scripts/check-franklin-explorer.js`
- `scripts/check-franklin-oracle.py`

Stage 5C and closure:

- `css/topology-explorer.css`
- `js/topology-explorer.js`
- `scripts/topology_oracle.py`
- `scripts/check-topology-explorer.js`
- `scripts/check-theme2-integration.js`
- `scripts/check-stage5-site.py`
- `revision/05_stage5_interactive_logic_tools_implementation_log.md`

`revision/05_stage3_closure_and_stage4_work_audit.md` is a supplied Work audit present in the working tree; it was not authored as a Stage 5 implementation file.

## 24. Files modified

Stage 4 closure repairs modified:

- `css/research.css`
- `js/scholar-page.js`
- `research-3.html`
- `research-4.html`
- `revision/01_stage1_p1_repairs_implementation_log.md`
- `revision/02_stage2_shared_architecture_implementation_log.md`
- `revision/03_stage3_visual_accessibility_implementation_log.md`
- `revision/04_stage4_tang_jin_research_pages_implementation_log.md`
- `revision/04_stage4_tang_jin_source_claim_spec.md`
- `scholar.html`

Stage 5 modified:

- `research-1.html`
- `js/research-1.js`
- `research-2.html`
- `js/research-2.js`

No other tracked source was modified by Stage 5.

## 25. Files deleted

No tracked or task source file was deleted. Generated Python bytecode was removed after syntax checking and is not part of the repository inventory.

## 26. Bilingual behavior

Both tools keep mathematical state language-neutral. Chinese/English switching changes labels and explanations only; it does not change structured input, term order, topology, valuation, selected point, formula, parse, transformation/evaluation step, countermodel/countervaluation, or result.

The Franklin checker and topology controller tests serialize state before and after Chinese → English → Chinese round trips and require equality. Theme II dictionary parity and every static `data-i18n` key pass. `html.lang`, persisted language choice, and the language control remain governed by the shared runtime.

## 27. Accessibility

The two explorers use native labels, inputs, checkboxes, selects, details, and buttons. They provide visible focus, keyboard-order controls, non-color selected states, textual set/status output, restrained polite live summaries, associated formula errors, local table scrolling, and no enhancement-only inert controls.

The topology set editors state selected counts, formula operator buttons have accessible names, modal results show operand and result sets, and errors retain machine codes and witnesses. Fake-DOM/controller tests exercise native-button event paths, reset, example, validation, evaluation, all-valuations, language, and failure gating.

## 28. No-JavaScript behavior

Theme I retains the two copulas, the non-disjunction warning, canonical inconsistent triad, one licensed derivation, scope limitation, and an explicit JavaScript requirement. Theme II retains Tang's construction/limitation, the exact modern model and operations, a fully worked Sierpiński-type calculation, and an explicit JavaScript requirement.

Both enhancement roots are empty or hidden in static HTML. Missing shared runtime, page engine, page controller, translation initialization, required math utility, accordion initialization, or reveal step leaves readable static prose and no fake interactive controls in the tab order.

## 29. Print behavior

Scoped print rules hide editing controls and live-only notices while retaining:

- each tool's explanatory and source-boundary material;
- the current Franklin notation, transformation, and diagnosis;
- the current finite model, topology verdict, atom interiors/closures, formula result, and intermediate-set trace where present;
- qualified historical and validity terminology.

Tables lose their screen minimum width for print, backgrounds become white, links retain the existing print policy, and the topology trace is forced visible even if its screen details element was closed.

## 30. Responsive behavior

Both workbenches use `min-width: 0`, wrapping controls, one-column narrow layouts, and only local horizontal table scrolling. The topology workspace collapses below 52rem; at 30rem its definition lists become one column and primary actions take the available width. The source scan finds no `100vw` or page-level fixed minimum in either scoped stylesheet.

The 320-CSS-pixel and print contracts were checked statically. Actual graphical viewport measurement was unavailable as recorded in §37.

## 31. Existing Shen proof preservation

The five proof-step sections and their formulas match the audited Stage 4 candidate byte-for-byte within the protected proof range. The proof-stepper implementation functions also match that candidate.

The integration test exercises:

- all five stages;
- Previous and Next;
- Reset and Show all;
- bilingual state preservation;
- pending-math marking before the initial content render;
- first-reveal rendering of the newly shown step;
- complete-proof fallback on initialization failure.

The proof stepper remains separate from the topology explorer.

## 32. Existing scholarly-content preservation

- The Tang and Jin dossiers were not rewritten.
- Stage 4 public Tang/Jin visible text and TeX continue to match the audited candidate under `scripts/check-stage4.py`; Stage 4 changes add claim attributes only where required.
- Existing Theme I and Theme II historical paragraphs were not rewritten; only the authorized tool surfaces and the Stage 5A-approved Tang/modern comparison cards were added.
- Theme II proof formulas and KaTeX 0.16.8 references remain unchanged.
- `CLF.html`, homepage prose, scholar records/data, routes, README, publication status, team material, and all ten portrait binaries remain outside Stage 5 changes.
- All ten portrait SHA-256 values match `791301e5737b707893fc0f0356ee6ab7853febfe`.

## 33. Route and interaction matrix

| Route/state | Delivery | Closure evidence |
|---|---:|---|
| `/`, `index.html` | HTTP 200 | homepage metadata/navigation/local targets pass |
| `research-1.html` | HTTP 200 | 18 vectors, 8 negatives, accordion/language/no-JS/print source contracts pass |
| `research-2.html` | HTTP 200 | 25 vectors, topology UI, seven failure paths, five-step proof, no-JS/print contracts pass |
| `research-3.html`, `research-4.html` | HTTP 200 | Stage 4 claim maps, dictionaries, visible text, and TeX pass |
| `CLF.html` | HTTP 200 | route and protected-content boundary pass |
| `scholar.html` | HTTP 200 | readable five-link directory and gated language control pass |
| five supported scholar IDs | HTTP 200 | route delivery and existing scholar renderer matrix pass |
| missing, unknown, encoded-unknown scholar IDs | HTTP 200 | directory/not-found behavior, no wrong profile, and safe fallback pass |

All 15 route/state requests and all 27 local CSS, JavaScript, and portrait asset requests returned HTTP 200 from a loopback static server.

## 34. Commands actually run during implementation

The following reproducible command forms were run from the repository root during implementation. `<TEMP_DIR>` denotes the transient system temporary directory used only for the loopback server log. Closure-repair commands and results are recorded separately in §43.

```sh
for file in script.js js/*.js scripts/*.js; do node --check "$file"; done
python3 -m py_compile scripts/check-franklin-oracle.py scripts/check-stage4.py scripts/check-stage5-site.py scripts/topology_oracle.py
rm -rf scripts/__pycache__

python3 -B scripts/check-stage4.py
node scripts/check-scholar-fallback.js

franklin_oracle_json="$(python3 -B scripts/check-franklin-oracle.py --json)"
node scripts/check-franklin-explorer.js --oracle-stdin <<<"$franklin_oracle_json"

python3 -B scripts/topology_oracle.py all-vectors
topology_oracle_json="$(python3 -B scripts/topology_oracle.py all-vectors --json)"
node scripts/check-topology-explorer.js --oracle-json "$topology_oracle_json"
node scripts/check-theme2-integration.js
python3 -B scripts/check-stage5-site.py

printf '%s\n' '<VALID_REQUEST_JSON>' | python3 -B scripts/topology_oracle.py request
printf '%s\n' '{bad json' | python3 -B scripts/topology_oracle.py request

python3 -m http.server 8135 --bind 127.0.0.1 >"<TEMP_DIR>/cnlogic_stage5_http.log" 2>&1 &
server_pid=$!
trap 'kill "$server_pid" 2>/dev/null || true' EXIT
# curl --noproxy '*' loops over the 15 route/state URLs and 27 local assets

rg -n '/h[o]me/|/U[s]ers/|/t[m]p/[A-Za-z0-9_.-]+' revision/
find . -path './.git' -prune -o -name '*:Zone.Identifier' -print
git ls-files | rg -i '(^_research_cache/|\.pdf$|\.tiff?$|scan|ocr|__pycache__|\.pyc$)'

git status --short
git diff --name-status
git ls-files --others --exclude-standard
git diff --stat
git diff --numstat -- portraits
git diff --check -- .
```

The path/cache `rg` commands are expected to return no match; their enclosing checks passed.

## 35. Test results

- Formal vectors: 43/43 passed in the two browser engines.
- Independent oracle agreement: 43/43 structured formal results matched.
- Franklin formal vectors: 18/18; negative tests: 8/8.
- Franklin exhaustive domain: all 255 nonempty membership-type models; 24 canonical templates certified.
- Topology formal vectors: 25/25.
- Topology exhaustive invariants: 112/112 subset-pair cases in JavaScript and independently 112/112 in Python.
- Parser: precedence, associativity, Unicode/ASCII aliases, malformed tokens, empty/unmatched parentheses, adjacent formulas, token bound, and depth bound passed.
- Model errors: empty/oversized/unsafe/duplicate carriers, malformed/outside subsets, duplicate opens, missing topology axioms, union/intersection witnesses, incomplete/outside valuations, and missing/outside selected points passed.
- Topology request oracle: valid request passed; malformed JSON exited 2.
- Theme II integration: all proof actions, bilingual state, first-reveal math behavior, and seven initialization/dependency failure paths passed.
- Stage 4 closure and scholar fallback suites passed.
- Seven HTML documents, 130 local href targets, all local assets, metadata/canonicals, ARIA references, explicit button types, and external-link relationships passed.
- Route delivery: 15/15 HTTP 200; local asset delivery: 27/27 HTTP 200.
- CSS custom properties: all 40 used tokens resolve.
- Portrait preservation: 10/10 hashes matched.
- Developer-path, sidecar, tracked cache/PDF/scan/OCR/bytecode, framework/build dependency, and prohibited route scans passed.
- At implementation time, `git diff --check -- .` passed for the then-current tracked working-tree diff, and a separate trailing-whitespace scan passed for the then-untracked Stage 5 source/support files. That working-tree result did not establish the later committed baseline-to-candidate range result.

## 36. Browser checks performed

No graphical browser executable was available. Browser-facing checks that were actually performed were:

- pure-engine execution in Node;
- a bounded fake-DOM controller test covering rendered controls, native button events, formula errors, model editing, reset, all-valuations, and bilingual state;
- Theme I and Theme II page-shell VM tests covering progressive-enhancement gating and failure behavior;
- Theme II proof-step focus/action and first-reveal mathematics tests;
- static semantic/accessibility, 320px-rule, local-overflow, and print-rule inspection;
- loopback HTTP delivery of every route/state and local asset.

No screenshot, visual regression, or rendered print artifact is claimed.

## 37. Checks unavailable

`REAL-BROWSER CLOSURE EVIDENCE UNAVAILABLE IN THIS LOCAL ENVIRONMENT`

The final closure environment was checked again and had no installed Chromium/Chrome/Firefox executable, Playwright/Puppeteer/Selenium module or browser driver, or existing rendered-print tool. No dependency was installed. Consequently these checks were unavailable:

- visual measurement at actual 320/375/768 CSS-pixel viewports;
- real-browser tab traversal and computed-style inspection;
- screen-reader announcement testing;
- rendered PDF/physical print inspection.

The source, engine, fake-DOM, and HTTP checks found no corresponding defect, but they do not substitute for those measurements.

## 38. Deviations from Stage 5A spec

The Stage 5C prompt preferred a separate `scripts/topology_oracle.py`; the implementation therefore retains two independent small oracles—one Franklin and one topology—instead of the Stage 5A document's suggested single combined oracle. The complete 43-vector comparison is still performed across both and no production code is shared.

The old Theme II CSS shape remains only as a small static, explicitly noncomputational mnemonic because the protected preceding paragraph refers to that illustration. It has no interactive controls and is not the principal tool.

There is no semantic deviation from the approved formal languages, transformations, topology algorithms, presets, or result terminology. The only verification deviation is the unavailable graphical-browser measurement in §37.

## 39. Mathematical limitations

- The Franklin tool implements only the signed three-term categorical/antilogism fragment specified in Stage 5A. It is not a complete class algebra, System D, or general theorem prover.
- The topology tool is bounded to one-to-five-point carriers, atoms `p/q/r`, and the approved Boolean/modal grammar.
- All-valuations checks quantify only over occurring atoms in the currently fixed finite topology.
- A truth set equal to `X` establishes truth throughout one current model, not modal validity over a class of spaces.
- Finite exhaustive results do not establish soundness, completeness, or a characterization of S2, S4, or another modal system.

## 40. Historical limitations

- The full Shen 1927 paper and inaccessible portion of Ladd-Franklin 1928 were not used to create transformations; those possible expository details remain unresolved.
- No formal equivalence between Ladd-Franklin's full logic and modern System D is claimed.
- Tang's theorem 36 remains restricted as recorded in the source specification, and the Baylis missing-converse limitation remains visible.
- The finite topology explorer is not Tang's Euclidean-circle model and supplies no evidence of completeness or causal transmission to McKinsey or Tarski.

## 41. Remaining issues after local closure repair

The five bounded findings from the post-commit Work Max audit are reconciled in §43. No mathematical, parser, state, route, source-traceability, bilingual, no-JavaScript, proof-preservation, or repository-hygiene defect remains within the Stage 5 scope after those repairs.

The remaining items are declared limitations rather than mathematical or implementation blockers: the historical access boundaries in §40 and the unavailable real-browser, screen-reader, and rendered-print measurements recorded in §37 and §43. A later environment with an installed browser can supply that evidence without changing the engines.

## 42. Implementation-time Work Max readiness verdict — historical evidence

`READY FOR WORK MAX STAGE 5 AUDIT WITH DECLARED LIMITATIONS`

## 43. Post-commit reconciliation and final local closure

This section records post-commit facts that were not available when §§1–42 were written. Those earlier sections remain implementation-time evidence except where they now explicitly refer here.

### 43.1 Candidate identity

- Direct pre-Stage-5 baseline: `791301e5737b707893fc0f0356ee6ab7853febfe`
- Audited Stage 5 candidate: `460af4c2f7080a6012b62d44f030560dc1e9ef0d`
- Candidate parent: `791301e5737b707893fc0f0356ee6ab7853febfe`
- Candidate branch: `controlled-modernization`

Read-only Git inspection confirms that the audited candidate is the direct child of the stated baseline. The earlier account describes only the pre-commit implementation state; the audited candidate is now committed. This closure pass does not name or invent the SHA of a future repair commit.

### 43.2 Exact 29-path committed inventory

The following table reproduces `git diff --name-status 791301e5737b707893fc0f0356ee6ab7853febfe 460af4c2f7080a6012b62d44f030560dc1e9ef0d` in Git's emitted path order.

| Status | Path | Classification |
|---|---|---|
| A | `css/franklin-explorer.css` | Franklin implementation |
| M | `css/research.css` | Stage 4 closure |
| A | `css/topology-explorer.css` | topology implementation |
| A | `js/franklin-explorer.js` | Franklin implementation |
| M | `js/research-1.js` | Franklin implementation |
| M | `js/research-2.js` | topology implementation |
| M | `js/scholar-page.js` | Stage 4 closure |
| A | `js/topology-explorer.js` | topology implementation |
| M | `research-1.html` | Franklin implementation |
| M | `research-2.html` | topology implementation |
| M | `research-3.html` | Stage 4 closure |
| M | `research-4.html` | Stage 4 closure |
| M | `revision/01_stage1_p1_repairs_implementation_log.md` | Stage 4 closure |
| M | `revision/02_stage2_shared_architecture_implementation_log.md` | Stage 4 closure |
| M | `revision/03_stage3_visual_accessibility_implementation_log.md` | Stage 4 closure |
| M | `revision/04_stage4_tang_jin_research_pages_implementation_log.md` | Stage 4 closure |
| M | `revision/04_stage4_tang_jin_source_claim_spec.md` | Stage 4 closure |
| A | `revision/05_stage3_closure_and_stage4_work_audit.md` | logs/audits |
| A | `revision/05_stage5_interactive_logic_tools_implementation_log.md` | logs/audits |
| A | `revision/05a_stage5_interactive_tools_formal_spec.md` | Stage 5 formal specification |
| M | `scholar.html` | Stage 4 closure |
| A | `scripts/check-franklin-explorer.js` | Stage 5 tests/oracles |
| A | `scripts/check-franklin-oracle.py` | Stage 5 tests/oracles |
| A | `scripts/check-scholar-fallback.js` | Stage 4 closure |
| A | `scripts/check-stage4.py` | Stage 4 closure |
| A | `scripts/check-stage5-site.py` | Stage 5 tests/oracles |
| A | `scripts/check-theme2-integration.js` | Stage 5 tests/oracles |
| A | `scripts/check-topology-explorer.js` | Stage 5 tests/oracles |
| A | `scripts/topology_oracle.py` | Stage 5 tests/oracles |

Category totals are 12 Stage 4 closure paths, one Stage 5 formal specification, four Franklin implementation paths, four topology implementation paths, six Stage 5 test/oracle paths, and two log/audit paths: 29 paths in total.

### 43.3 Whitespace and diff-check chronology

Three different checks must not be conflated:

1. During implementation, `git diff --check -- .` checked the then-current working-tree delta and passed. It did not check the later committed range.
2. During post-commit audit, `git diff --check 791301e5737b707893fc0f0356ee6ab7853febfe 460af4c2f7080a6012b62d44f030560dc1e9ef0d` correctly reported four trailing-whitespace defects in metadata lines 3–6 of `revision/05_stage3_closure_and_stage4_work_audit.md`.
3. This closure removed only those four trailing spaces. `git diff --check` for candidate-to-working-tree repairs and `git diff --check 791301e5737b707893fc0f0356ee6ab7853febfe` for the baseline-to-repaired-working-tree content both pass. The immutable baseline-to-candidate range remains historical evidence of the original four defects.

After the user commits this closure, the intended final range command is:

```sh
git diff --check 791301e5737b707893fc0f0356ee6ab7853febfe <REPAIRED_HEAD>
```

`<REPAIRED_HEAD>` is deliberately not replaced with a fabricated future SHA.

### 43.4 Five-finding closure record

- `S5-AUD-01` — closed locally: candidate identity, direct parent, implementation-time distinction, and the exact 29-path committed inventory are reconciled above.
- `S5-AUD-02` — closed locally: only the four identified trailing spaces were removed, and implementation-time, committed-range, and repaired-working-tree checks are now distinguished.
- `S5-AUD-03` — closed locally: all already-computed licensed Franklin steps remain in stable DOM after analysis; unreached steps remain hidden on screen and are revealed by print CSS. A separate print-only summary always contains the current input, historical and normalized forms, semantic scope, and actual final diagnosis. The screen pending prompt and navigation are hidden in print. No print event mutates state.
- `S5-AUD-04` — closed locally: the existing topology error code and `field` identify the responsible carrier, topology, valuation, selected-point, or formula control. Only that target receives `aria-invalid="true"` and the `topology-error` description token; correction clears stale state while preserving ordinary formula help descriptions and the global alert.
- `S5-AUD-05` — declared local evidence limitation: `REAL-BROWSER CLOSURE EVIDENCE UNAVAILABLE IN THIS LOCAL ENVIRONMENT`. No installed browser, browser automation module/driver, or rendered-print tool was available, and no dependency was added. Source/controller, oracle, failure-path, responsive/print-contract, and loopback HTTP checks were rerun, but no graphical viewport, real Tab traversal, accessibility-tree, screenshot, or rendered PDF evidence is claimed.

The Franklin repair changes only progressive/print representation. The topology repair changes only programmatic error association. Neither mathematical engine, historical claim, formula, proof, source attribution, public prose, preset, valuation semantics, route, portrait, or KaTeX version changed.

### 43.5 Closure commands and results

The following existing suites were rerun on the repaired working tree:

```sh
for file in script.js js/*.js scripts/*.js; do node --check "$file"; done
python3 -m py_compile scripts/check-franklin-oracle.py scripts/check-stage4.py scripts/check-stage5-site.py scripts/topology_oracle.py
python3 -B scripts/check-stage4.py
node scripts/check-scholar-fallback.js
python3 -B scripts/check-franklin-oracle.py
python3 -B scripts/check-franklin-oracle.py --json | node scripts/check-franklin-explorer.js --oracle-stdin
python3 -B scripts/topology_oracle.py all-vectors
python3 -B scripts/topology_oracle.py all-vectors --json | node scripts/check-topology-explorer.js --oracle-stdin
node scripts/check-theme2-integration.js
python3 -B scripts/check-stage5-site.py
git diff --check
git diff --check 791301e5737b707893fc0f0356ee6ab7853febfe
```

Results:

- Stage 4 checker and scholar fallback checker passed.
- Franklin: 18/18 formal vectors, 8/8 negative tests, 255-model audit, 24 canonical templates, and 18/18 independent-oracle agreement passed.
- Franklin print closure: 25/25 stable DOM cases passed—every one of the seven presets and a representative valid custom case at initial, intermediate, and final screen steps, plus an invalid/error state. Each successful print state retains all licensed steps and source lines, and no pending/advance prompt enters print. State serialization remains unchanged.
- Topology: 25/25 formal vectors, all four presets, 112/112 exhaustive invariant cases, parser/model error tests, and 25/25 independent-oracle agreement passed.
- Topology accessibility closure: 10/10 model-error cases passed for empty and oversized carriers, missing empty/whole sets, union/intersection witnesses, invalid and outside-point valuations, and missing/outside selected points. Formula-error association and correction clearing also passed.
- Theme II integration passed all five proof steps, Previous, Next, Reset, Show all, bilingual state preservation, first-reveal KaTeX behavior, and seven dependency/initialization failure paths.
- Stage 5 site checks passed for seven HTML documents, 130 local links, metadata, ARIA references, CSS tokens, no-JavaScript/static contracts, protected Shen proof ranges, all ten portrait hashes, KaTeX 0.16.8, and repository hygiene.
- A loopback static server returned HTTP 200 for 15/15 route states and 27/27 local assets; a deliberately missing path returned 404.
- The first concurrent topology-oracle pipe encountered a transient local `EAGAIN`; the same comparison was immediately rerun sequentially and passed 25/25. The initial site-hygiene rerun found one ignored `Zone.Identifier` sidecar attached to the supplied latest audit; that metadata sidecar was removed, and the complete site suite then passed with zero sidecars. The supplied `revision/06_stage4_closure_and_stage5_work_audit.md` itself remains untracked and unchanged.

The final local state is ready for a Work Max Stage 5 closure re-audit with the declared real-browser evidence limitation. No Git write operation was performed by Codex during this repair.
