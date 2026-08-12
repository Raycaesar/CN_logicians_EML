# Stage 4 Tang and Jin Research Pages — Implementation Log

Implementation and closure date: 2026-07-26

## 1. Stage objective

Stage 4 researched and implemented two bilingual, source-governed public-history pages:

- Theme III: Tang Tsao-Chen / Tang Zaozhen's 1936 and 1938 strict-implication work;
- Theme IV: the bounded evidence concerning Ladd-Franklin and Shen Youqian in Jin Yuelin's *Logic*.

The stage also completed the two homepage links and research-page navigation, preserved the existing static architecture, and closed with route, interaction, source, formula, translation, repository-boundary, and protected-content checks.

## 2. Starting branch and commit

- Branch: `controlled-modernization`
- Starting `HEAD`: `bef939af10582d17dff5de234b1624d5aec08793`
- Direct parent of that candidate: `3a9c35f1e207f56cf18bf2f58e5cbb374a69a57f`
- The user retained responsibility for Git writes. No branch, index, commit, remote, merge, reset, or pull operation was performed.
- Stage 4 began from the working tree containing the bounded Stage 3 closure repairs and, for the Jin phase, the completed Tang phase. Those pre-existing changes were captured separately so that Stage 4C preservation and scope could be tested without attributing unrelated work to the Jin implementation.

## 3. Stage 3 closure repairs confirmed

The three bounded repairs identified in the latest Work Max Stage 3 audit were present before Tang/Jin implementation:

- enhancement controls remain hidden or disabled until initialization succeeds;
- page initializers guard the shared `CNLogic` runtime and leave readable static content when it is absent;
- Stage 2 and Stage 3 logs contain post-commit reconciliation and an explicit per-file JavaScript syntax loop.

The Stage 4 behavior suite rechecked the repaired no-JavaScript, missing-runtime, and missing-page-script states across the expanded route set. The Ladd-Franklin content-governance deferral was not resolved or rewritten; this stage added separately sourced Tang and Jin research pages.

## 4. Online research methods

Research proceeded from identifiable journal, publisher, library, institutional, and author-hosted sources. Search-result snippets and full-text indexes were used only to locate records and candidate pages. Formal and textual claims were then checked against primary page images.

For scanned notation and page references, OCR or indexed text was treated as a locator and compared with the page image. Tang's theorem, postulate, construction, and review claims were independently reopened during closure. Jin's passage was checked directly at 1935 printed pp. 11–12 and 1937 printed p. 14; names, sequence, context, and evaluation agree substantively across the bounded passage.

## 5. Research cache and repository boundary

The ignored `_research_cache/` directory was used only for lawful local inspection material. The root ignore file retains `*:Zone.Identifier` and contains the research-cache exclusion. Closure confirmed:

- no cache or private-research file is tracked;
- no scan, OCR dump, or temporary note was copied to a public page;
- no `Zone.Identifier` file exists in the working tree;
- the public pages contain no local filesystem path;
- downloaded research copies remain outside the public repository output.

## 6. Tang source hierarchy

The Tang dossier uses three levels:

1. Tang's three papers and the historical Lewis, Huntington, Stone, Tarski, McKinsey, and McKinsey–Tarski comparison sources;
2. Henle's and Baylis's contemporary reviews;
3. modern historical, technical, and institutional scholarship, including the directly inspected coauthored Bezhanishvili occurrence.

Tang's own pages control his notation, postulates, definitions, derivations, and theorem scope. Reviews constrain reception and missing results. Modern work supplies explicitly labeled comparison, terminology, chronology, and name authority.

## 7. Tang primary sources

The Tang primary/historical comparison inventory contains nine records:

- Tang's 1936 “A Paradox of Lewis's Strict Implication”;
- Tang's 1936 Huntington/Boolean-algebra paper;
- Tang's 1938 algebraic/geometric paper;
- Lewis and Langford's *Symbolic Logic*;
- Huntington's 1934 Boolean-algebra relation;
- Stone's 1936 Boolean representation paper;
- Tarski's 1938 topology paper;
- McKinsey's 1941 S2/S4 paper;
- McKinsey and Tarski's 1944 topology algebra paper.

Closure reopened all pages of Tang's three papers that support public formulas, postulates, constructions, derivations, and theorem 36.

## 8. Tang secondary and modern sources

The Tang secondary/modern inventory contains seven records:

- Paul Henle's 1937 review;
- Charles A. Baylis's 1939 review;
- Robert Goldblatt's historical survey;
- the 2019 paper coauthored by Guram Bezhanishvili, Nick Bezhanishvili, Joel Lucero-Bryan, and Jan van Mill;
- Jan Vrhovski's institutional-historical study;
- the Beijing Normal University historical faculty record;
- Nick Bezhanishvili's official publication list as the search and location authority for the coauthored paper.

Henle and Baylis were not used as substitutes for Tang's proofs. Modern sources do not supply Tang with a missing converse or a later completeness theorem.

## 9. Nick Bezhanishvili search and attribution result

One direct occurrence was found: the 2019 paper coauthored by Guram Bezhanishvili, Nick Bezhanishvili, Joel Lucero-Bryan, and Jan van Mill names Tsao-Chen on p. 558 in a compact history of topological semantics and states the modern interior/closure convention.

The page identifies this as a coauthored statement. It does not say that Nick Bezhanishvili alone rediscovered, confirmed, endorsed, or established Tang's priority, and it does not infer transmission.

## 10. Tang dossier

`revision/04a_tang_tsao_chen_research_dossier.md` records the search strategy, complete inventory, page-specific primary reading, postulates, geometric construction, exact results, non-results, reviews, modern comparison, chronology, name authority, 24-claim ledger, citation ledger, unresolved questions, and public-page plan.

No cached scan or long copyrighted passage is reproduced.

## 11. Tang page implementation

`research-3.html` and `js/research-3.js` implement:

- the four name/transliteration forms and date authority;
- the three-paper sequence;
- the 1936 assertion/paradox and Huntington distinctions;
- the 1938 Boolean base, added operation, Euclidean point-set construction, and strict implication;
- exact numbered results and the bounded scope of theorem 36;
- Baylis's missing-converse criticism;
- modern S2/S4/topological comparison with explicit limits;
- Tarski/McKinsey/McKinsey–Tarski chronology;
- priority separated from causal influence;
- primary and secondary references.

The page uses the shared bilingual, accordion, KaTeX, focus, print, responsive, and no-JavaScript architecture. It adds no interactive topology visualizer.

## 12. Tang claim-to-source mapping

All 24 dossier claims, `T-01` through `T-24`, map exactly to public-page `data-claim-id` values. Repeated appearances of a claim ID connect one governed claim to multiple necessary explanatory locations; the unique ID set remains 24.

Closure rechecked:

- the A–E and F1–F2 postulates;
- the interior, exterior, frontier, and closure construction;
- the strict-implication definition;
- the displayed numbered results and rules;
- theorem 36's restricted biconditional;
- Baylis's statement that the converse representation was not proved;
- the coauthored Bezhanishvili occurrence.

No exact S2 soundness-and-completeness claim is published.

## 13. Jin edition search

The edition search identified:

- a 1935 National Tsinghua University lecture copy in four separately paginated parts;
- a 362-page Commercial Press record for 1936;
- a 362-page Commercial Press third edition in 1937;
- a 1961 Sanlian edition with 44 preliminary and 303 main pages.

The earliest inspected authority is the 1935 passage on first-part pp. 11–12. Direct comparison with 1937 p. 14 shows the same names, eight-form sequence, and evaluative sentence, with different pagination and layout. The 1936 and 1961 textual states and the whole-book edition stemma remain unresolved.

## 14. Jin primary passage verification

One Jin primary passage was verified from page images in two editions: 1935 first-part printed pp. 11–12 and 1937 third-edition printed p. 14, item `e.`. The images supply:

- the historical name forms `賴德弗蘭克林（Ladd-Franklin）` and `沈有乾先生`;
- the joint attribution concerning eight proposition forms;
- the eight forms in sequence;
- Jin's local comparison of exactness, range, and relational complexity;
- the preceding Johnson item and following immediate-inference section.

The 1935 evaluation continues from p. 11 to p. 12, whereas the 1937 edition fits the bounded passage onto p. 14. The public page labels the table a page-image-verified normalized traditional-character transcription, not a facsimile, because line breaks and page layout are not reproduced.

## 15. Ladd-Franklin occurrences

The verified 1935 and 1937 occurrences both use `賴德弗蘭克林（Ladd-Franklin）`. They concern the eight forms and do not, within the bounded paragraph, display the exclusion sign, the inconsistent-triad theorem, an antilogism formula, or a complete reconstruction of Ladd-Franklin's system.

The page does not claim an exhaustive all-edition occurrence count, doctrinal discipleship, or endorsement of Ladd-Franklin's entire logic.

## 16. Eugene Shen occurrences

The same verified sentence in both editions uses `沈有乾先生`. “Shen Youqian (Eugene Shen)” appears only as a modern authority aid, not as wording attributed to Jin at that location.

Eugene Shen's 1927 *Mind* article title and pp. 54–60 were verified from Oxford's authoritative record. They provide context for the antilogism but do not prove that Jin cited, read, or depended on that article.

## 17. Jin dossier

`revision/04b_jin_yuelin_logic_research_dossier.md` follows the required 24-section structure. It records:

- edition and scan records;
- name-variant and concept searches;
- page-image verification method and bounded edition comparison;
- the exact bounded occurrence and surrounding context;
- Ladd-Franklin, Shen, antilogism, and transmission distinctions;
- later-text and philosophical-interpretation boundaries;
- 20 claim entries with edition, printed page, digital location, verification status, wording constraints, qualification, and page destination;
- four primary/textual and eight secondary/institutional/bibliographic records.

## 18. Jin page implementation

`research-4.html` and `js/research-4.js` implement:

- the image-verified 1935/1937 bounded collation;
- the four-part architecture of *Logic*;
- the historical name forms and local joint attribution on 1935 pp. 11–12 and 1937 p. 14;
- an eight-row normalized transcription with site-authored English translations;
- Jin's bounded evaluation;
- explicit antilogism and causal-influence limits;
- teaching and institutional context;
- Jin's later Carroll discussion as a separate, later text;
- attributed realism/objectivism interpretation;
- open normativity, anti-psychologism, and constructivism questions;
- primary and secondary references.

The page contains no facsimile, long quotation, private detail, or invented citation. No page-specific mathematical renderer was needed.

## 19. Jin claim-to-source mapping

All 20 dossier claims, `J-01` through `J-20`, map exactly to unique public-page `data-claim-id` values.

The mapping distinguishes:

- primary edition/text facts (`J-01`–`J-10`, `J-12`, `J-13`);
- the transmission limitation (`J-11`) and bounded edition comparison (`J-14`);
- modern technical and institutional comparison (`J-15`–`J-17`);
- attributed philosophical interpretation (`J-18`);
- bounded interpretive and open questions (`J-19`, `J-20`).

## 20. Bilingual parity

Both pages contain a complete readable Chinese source state and complete English translation dictionaries. Automated checks found:

- no duplicate translation key;
- equal Chinese/English key sets;
- no unresolved `data-i18n` key;
- successful Chinese → English → Chinese switching;
- preserved language choice across Tang, Jin, and homepage routes;
- matching epistemic strength, citations, qualifications, and uncertainty in both languages;
- correct `html.lang` changes.

## 21. Translation policy

Historical Chinese name forms and technical expressions remain visible. Tang's historical byline and modern pinyin are not silently merged. Jin's traditional-character source forms are not replaced by modern translations.

The English renderings of Jin's eight forms and short 1935/1937 phrase are labeled as site translations. No site-authored translation is presented as a published translation. Jin's published English translation of “On ‘Therefore’” is identified separately as a later source.

## 22. Mathematical and historical notation

Tang's notation is separated into:

- original historical notation;
- controlled normalized transcription;
- explicitly modern modal/topological comparison.

The KaTeX lifecycle receives reviewed raw TeX and preserves readable raw notation when unavailable. The page does not silently rewrite Tang as a standard S4 semantics, does not claim a distance operation, and does not claim exact completeness for S2.

Jin's `S`/`P` table preserves the printed term letters and quantifier surface forms. The more difficult fifth, seventh, and eighth forms are not forced into a single modern symbolic formalization.

## 23. Navigation and homepage integration

- Theme III's existing homepage card links to `research-3.html`.
- Theme IV's existing homepage card links to `research-4.html`.
- The Theme I–IV research pages contain compatible static navigation.
- Theme III and Theme IV set `aria-current="page"` only on their own route.
- Existing theme descriptions were preserved; only link/status mechanics changed.
- No Resources, Timeline, Network, Method, or other nonexistent route was added.

## 24. Metadata and canonicals

Both new pages contain:

- one descriptive title;
- bilingual description metadata;
- canonical GitHub Pages URL;
- matching Open Graph title, description, type, URL, and site name;
- no invented Open Graph image.

Structural checks found one `h1`, one `main`, one footer, correct heading order, and unique IDs on each page.

## 25. Accessibility and no-JavaScript

Both pages provide:

- a bilingual skip link;
- semantic headings, lists, tables, references, and regions;
- visible static content before scripting;
- disabled accordion controls with expanded panels in source;
- progressive enhancement only after successful shared and page-script initialization;
- current-page navigation state;
- visible focus rules;
- locally scrollable formulas/tables;
- wrapping citation and reference links.

VM checks confirmed normal accordions plus no-JavaScript, missing shared runtime, and missing page script states without hidden scholarship or focusable inert enhancement controls.

## 26. Print and responsive behavior

The shared print stylesheet includes the new authority, evidence-boundary, transcription, table, and reference surfaces. Source checks confirmed expanded print content, hidden controls/navigation, wrapping links, and white printable backgrounds.

Responsive source checks confirmed navigation wrapping, bounded content width, table/formula local scrolling, narrow-width typography, focus visibility, and reduced-motion/forced-color rules. No compatible graphical browser executable was available for pixel-level 320/375/768/1024 screenshots or print-to-PDF pagination; this is a declared evidence limitation, not a detected source defect.

## 27. Existing-program preservation

The closure VM suite re-exercised:

- all existing accordions;
- Theme I symbol selection;
- all five Theme II proof steps;
- Theme II topology operations and reset;
- portrait controls and five scholar records;
- home and CLF initialization/failure paths;
- shared language persistence and metadata behavior;
- Tang KaTeX roots and raw-notation fallback.

No existing program was redesigned.

## 28. Existing-content and formula preservation

A byte- and field-sensitive comparison against the captured pre-Jin baseline confirmed:

- homepage changes are only the authorized card-link integration;
- Theme I and Theme II prose is unchanged apart from mechanical navigation;
- Tang prose and formulas are unchanged apart from Theme IV navigation;
- Theme II proof formulas remain exact;
- scholar data, `CLF.html`, `README.md`, publication status, and team descriptions are unchanged by Stage 4C;
- all ten portrait SHA-256 values are unchanged.

The combined Stage 4 work did not add a scholar, portrait, framework, backend, router, build system, or dependency.

## 29. Files created

Stage 4 created:

- `research-3.html`
- `js/research-3.js`
- `revision/04a_tang_tsao_chen_research_dossier.md`
- `research-4.html`
- `js/research-4.js`
- `revision/04b_jin_yuelin_logic_research_dossier.md`
- `revision/04_stage4_tang_jin_research_pages_implementation_log.md`

## 30. Files modified

Stage 4 made bounded modifications to:

- `.gitignore` — ignored research-cache boundary; existing sidecar rule retained;
- `index.html` — Theme III and Theme IV card links only;
- `research-1.html`, `research-2.html` — Theme III/IV navigation only;
- `research-3.html` — Theme IV navigation added during final integration;
- `js/research-1.js`, `js/research-2.js`, `js/research-3.js` — matching bilingual navigation labels;
- `css/research.css` — scoped Theme III/IV research-page presentation;
- `css/print.css` — scoped printable Theme III/IV surfaces.

Changes already present in the Stage 3 closure baseline are not reclassified here as Stage 4 work.

## 31. Files deleted

Stage 4 deleted no file.

## 32. Route and interaction matrix

| Route/state | Delivery | Structural/behavior result |
|---|---:|---|
| `/`, `index.html` | HTTP 200 | homepage language/persistence and both card links pass |
| `research-1.html` | HTTP 200 | selector, accordions, navigation, failure fallbacks pass |
| `research-2.html` | HTTP 200 | proof, topology, accordions, formulas, failure fallbacks pass |
| `research-3.html` | HTTP 200 | 24-claim map, nine accordions, KaTeX/fallback, navigation pass |
| `research-4.html` | HTTP 200 | 20-claim map, seven accordions, eight-form table, passage labels pass |
| `CLF.html` | HTTP 200 | existing content and failure behavior pass |
| five valid scholar IDs | HTTP 200 | records, portraits, language, controls pass |
| missing scholar ID | HTTP 200 | readable fallback and five scholar links pass |
| unknown scholar ID | HTTP 200 | readable unknown-state fallback passes |
| encoded unknown scholar ID | HTTP 200 | safely handled; no injection or missing delivery |

All 23 local CSS, JavaScript, and portrait assets returned HTTP 200.

## 33. Tests and exact commands

The following categories of validation were run from the repository root during implementation time. The temporary checker filenames used then were not retained as repository infrastructure. The repository-relative commands below are the reproducible Stage 4 closure equivalents; they were run during the post-commit reconciliation recorded in Section 42.

```sh
git branch --show-current
git rev-parse HEAD

for file in script.js js/*.js; do
    node --check "$file"
done

python3 scripts/check-stage4.py
node scripts/check-scholar-fallback.js

find . -path './.git' -prune -o -name '*:Zone.Identifier' -print
git ls-files _research_cache _private_research
git check-ignore -v _research_cache/ _private_research/
rg -n '_research_cache|_private_research|file://|INTERNAL-ONLY|Zone\.Identifier' research-3.html research-4.html
rg -n 'Resources|Timeline|Network|resources\.html|timeline\.html|network\.html' index.html research-1.html research-2.html research-3.html research-4.html CLF.html
git diff --numstat -- portraits
git diff --check bef939af10582d17dff5de234b1624d5aec08793 791301e5737b707893fc0f0356ee6ab7853febfe
```

Route delivery was checked with a temporary `python3 -m http.server` on loopback and `curl --noproxy "*"`, covering the 15 route/state URLs in §32. A second loop requested `style.css`, `script.js`, and every file reported by `rg --files css js portraits`.

Primary-source closure used the local image viewer for Tang's 1936 pp. 707–709 and 743–746, Tang's 1938 pp. 737–744, Baylis's 1939 p. 27 review, Jin's 1935 printed pp. 11–12, and Jin's 1937 printed p. 14. The public Jin, Shen, Cook, Chen, Vrhovski, institutional, catalogue, and published-translation locators recorded in the dossiers were reopened through the research browser.

## 34. Test results

Passed:

- explicit syntax checks for all nine JavaScript files;
- duplicate-key, translation-parity, translation-resolution, scholar-data, and bilingual persistence checks;
- full VM interaction/failure suite;
- seven-page semantic, metadata, canonical, local-route, ARIA, heading, no-JavaScript, table/formula-scroll, and claim-ID checks;
- CSS syntax, contrast, responsive-source, focus, print, reduced-motion, and forced-color source checks;
- trusted external-link `rel` and translated-link checks;
- exact dossier-to-page mapping: Tang 24, Jin 20;
- all 15 HTTP route/state requests and all 23 local asset requests;
- protected-content/formula/portrait comparison;
- cache/private ignore and tracking boundary;
- no sidecar, no public internal path, no prohibited future route, and no portrait diff;
- tracked and new-file whitespace checks.

Source spot checks passed for every Tang public theorem/postulate group, Baylis's criticism, the coauthored Bezhanishvili occurrence, Jin's one bounded passage at the page-image level in two editions, every numbered Jin secondary reference, and every explicit Jin name attribution.

## 35. Browser or source checks unavailable

Unavailable:

- a compatible installed browser for pixel-level viewport screenshots, graphical print preview, accessibility-tree/screen-reader speech, and real CDN KaTeX DOM rendering;
- full page-by-page collation of the 1935, 1936, 1937, and 1961 editions beyond the verified bounded passage;
- locating the corresponding passage in the 1936 and 1961 editions.

Source, VM, loopback HTTP, local image, PDF-text, structural, and CSS-contract checks were used where graphical tooling was unavailable. No unavailable check is reported as browser-confirmed.

## 36. Copyright and scan-handling compliance

No scan or facsimile was added to the repository. The pages contain original synthesis, necessary formulas/definitions, bibliographic records, lawful public links, and one very short Jin quotation. The Jin table is a bounded normalized transcription necessary to establish the classification under discussion; its English column is identified as site-authored translation.

No paywall, authentication, robots restriction, or access control was bypassed. The paywalled Shen article was used only through its authoritative bibliographic record and lawful modern contextual sources.

## 37. Claims omitted for insufficient evidence

Omitted or expressly rejected:

- exact soundness and completeness for Tang's representation of S2;
- an unrestricted converse/representation theorem not proved by Tang;
- “the first topological semantics of modal logic” without scope and chronology qualifications;
- causal influence from Tang to Tarski, McKinsey, or McKinsey–Tarski;
- a sole-authored Nick Bezhanishvili endorsement or rediscovery claim;
- an exhaustive all-edition count of Jin's Ladd-Franklin or Shen references;
- Jin's reliance on Shen's 1927 paper;
- a direct Ladd-Franklin → Shen → Jin transmission chain;
- discipleship, personal contact, or endorsement of Ladd-Franklin's full system;
- unqualified claims that Jin was an anti-psychologist or constructivist;
- a general normativity doctrine inferred from one local classification passage.

## 38. Unresolved historical and textual issues

- Tang and Tarski's exact within-1938 publication order and mutual awareness remain unresolved.
- No documentary evidence of Tang's causal influence on later topological semantics was found.
- The exact modern-system extension represented by arbitrary versus specialized point-set models requires care; Tang's missing converse remains decisive.
- The 1936-to-1937 edition relationship has not been reconstructed.
- It is unknown whether the bounded passage changed in the 1936 or 1961 versions.
- Jin's immediate source for the joint attribution remains unidentified.
- Broader claims about Jin's normativity, realism, anti-psychologism, or any defined constructivism require additional primary-text, page-level work.

## 39. Deferred Resources/Timeline/Network

No Resources, Timeline, Network, Method, or related route was created or linked. Those remain separate future work.

## 40. Deferred Ladd-Franklin content governance

The pre-existing Ladd-Franklin scholar surface and `CLF.html` remain separate and unchanged in substance. Stage 4 did not merge them, declare one canonical, or resolve the earlier field-level governance deferral.

Theme IV is a new, narrowly sourced page about Jin's textual occurrence and its limits. It does not silently reconcile the two older Ladd-Franklin content surfaces.

## 41. Final readiness verdict

`READY FOR WORK MAX STAGE 4 AUDIT WITH DECLARED LIMITATIONS`

The declared limitations are incomplete whole-book edition collation, the unlocated 1936/1961 parallel passages, and unavailable graphical browser/print/screen-reader measurements. They do not conceal a detected route, source-boundary, claim-mapping, bilingual, accessibility-source, formula-preservation, or repository-scope failure.

## 42. Post-commit reconciliation: audited Stage 4 candidate

This section reconciles the historical implementation-time account above to the committed candidate audited by Work Max. It does not identify or predict a later repair commit. Sections 1–41 remain implementation-time evidence and must not be read as a complete committed-path inventory.

- Direct preservation baseline: `bef939af10582d17dff5de234b1624d5aec08793`
- Audited candidate: `791301e5737b707893fc0f0356ee6ab7853febfe`
- Reproducible inventory command:

```sh
git diff --name-status bef939af10582d17dff5de234b1624d5aec08793 791301e5737b707893fc0f0356ee6ab7853febfe
```

### Exact committed 24-path inventory

| Status | Path | Classification |
|---|---|---|
| M | `.gitignore` | governance/support document — Stage 4 research-cache boundary |
| M | `CLF.html` | Stage 3 closure source — program gating |
| M | `css/print.css` | Stage 4 implementation source — printable research surfaces |
| M | `css/research.css` | Stage 4 implementation source — research-page presentation |
| M | `index.html` | Stage 3 closure source; Stage 4 implementation source — Theme III/IV links |
| M | `js/clf.js` | Stage 3 closure source — initialization guard |
| M | `js/home.js` | Stage 3 closure source — initialization guard |
| M | `js/research-1.js` | Stage 3 closure source; Stage 4 implementation source — navigation strings |
| M | `js/research-2.js` | Stage 3 closure source; Stage 4 implementation source — navigation strings |
| A | `js/research-3.js` | Stage 4 implementation source — Tang bilingual/page initialization |
| A | `js/research-4.js` | Stage 4 implementation source — Jin bilingual/page initialization |
| M | `research-1.html` | Stage 3 closure source; Stage 4 implementation source — mechanical navigation |
| M | `research-2.html` | Stage 3 closure source; Stage 4 implementation source — mechanical navigation |
| A | `research-3.html` | Stage 4 implementation source — Tang Theme III page |
| A | `research-4.html` | Stage 4 implementation source — Jin Theme IV page |
| M | `revision/02_stage2_shared_architecture_implementation_log.md` | implementation log — Stage 3 closure reconciliation |
| M | `revision/03_stage3_visual_accessibility_implementation_log.md` | implementation log — Stage 3 closure reconciliation |
| A | `revision/04_stage2_closure_and_stage3_work_audit.md` | supplied Work audit |
| A | `revision/04_stage4_tang_jin_research_pages_implementation_log.md` | implementation log — Stage 4 account |
| A | `revision/04_stage4_tang_jin_source_claim_spec.md` | governance/support document — earlier Stage 4A specification |
| A | `revision/04a_tang_tsao_chen_research_dossier.md` | Stage 4 research source — Tang dossier |
| A | `revision/04b_jin_yuelin_logic_research_dossier.md` | Stage 4 research source — Jin dossier |
| M | `script.js` | Stage 3 closure source — progressive-enhancement runtime |
| M | `style.css` | Stage 3 closure source — enhancement-gating styles |

The inventory above is intentionally a committed-range record. It distinguishes Stage 3 closure work, Stage 4 research and implementation work, supplied audit evidence, governance/support material, and implementation logs without attributing a later closure repair to the audited candidate.

### Reproducible closure checks

The temporary implementation-time checker locations formerly shown in Section 33 have been replaced by two bounded repository scripts:

```sh
for file in script.js js/*.js; do
    node --check "$file"
done

python3 scripts/check-stage4.py
node scripts/check-scholar-fallback.js
```

`scripts/check-stage4.py` verifies the superseded direct-research status and reconciles every historical hold row, enumerates explicitly marked substantive Tang/Jin blocks, validates only `T-01`–`T-24` and `J-01`–`J-20`, reports unknown or missing IDs, checks Tang/Jin dictionary parity and unresolved `data-i18n` keys, and compares their visible text and TeX sequence to the audited candidate. `scripts/check-scholar-fallback.js` verifies the static five-link directory; valid, missing, unknown, and encoded-unknown route states; shared-language activation and persistence; and the absence of a focusable inert scholar language control when the shared runtime, scholar data, or scholar renderer is unavailable.
