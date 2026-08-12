# Work Max read-only audit: Stage 3 closure and Stage 4 Tang/Jin research pages

Audit date: 2026-07-27  
Repository: [Raycaesar/CN_logicians_EML](https://github.com/Raycaesar/CN_logicians_EML)  
Candidate branch: `controlled-modernization`  
Direct preservation baseline: `bef939af10582d17dff5de234b1624d5aec08793`  
Candidate audited: `791301e5737b707893fc0f0356ee6ab7853febfe`

## 1. Executive verdict

`PASS SUBJECT TO LOCAL CONTROLLED REPAIRS`

The Stage 4 scholarship is substantially sound. Independent page-image inspection confirmed Tang's 1936 and 1938 formulas, construction, theorem scope, and the limitations recorded by Henle and Baylis. It also confirmed Jin's bounded 1935/1937 passage, both names, the eight-item sequence, the nearby context, and the local evaluative sentence. The public pages distinguish primary text, normalized transcription, site translation, modern comparison, and open historical questions. No fabricated quotation, invented primary-source page number, material false theorem, or tracked copyrighted scan was found.

There are no P0 or P1 findings. Six bounded P2 findings remain:

1. the committed Stage 4A source-and-claim specification still says that implementation is unapproved and contains unresolved row-level holds, even though the same commit implements and publicly links the pages;
2. the Stage 4 implementation log's file inventory does not describe the actual one-commit diff;
3. several substantive public blocks are source-cited but lack block-level claim-ID attribution, so the log's “all public claims map” test is narrower than it says;
4. `scholar.html` leaves one focusable language button inert when the shared runtime or JavaScript is absent;
5. a Jin-page caption style references an undefined custom property;
6. implementation logs retain developer-specific absolute paths and depend on uncommitted temporary checker scripts.

The first four should be closed before treating Stage 4 as publication-approved. The last two are bounded styling/reproducibility repairs. The scholarly findings themselves do not need to be reopened.

Evidence labels used below:

- **Browser-confirmed:** exercised at the exact candidate commit in a cloud browser.
- **Source-confirmed:** established from the candidate source and mechanical checks.
- **Primary-image-confirmed:** independently read from a page image/PDF page.
- **Not available:** a requested environment-dependent check that could not be completed honestly.

## 2. Candidate commits and scope

### Commit relationship

- Current candidate: [`791301e5737b707893fc0f0356ee6ab7853febfe`](https://github.com/Raycaesar/CN_logicians_EML/commit/791301e5737b707893fc0f0356ee6ab7853febfe), subject `add new pages`.
- Direct parent and merge base: `bef939af10582d17dff5de234b1624d5aec08793`.
- The candidate is exactly one linear commit ahead of the direct baseline.
- Long-range `main` baseline: `63baa257fc841332c7de158c989ccb6675ab4059`.
- The exact comparison is the [24-path baseline-to-candidate diff](https://github.com/Raycaesar/CN_logicians_EML/compare/bef939af10582d17dff5de234b1624d5aec08793...791301e5737b707893fc0f0356ee6ab7853febfe).

### Exact changed-path inventory

| Status | Path | Classification |
|---|---|---|
| M | `.gitignore` | Stage 4 research-cache boundary |
| M | `CLF.html` | Stage 3 closure/program gating |
| M | `css/print.css` | Stage 4 printable research surfaces |
| M | `css/research.css` | Stage 4 research-page presentation |
| M | `index.html` | Stage 3 closure plus Theme III/IV links |
| M | `js/clf.js` | Stage 3 closure initialization guard |
| M | `js/home.js` | Stage 3 closure initialization guard |
| M | `js/research-1.js` | Stage 3 closure plus navigation strings |
| M | `js/research-2.js` | Stage 3 closure plus navigation strings |
| A | `js/research-3.js` | Tang bilingual/page initialization |
| A | `js/research-4.js` | Jin bilingual/page initialization |
| M | `research-1.html` | Stage 3 closure plus mechanical navigation |
| M | `research-2.html` | Stage 3 closure plus mechanical navigation |
| A | `research-3.html` | Tang Theme III page |
| A | `research-4.html` | Jin Theme IV page |
| M | `revision/02_stage2_shared_architecture_implementation_log.md` | Stage 3 closure reconciliation |
| M | `revision/03_stage3_visual_accessibility_implementation_log.md` | Stage 3 closure reconciliation |
| A | `revision/04_stage2_closure_and_stage3_work_audit.md` | supplied prior audit report |
| A | `revision/04_stage4_tang_jin_research_pages_implementation_log.md` | Stage 4 implementation log |
| A | `revision/04_stage4_tang_jin_source_claim_spec.md` | earlier Stage 4A governance/specification document |
| A | `revision/04a_tang_tsao_chen_research_dossier.md` | Tang research dossier |
| A | `revision/04b_jin_yuelin_logic_research_dossier.md` | Jin research dossier |
| M | `script.js` | Stage 3 progressive-enhancement runtime |
| M | `style.css` | Stage 3 enhancement-gating styles |

The Stage 4 log lists seven created files and eight bounded modified areas. The actual commit also adds the prior Work audit and the source-and-claim specification, and modifies `CLF.html`, `js/clf.js`, `js/home.js`, `script.js`, `style.css`, and the Stage 2/3 logs. That is repair S4-AUD-02.

### Complete tracked inventory

The candidate contains 44 tracked files:

```text
.gitignore
AGENTS.md
CLF.html
README.md
css/print.css
css/research.css
css/scholar.css
index.html
js/clf.js
js/home.js
js/research-1.js
js/research-2.js
js/research-3.js
js/research-4.js
js/scholar-page.js
js/scholars-data.js
portraits/jin-yuelin/jin1.jpg
portraits/jin-yuelin/jin2.jpg
portraits/ladd-franklin/clf1.jpg
portraits/ladd-franklin/clf2.jpg
portraits/shen-youqian/eugene1.jpg
portraits/shen-youqian/eugene2.jpg
portraits/shen-yuting/shen1.jpg
portraits/shen-yuting/shen2.png
portraits/tang-zaozhen/tang1.jpg
portraits/tang-zaozhen/tang2.jpg
research-1.html
research-2.html
research-3.html
research-4.html
revision/01_stage1_p1_repairs_implementation_log.md
revision/02_stage1_p1_repairs_work_reaudit.md
revision/02_stage2_shared_architecture_implementation_log.md
revision/03_stage1_closure_and_stage2_work_audit.md
revision/03_stage3_visual_accessibility_implementation_log.md
revision/04_stage2_closure_and_stage3_work_audit.md
revision/04_stage4_tang_jin_research_pages_implementation_log.md
revision/04_stage4_tang_jin_source_claim_spec.md
revision/04a_tang_tsao_chen_research_dossier.md
revision/04b_jin_yuelin_logic_research_dossier.md
revision/CN_logicians_EML_repository_audit.md
scholar.html
script.js
style.css
```

### Boundary and hygiene findings

- The fetched candidate tree contains no dependency manifest, framework, bundler, generated distribution, archive, database, client router, or backend.
- No tracked PDF, scan, OCR dump, source-page image, downloaded HTML capture, or `_research_cache/` object was found.
- `.gitignore` contains the bounded rules `*:Zone.Identifier`, `/_private_research/`, and `/_research_cache/`.
- No tracked or inspected working-tree `Zone.Identifier` sidecar was found.
- The local inspection checkout was clean. It was one commit behind the fetched remote branch, so candidate checks used the exact fetched commit/archive rather than silently auditing the stale checkout.
- All ten portrait files are byte-identical to the direct baseline.
- Public routes remain `index.html`, `research-1.html` through `research-4.html`, `scholar.html`, and `CLF.html`.
- The five scholar query IDs remain exactly `shen-yuting`, `shen-youqian`, `tang-zaozhen`, `jin-yuelin`, and `ladd-franklin`.
- No Resources, Timeline, Network, or Method route was added or linked.

## 3. Stage 3 closure verification

| Required closure | Result | Evidence |
|---|---|---|
| Progressive-enhancement gating | Verified on the fixed pages | Static accordion buttons begin disabled/expanded; program controls and fixed-page language buttons are concealed until initialization succeeds. `script.js` exposes bounded reveal/fallback helpers. |
| No inert focusable controls when shared runtime/JS is absent | Partially verified | Fixed pages satisfy the requirement. `scholar.html:23` is the remaining exception: its visible language button has no static action when the scripts fail. See S4-AUD-04. |
| Guarded page initialization | Verified | `js/home.js`, `js/clf.js`, and all four research scripts test the shared runtime and catch initialization failure, leaving static content in place. |
| Readable expanded static content | Verified | Research accordions and the complete Theme II proof exist in HTML and are readable before progressive hiding. |
| Stage 2 log post-commit reconciliation | Verified | The log now distinguishes implementation-time state and reconciles to `bef939af…`. |
| Stage 3 log post-commit reconciliation | Verified | The log records the committed Stage 3 candidate and the supplied audit/evidence status. |
| Explicit per-file JavaScript syntax command | Verified and independently rerun | All nine current JavaScript files passed `node --check` in a per-file loop. |
| S3-EV-01 retained as evidence work | Verified | It remains an evidence/verification item; no speculative visualizer or research source change was introduced. |

Normal initialized behavior remains intact:

- **Browser-confirmed:** Theme I's symbol selector changes selection and survives language switching.
- **Browser-confirmed:** Theme II advances from Step 1 to Step 5, exposes all five stages at completion, reports `第 5 步，共 5 步 — 已完成`, and increases rendered math only when newly revealed roots need it.
- **Browser-confirmed:** Theme II's mnemonic accepts two closure operations and reports `◊(◊(p))`, while still saying that the graphic is schematic and does not calculate interior or closure.
- **Source-confirmed:** known/missing/unknown scholar routing, portrait state, and the `CLF.html` program retain their guarded initialization paths.

The sole closure regression is not a blank page or wrong-person fallback; it is the inert scholar language button in a script-failure state.

## 4. Research-method audit

### Method verdict

The dossiers use a defensible hierarchy: page-level primary inspection first, contemporary reviews for contemporary limitations, modern technical scholarship for later formal comparison, modern historical work for institutional chronology, and catalogue/search surfaces only for location or metadata. The public pages do not use snippets as evidence, do not summarize an inaccessible article solely from its title, and do not claim illegal access.

The Tang dossier records exact printed pages for every formula-bearing claim. The Jin dossier distinguishes printed page from PDF image number and describes its OCR as a locator that was checked against page images. Quotations are short, and the surrounding synthesis is original.

### Tang source classification

| ID | Source | Classification | Audit use |
|---|---|---|---|
| P1 | Tang, “A Paradox of Lewis's Strict Implication” (1936) | Primary | Page-image-confirmed, pp. 707–709 |
| P2 | Tang, “The Theorem … and Huntington's Relation …” (1936) | Primary | Page-image-confirmed, pp. 743–746 |
| P3 | Tang, “Algebraic Postulates …” (1938) | Primary | Page-image-confirmed, pp. 737–744 |
| P4 | Lewis and Langford, *Symbolic Logic* (1932) | Primary historical comparison | Used as calculus/bibliographic context, not as proof of Tang reception |
| P5 | Huntington (1934) | Primary historical comparison | Relation/context source |
| P6 | Stone (1936) | Primary historical comparison | Boolean representation context only |
| P7 | Tarski (1938) | Primary historical comparison | Publication chronology and same-year comparison |
| P8 | McKinsey (1941) | Primary historical comparison | Later S2/S4/topology chronology |
| P9 | McKinsey–Tarski (1944) | Primary historical comparison | Later closure-algebra chronology |
| S1 | Henle review (1937) | Contemporary review | Page-image-confirmed, p. 58 |
| S2 | Baylis review (1939) | Contemporary review | Page-image-confirmed, p. 27 |
| S3 | Goldblatt (2006) | Modern technical/historical scholarship | Author copy inspected, pp. 11–12 |
| S4 | G. Bezhanishvili, N. Bezhanishvili, Lucero-Bryan, van Mill (2019) | Modern technical scholarship with historical introduction | Author copy inspected, p. 558 |
| S5 | Vrhovski (2022) | Modern historical scholarship | Name/institutional context |
| S6 | Beijing Normal University record | Authoritative institutional history | Name and date authority |
| S7 | Nick Bezhanishvili publication list | Low-quality-for-claims locator | Used only to locate S4; not substantive evidence |

No major Tang source was unusable. S7 would be unusable as evidence for Tang's priority or influence, and the dossier correctly does not use it that way.

Useful independent locators include the [Goldblatt author copy](https://homepages.ecs.vuw.ac.nz/~rob/papers/modalhist.pdf), the [2019 coauthored Bezhanishvili article](https://staff.fnwi.uva.nl/n.bezhanishvili/Papers/BBL-BvM17a-final.pdf), and the [Beijing Normal University authority record](https://math.bnu.edu.cn/jgzj/xygsk/bsdsxdxsm/249701.htm).

### Jin source classification

| ID | Source | Classification | Audit use |
|---|---|---|---|
| P1 | Jin, `邏輯`, National Tsinghua lecture edition (1935) | Primary | Page-image-confirmed, first-part printed pp. 11–12 |
| P2 | Jin, `邏輯`, Commercial Press 3rd ed. (1937) | Primary | Page-image-confirmed, printed p. 14 |
| P3 | Jin, “On ‘Therefore’,” published translation (2017–18) | Primary text through published translation | Later-text boundary; continuation pp. 35–39 |
| P4 | Shen, “The Ladd-Franklin Formula …” (1927) | Primary bibliographic record | Title/context only; not treated as proof Jin read it |
| S1 | Vrhovski (2021) | Modern historical scholarship | Collective Tsinghua history |
| S2 | Tsinghua institutional summary | Authoritative institutional history | Teaching, participants, and 1935 notes |
| S3 | Cook (2025) | Modern technical/historical scholarship | Eight-form comparison only |
| S4 | Chen (2021) | Modern philosophical scholarship | Explicitly attributed broader truth-theory interpretation |
| S5 | CiNii 1935 record | Bibliographic/locator authority | Edition/collation metadata |
| S6 | Google Books 1937 record | Bibliographic/locator authority | Edition, publisher, year, extent |
| S7 | National Diet Library 1961 record | Bibliographic/locator authority | Later-edition chronology only |
| S8 | Shanghai catalogue | Low-quality-for-textual-claims locator | Bounded 1936 record lead; no passage claim |

The scan records were checked through the [1935 Commons object](https://commons.wikimedia.org/wiki/File%3ANLC511-02005891-72306_%E9%82%8F%E8%BC%AF.pdf) and the [1937 open scan](https://upload.wikimedia.org/wikipedia/commons/6/64/SSID-13931982_%E5%A4%A7%E5%AD%B8%E5%8F%A2%E6%9B%B8_%E9%82%8F%E8%BC%AF_%E7%AC%AC3%E7%89%88.pdf). The [Tsinghua institutional history](https://www.phil.tsinghua.edu.cn/info/1037/1926.htm), [Cook article](https://doi.org/10.26686/ajl.v22i4.8246), [published “On ‘Therefore’” record](https://www.ceeol.com/search/article-detail?id=672125), and [Chen article](https://doi.org/10.1080/10971467.2021.1917942) support only the carefully attributed uses made on the page.

### Method limitations

- Jin's name-variant/OCR search is exhaustive only for the inspected digital objects and bounded passages, not every edition ever published. Both dossier and page say so.
- The full Chen article was not independently read; its abstract/record supports the attributed broad interpretation, but not an unqualified primary-text conclusion.
- Search-result snippets were useful for locating records but were not accepted as final evidence.
- The ignored cache is described but not present in Git, as expected. The audit independently inspected the user-supplied Tang primary-source bundle without adding it to the repository.

## 5. Tang dossier audit

### Primary-source findings

The following were independently confirmed:

- P1, pp. 707–709: Tang defines the falsity-like value and distinguished value used in the “paradox” argument and presents the mutual-derivability/redundancy claim. The dossier correctly reports this as Tang's claim and pairs it with Henle's objection.
- P2, pp. 743–746: Tang distinguishes Huntington's assertion-level relation from the theorem internalized in the calculus. The normalized website form `(p ≺ q) ≡ (pq = p)` is declared to be a transcription, not a facsimile.
- P3, p. 737: A–E and F1/F2 are present, including `x∞ = x∞` and `(xy)∞ = x∞y∞`.
- P3, p. 738: the Euclidean-plane/circle definition of `x∞` is the interior operation; the alternative specialization is in a footnote and is not merged with the main construction.
- P3, p. 739: exterior, frontier, closure, possibility, and strict implication are represented with the reported operations.
- P3, pp. 740–742: the numbered Lewis principles 18–25 are derived in the direction Tang postulates → Lewis principles.
- P3, p. 743: the stated rule correspondences and theorems 28–29 appear; 30–35 are stated without the dossier inventing omitted proofs.
- P3, p. 744: theorem 36 is limited to strict-implication formulas in a theory `T`; it is not a standard biconditional saying that all valid modal formulas are exactly the modern S2 theorems.
- Henle p. 58: the redundancy objection is accurately described.
- Baylis p. 27: the missing converse is accurately described, as is the review's “interesting and suggestive” topological characterization.

### Claim classification

| Claim | Classification | Independent finding |
|---|---|---|
| T-01 name forms/dates | Verified | `湯璪真`, `汤璪真`, historical byline, modern pinyin, and 1898–1951 are properly separated. |
| T-02 education/institution | Verified | Institutional/history sources support Berlin/Göttingen, 1926 return, and Wuhan context; reception is not inferred. |
| T-03 three-paper sequence | Verified | Two 1936 papers and the distinct 1938 paper are correctly ordered. |
| T-04 assertion versus object language | Verified | P2 supports the distinction and normalized formula. |
| T-05 1936 paradox claim | Verified as qualified | P1 contains the claim; the dossier does not present it as uncontested. |
| T-06 Henle limitation | Verified | Review p. 58 supports the stated objection. |
| T-07 Boolean base A–E | Verified | P3 pp. 737–738. |
| T-08 F1–F2 | Verified | P3 p. 737. |
| T-09 Euclidean interior | Verified | P3 p. 738. |
| T-10 exterior/frontier/closure | Verified | P3 pp. 738–739. |
| T-11 modal interior/closure comparison | Verified | Original formulas plus declared modern comparison. |
| T-12 strict implication construction | Verified | P3 p. 739. |
| T-13 distinguished value/assertion | Verified | P3 pp. 740, 743. |
| T-14 Lewis principles one way | Verified | P3 pp. 740–742. |
| T-15 represented rules | Verified | P3 p. 743. |
| T-16 theorem 36 scope | Verified | P3 p. 744; no completeness inflation. |
| T-17 Baylis converse limitation | Verified | Review p. 27. |
| T-18 modern S2-matrix reading | Verified as modern reconstruction | Goldblatt pp. 11–12; it remains one-directional. |
| T-19 conditional S4 reading | Verified as modern reconstruction | Goldblatt and Tang's p. 738 footnote; Tang is not said to have used the S4 label. |
| T-20 geometric/topological/algebraic description | Verified | The wording accurately reconciles Tang's title, Baylis's description, and the operations. |
| T-21 direct Bezhanishvili occurrence | Verified | 2019 coauthored article p. 558 directly names Tsao-Chen. |
| T-22 Tarski/McKinsey chronology | Partially verified; intra-1938 order unresolved | 1938/1941/1944 chronology is sound; exact Tang–Tarski within-year priority and awareness remain open. |
| T-23 priority versus influence | Unresolved historical relation, correctly withheld | No citation chain, correspondence, or reception evidence was found. |
| T-24 no distance operation | Verified | Circles provide the Euclidean neighborhood condition; distance is not separately postulated as an algebraic operation. |

No Tang ledger claim is false or unsupported. T-22 and T-23 are correctly presented as limited or unresolved rather than filled by inference.

## 6. Nick Bezhanishvili attribution audit

A direct source was found: Guram Bezhanishvili, Nick Bezhanishvili, Joel Lucero-Bryan, and Jan van Mill, “On Modal Logics Arising from Scattered Locally Compact Hausdorff Spaces,” *Annals of Pure and Applied Logic* 170.5 (2019), p. 558. The accepted text is [publicly inspectable here](https://staff.fnwi.uva.nl/n.bezhanishvili/Papers/BBL-BvM17a-final.pdf).

At p. 558 the coauthors' historical introduction directly includes Tsao-Chen in the development of the topological interpretation and describes the now-standard interior/closure reading. This is more than a generic survey from which the site inferred Tang's name.

The dossier and public page nevertheless use it correctly:

- they credit all four authors;
- they give the exact page;
- they describe it as direct discussion in a coauthored work;
- they do not say that Nick alone confirmed Tang's priority, theorem, influence, or historical reception;
- they do not infer causal endorsement from the survey.

Classification: **verified direct coauthored discussion; no sole-authored Nick endorsement and no priority/influence proof**.

## 7. Tang page audit

### Public-page claim map

| Public block in `research-3.html` | Dossier claim IDs | Audit result |
|---|---|---|
| Authority and biography | T-01, T-02 | Verified |
| Three-paper chronology | T-03 | Verified |
| 1936 theorem/paradox/Henle | T-04–T-06 | Verified |
| A–E, F1/F2, alternative footnote, historical background | T-07, T-08, T-19, T-03/T-20 | Verified; the footnote/context paragraphs lack their own HTML claim attribute |
| Euclidean construction and operations | T-09, T-10, T-24 | Verified |
| Modal correspondence/formula-source note | T-11–T-13 | Verified; formula-source note lacks its own HTML claim attribute |
| Numbered results and rules | T-14, T-15 | Verified |
| Theorem 36 and scope limitation | T-16, T-17 | Verified; the limitation paragraph lacks its own HTML claim attribute |
| Baylis/Goldblatt/classification/direct 2019 discussion | T-17–T-21 | Verified |
| Tarski/McKinsey timeline and priority/influence | T-22, T-23 | Verified as bounded chronology/open history |
| Significance and open questions | T-20, T-22, T-23 | Source-traceable, but significance/open-question blocks do not all carry claim attributes |

The page's displayed equations agree with the dossier and primary pages. It labels historical notation versus normalized notation, distinguishes the two 1936 papers from 1938, and does not call the construction an exact sound-and-complete semantics for S2. “Geometric” is attributed to Tang's title; “topological” is attributed to the operations and Baylis. The exact-S2 discussion is explicitly Goldblatt's later matrix reconstruction.

No substantive public Tang statement lacks a traceable source or a defensible dossier basis. However, “unique ID set equals T-01–T-24” is not the same as “every substantive block has a claim ID.” Untagged substantive paragraphs include the p. 738 alternative note, Lewis/Stone context, formula-source note, theorem-36 limitation, and final significance synthesis. That is S4-AUD-03.

### Rendering and interaction

- **Browser-confirmed:** 50 KaTeX nodes render initially at the exact candidate commit.
- **Browser-confirmed:** nine accordions initialize, open by button, and retain their state across Chinese/English switching.
- **Browser-confirmed:** the document title and `html.lang` update; no unresolved `data-i18n` string was present.
- **Browser-confirmed:** no whole-page overflow at the available 1363-pixel viewport.
- The page has no interactive topology diagram and therefore cannot misrepresent the 1938 model as a new computation.

## 8. Jin dossier audit

### Edition, search, and transcription findings

The dossier correctly separates:

- the National Tsinghua 1935 lecture object, four separately paginated parts;
- the Commercial Press 1937 third edition, 362 pages;
- printed page numbers from PDF/image locations;
- OCR used for location from page-image verification used for evidence;
- the inspected bounded occurrence from an exhaustive all-edition occurrence claim.

The 1935 scan image corresponding to first-part printed p. 11 shows the same joint naming sentence and eight forms as the dossier; the following image, printed p. 12, continues the local evaluation and begins the next section. The 1937 image at printed p. 14 contains the same bounded sequence. Characters and ordering were checked visually in both versions.

Verification of each transcription component:

| Component | 1935 | 1937 | Result |
|---|---:|---:|---|
| `賴德弗蘭克林（Ladd-Franklin）` | printed p. 11 | printed p. 14 | Exact characters/romanization verified |
| `沈有乾先生` | printed p. 11 | printed p. 14 | Exact characters/title verified |
| Joint “approval” relation | printed p. 11 | printed p. 14 | Same local relation verified |
| Eight S/P forms | printed p. 11 | printed p. 14 | All eight checked in sequence; no item added or omitted |
| Local evaluation | pp. 11–12 | p. 14 | Same substantive wording verified |
| Preceding Johnson item and following opposition heading | pp. 11–12 | p. 14 | Nearby argumentative placement verified |

The page correctly labels its table a normalized transcription rather than a facsimile. Material punctuation and item order agree; typographic normalization is declared. English renderings are site translations.

### Claim classification

| Claim | Classification | Independent finding |
|---|---|---|
| J-01 1935 object/pages | Verified | Catalogue plus page images support the bounded description. |
| J-02 1937 third edition/extent | Verified | Google Books metadata and scan support 3rd ed., 362 pp. |
| J-03 four-part architecture | Verified | Contents/scan support the four-part organization and first-part placement. |
| J-04 Ladd-Franklin occurrence | Verified | Exact name on both inspected pages. |
| J-05 Shen occurrence | Verified | Exact `沈有乾先生` on both pages; English name is only an authority aid. |
| J-06 joint attribution | Verified | The local approval relation applies jointly to the two names and eight forms. |
| J-07 eight forms | Verified | All eight checked against both images; translations are declared site translations. |
| J-08 local evaluation | Verified | Accuracy/breadth/complexity evaluation follows the list. |
| J-09 surrounding context | Verified | Johnson item before; opposition in immediate inference after. |
| J-10 antilogism absent from bounded passage | Verified within stated scope | No antilogism term, exclusion sign, article title, or inconsistent-triad theorem appears in the inspected paragraph. |
| J-11 no direct transmission inference | Verified evidential limitation | The sentence cannot establish contact, syllabus use, or a causal chain by itself. |
| J-12 later “On ‘Therefore’” boundary | Verified | Published translation discusses Carroll's regress; page does not back-project it. |
| J-13 Shen 1927 title | Verified bibliographically | The title and pages are confirmed; content is not inferred solely from the title. |
| J-14 bounded edition comparison | Verified | Names, sequence, and evaluation agree; pagination/layout differ. |
| J-15 Cook modern comparison | Verified as modern reconstruction | Supports the significance of eight categorical forms, not a Jin antilogism formula. |
| J-16 collective institutional history | Verified | Vrhovski/Tsinghua support a multi-person history rather than single-person causation. |
| J-17 teaching and 1935 notes | Verified | Tsinghua's institutional account supports foundational/advanced logic, *Principia*, and the notes/book relation. |
| J-18 Chen realist/objectivist reading | Partially verified | Publisher abstract/record supports the attributed interpretation; the full article was not independently inspected page by page. |
| J-19 normativity/anti-psychologism withheld | Verified as an evidence boundary | The local passage is insufficient for either major doctrine. |
| J-20 constructivism withheld | Verified as an open question | No precise sense and page-level argument are supplied. |

There is no false or unsupported primary-text claim. J-18 remains appropriately attributed secondary interpretation rather than a statement of Jin's position in the inspected passage.

## 9. Jin page audit

### Public-page claim map

| Public block in `research-4.html` | Dossier claim IDs | Audit result |
|---|---|---|
| Edition/authority note | J-01, J-02, J-14 | Verified |
| Four-part organization | J-03 | Verified |
| Names, relation, nearby context | J-04–J-06, J-09 | Verified |
| Short quotation, site translation, eight-form table, translation caution | J-07, J-08, J-14 | Verified; quotation/translation-caution blocks do not each carry a claim attribute |
| Local evaluation | J-08 | Verified |
| Antilogism absence, Shen title, Cook comparison | J-10, J-13, J-15 | Verified and correctly separated |
| Institutional transmission/limits | J-11, J-16, J-17 | Verified |
| Later text and philosophical boundaries | J-12, J-18–J-20 | Verified or appropriately attributed/withheld |
| Significance/open questions | J-04–J-11, J-14, J-19, J-20 | Traceable synthesis; the significance paragraph lacks its own claim attribute |

Every quoted phrase checked against the scans is accurate and short. The page distinguishes:

- exact source names;
- normalized traditional-character transcription;
- site translation;
- paraphrase of Jin's local evaluation;
- modern Cook comparison;
- Chen's explicitly attributed secondary interpretation;
- open questions about normativity, realism/objectivism, anti-psychologism, and constructivism.

The page does not turn a Ladd-Franklin mention into wholesale doctrinal endorsement. It does not turn Shen's co-mention into discipleship, personal contact, dependence on the 1927 article, or a causal transmission chain. It does not print a reconstructed antilogism as Jin's formula.

No major public Jin claim lacks a source or a declared inferential status. As on the Tang page, several substantive blocks lack a direct claim-ID attribute even though their source mapping is reconstructible; this is included in S4-AUD-03.

### Rendering and interaction

- **Browser-confirmed:** seven accordions initialize and preserve their open state across language switching.
- **Browser-confirmed:** all eight table rows are present; no unresolved translation key appears.
- **Browser-confirmed:** Chinese/English title and `html.lang` update correctly.
- **Browser-confirmed:** no whole-page overflow at the available desktop viewport.
- **Source-confirmed:** the wide table is placed in a local horizontal-scroll wrapper rather than forcing page-level overflow.

## 10. Bilingual parity

Mechanical dictionary checks found:

- `js/research-3.js`: 118 Chinese keys and 118 English keys, with no missing counterpart;
- `js/research-4.js`: 82 Chinese keys and 82 English keys, with no missing counterpart;
- every `data-i18n` key on the two pages resolves.

Section-by-section comparison found equivalent claim strength:

- authority forms and historical bylines remain distinct in both languages;
- Tang's 1936/1938 chronology, one-way result, absent converse, Tarski/McKinsey chronology, and priority/influence distinction retain the same qualifications;
- Jin's exact names, local approval relation, bounded passage, eight-form caution, and non-causal transmission language retain the same scope;
- modern reconstructions are labeled modern in both languages;
- open questions stay open in both languages;
- Jin's English translations are identified as site translations, not published translations.

**Browser-confirmed:** an opened Tang accordion and an opened Jin accordion remain open through a language change. Theme III → Theme IV navigation also inherited the stored language preference. No bilingual claim was found to be materially stronger in one language.

## 11. Copyright and repository boundary

- No downloaded journal PDF, book scan, page image, OCR dump, source HTML capture, or cache file is tracked.
- No unexpected binary exists beyond the ten pre-existing portraits.
- `_research_cache/` and `_private_research/` are root-scoped ignored directories.
- Public links point to DOI records, publisher/institutional records, Wikimedia objects, author-hosted accepted manuscripts, and catalogue records.
- No paywall bypass, credential use, or redistribution mechanism is present.
- The pages use short quotations only where necessary; Jin's longer content is paraphrased or represented as a bounded normalized list/table with explicit source links and translation labels.
- Tang formulas and logical notation are transcribed for analysis rather than reproduced as scanned pages.
- No local filesystem path appears on either public page.

The implementation logs contained developer-specific repository-root paths and ephemeral temporary paths (represented here as `<REPO_ROOT>/...` and `<TEMP_DIR>/...`). These are not public-page leaks or source redistribution, but they violate the requested path-free/reproducible log boundary and are S4-AUD-06.

## 12. Navigation and existing-site preservation

### Integration

- Theme III links to `research-3.html`; Theme IV links to `research-4.html`.
- Both pages appear in the research navigation, and each page has a current-page indication.
- Every internal file reference and fragment checked resolves.
- No Resources/Timeline/Network placeholder link exists.
- Canonicals point to the stable page filenames; scholar-query handling is unchanged.
- Language preference persists through the new navigation.

### Mechanical preservation from `bef939af…`

| Protected area | Result |
|---|---|
| Homepage prose | Preserved; only enhancement mechanics and Theme III/IV card links changed |
| Theme I prose/program | Preserved; navigation and guarded initialization only |
| Theme II prose | Preserved; navigation and guarded initialization only |
| Five proof stages/formulas | Preserved exactly |
| Proof stepper | Preserved; browser-confirmed through Step 5 |
| Topology mnemonic | Preserved; browser-confirmed nested closure and warning |
| Symbol selector | Preserved; browser-confirmed non-default selection |
| Scholar records | Byte-identical data module |
| `CLF.html` content/program | Scholarly content preserved; Stage 3 guard only |
| README | Unchanged |
| Publication status/team text | Unchanged |
| Portraits | All ten hashes unchanged |
| KaTeX | Version remains 0.16.8 |
| Scholar IDs | Exactly the same five IDs |

Substantive changes classify as follows:

- **Authorized research additions:** the two dossiers, two pages, two page scripts, research CSS/print additions, and source links.
- **Authorized mechanical movement/integration:** Theme III/IV card and navigation links, current-page state, guarded initialization.
- **Supplied evidence:** the prior Work audit.
- **Governance/support document:** the draft Stage 4A source-and-claim specification.
- **No accidental scholarly drift:** no pre-Stage-4 paragraph or protected formula changed.

## 13. Accessibility/responsive/print/failure audit

### Semantics and normal interaction

All current fixed pages have a single meaningful `h1`, a `main` landmark, skip link and focusable skip target, labeled primary navigation, coherent section headings, footer, and language declaration. New accordion buttons expose synchronized state and panel relationships. Current-page state is not color-only. Focus styles, reduced-motion handling, forced-color rules, local formula scrolling, and long-link wrapping are present in source.

**Browser-confirmed at 1363 × 936:**

- Theme III and Theme IV navigation and language controls are reachable.
- Tang/Jin accordions operate and preserve state through language changes.
- Theme I selector and Theme II proof/topology programs remain functional.
- The Theme II proof reaches Step 5 without duplicate rendering into an already rendered root.
- The nested topology status remains a mnemonic and not a mathematical computation.
- No whole-page overflow occurred on Themes I–IV.

### Responsive evidence

The browser surface available for this audit did not expose reliable viewport resizing. Therefore 320, 375, 768, and 1024 pixel layouts were **source-confirmed, not honestly browser-confirmed**. The CSS has bounded media rules, wrapping navigation/control groups, local overflow containers for formulas and the Jin table, and breakable reference URLs. No source-level regression was found. A final narrow-width screenshot matrix remains an evidence task, not a discovered defect.

### Print

`css/print.css`:

- expands accordion panels and all proof stages;
- removes controls/navigation that have no printed purpose;
- keeps bibliography and long URLs wrap-capable;
- removes unnecessary shadows/background effects;
- retains meaningful source labels and content.

A graphical print-preview/PDF comparison was not available. Print completeness is source-confirmed.

### Failure modes

| Failure mode | Result |
|---|---|
| No JavaScript | Fixed-page long-form content and full proof remain readable; progressive controls remain hidden/disabled. Scholar directory is readable, but its language button remains inert. |
| Missing shared runtime | Research, home, and CLF page initializers return safely and preserve static content. Scholar fallback remains, with the same inert-button exception. |
| Missing page script | Static research content remains expanded/readable; no blank page. |
| Missing scholar data/renderer | Static directory has five valid links; no wrong-person fallback or blank `main`. |
| KaTeX unavailable | Raw TeX remains readable and localized fallback notice appears; page initialization is guarded. |
| Throwing KaTeX renderer | Shared renderer catches failure and retains raw notation. |
| Storage unavailable/throws | Shared language manager catches storage operations and uses a safe language default. |
| Malformed stored value | Invalid values are rejected in favor of a valid default. |
| Image failure | Scholar renderer exposes a readable error state and controls are bounded. |
| Component initialization failure | Fixed pages restore/retain expanded static content. |

The only inert-control failure is S4-AUD-04. No major accessibility, responsive, or failure-resilience defect was found.

## 14. Stage 4 log reliability

Audit target: `revision/04_stage4_tang_jin_research_pages_implementation_log.md`.

| Major log claim | Classification | Finding |
|---|---|---|
| Starting baseline is `bef939af…` | Verified | It is the direct parent/merge base. |
| Current candidate state | Partially verified | The log records implementation-time commands but does not reconcile to current committed HEAD `791301e…`. |
| Files created | Incorrect/incomplete | Omits the added prior Work audit and source-and-claim specification. |
| Files modified | Incorrect/incomplete | Omits several paths in the actual commit and relies on an internal Stage 3/Stage 4 classification that is not the committed diff. |
| Tang source inventory/page readings | Verified | Independent primary-page checks agree. |
| Tang claim count | Verified as an ID-set check | T-01–T-24 all occur; this does not prove every substantive block has an ID. |
| Jin passage count | Verified as bounded | One passage in each of the inspected 1935/1937 editions; no exhaustive all-edition claim. |
| Jin claim count | Verified as an ID-set check | J-01–J-20 all occur; same block-level limitation. |
| Nick attribution result | Verified | Direct coauthored p. 558 occurrence; no sole-Nick endorsement. |
| Copyright/cache compliance | Verified | No tracked source files or scans. |
| Preservation claims | Verified | Protected text, formulas, records, portraits, routes, and programs are preserved. |
| JavaScript syntax command | Verified/reproducible | Per-file loop is explicit and independently passed. |
| Custom validation commands | Partially verified | `/tmp` scripts and random baseline path are not committed, so a new auditor cannot rerun them as written. |
| Browser/source evidence distinction | Verified | The log does not falsely claim unavailable graphical viewport testing. |
| Claims omitted for insufficient evidence | Verified | The public pages preserve the listed exclusions. |
| Remaining issues | Incorrect/incomplete | Omits the draft-approval contradiction, block-level claim-ID gaps, scholar inert control, undefined CSS token, and non-reproducible path references. |
| Final readiness for Work audit | Verified | The implementation was auditable; this is not the same as publication approval. |

The underlying research evidence is considerably more reliable than the log's inventory/reproducibility layer.

## 15. Protected-boundary audit

- The audit did not modify the repository.
- The candidate branch, baseline, and exact commit were kept distinct; no public `main` deployment was substituted.
- `revision/CN_logicians_EML_repository_audit.md` and all prior audit reports remain present.
- No source scan, private archive, cache, portrait, or data record was altered.
- No public route or scholar ID was renamed.
- `CLF.html` and the generic Ladd-Franklin scholar record remain separate; no canonical/governance decision was smuggled into Stage 4.
- No framework, package runtime, backend, router, visualization engine, Resources page, Timeline, or Network was added.
- Tang's and Jin's pages introduce research content only in their new surfaces and mechanical links.
- The source-and-claim specification's own approval boundary was not reconciled before implementation. This is a repository-governance defect, not evidence that the independently verified public claims are fabricated.

## 16. Remaining repair register

| ID | Severity | Category | File/location | Public claim or behavior | Evidence/cause | Exact repair | Acceptance test | Blocks Stage 4 approval? |
|---|---|---|---|---|---|---|---|---|
| S4-AUD-01 | P2 | Governance/protected boundary | `revision/04_stage4_tang_jin_source_claim_spec.md:1,7–9,409–412` | Public pages exist and are linked while the governing document says `DRAFT — USER APPROVAL REQUIRED`, says it is not implementation approval, and retains `HOLD-EVIDENCE`/`HOLD-PERMISSION` rows. | The specification and implementation are committed together without a recorded user approval/reconciliation. | Do not fabricate approval. Obtain and record the user's explicit approval and row-level decisions, then reconcile the spec to the final dossier IDs/sources; otherwise withdraw the public links/pages until approval exists. | The governing document records a user-authorized implementation state; every implemented claim resolves to a publishable row or an explicit user decision; no implemented claim remains under an unreconciled hold. | Yes |
| S4-AUD-02 | P2 | Log reliability/scope | `revision/04_stage4_tang_jin_research_pages_implementation_log.md:312–336` and commit header | The log's seven-file creation list and bounded modification list are not the actual 24-path committed diff and do not identify current HEAD. | Implementation-stage categories were substituted for post-commit reconciliation. | Add a post-commit section with baseline, current HEAD, exact `git diff --name-status`, and explicit categories for supplied audits, closure changes, research files, support/governance files, and logs. | `git diff --name-status bef939af10582d17dff5de234b1624d5aec08793 791301e5737b707893fc0f0356ee6ab7853febfe` matches the documented inventory exactly. | Yes |
| S4-AUD-03 | P2 | Claim traceability | `research-3.html:120–121,186,274,345`; `research-4.html:71–73,135,181`; log §§12/22 | Several substantive notes/translations/syntheses are source-cited but lack their own `data-claim-id`; the log only proves that the unique ID set is complete. | ID-set equality is weaker than block-level public-claim coverage. | Attach existing dossier IDs to every substantive block (multiple IDs where needed), or add a checked paragraph-to-ID map; do not create or strengthen research claims. | A parser enumerates every substantive paragraph/table/caption and reports at least one valid dossier ID; manual audit finds no orphan public claim. | Yes |
| S4-AUD-04 | P2 | Accessibility/progressive enhancement | `scholar.html:20–24`, especially `#lang-toggle` | With JavaScript/shared runtime/renderer missing, the static directory is readable but the visible focusable EN button does nothing. | Unlike fixed pages, the scholar toggle is not gated until successful initialization. | Make the toggle non-focusable/hidden or disabled in static HTML and reveal/enable it only after shared and scholar initialization succeeds; preserve the five-link static directory. | Test no JS, missing `script.js`, missing `scholars-data.js`, and missing `scholar-page.js`: five links remain, no blank/wrong profile appears, and no inert control is in the tab order; normal bilingual behavior is unchanged. | Yes |
| S4-AUD-05 | P2 | CSS/local visual defect | `css/research.css:401–405` | Jin passage labels/site-translation captions do not receive the intended muted color. | `var(--color-text-muted)` is undefined; the design token is `--color-muted`. | Replace the undefined reference with the existing muted-text token (or define one centrally if deliberately distinct). | Computed color is nonempty and meets contrast requirements in normal/forced-color modes; `rg 'color-text-muted'` returns no unresolved use. | No |
| S4-AUD-06 | P2 | Reproducibility/path hygiene | Stage 2 log `:234–239`; Stage 3 log `:15,323,331–338`; Stage 4 log `:371–378` | Audited logs contained developer-specific root paths, ephemeral checker paths, and a random temporary baseline directory. | Validation helpers were not committed or rewritten as neutral reproducible commands. | Remove developer-specific absolute paths; use repository-relative commands and `<TEMP_DIR>` placeholders. Commit bounded checker scripts under a support/test directory or describe equivalent self-contained commands. | A fresh clone can rerun every claimed check; the path-hygiene search returns only documented neutral placeholders, never a username or random directory. | No |

No P0, P1, or P3 repair is required.

## 17. Readiness for Stage 4 publication

The candidate is scholarly and technically close to publication-ready. Primary evidence supports the central Tang and Jin claims, qualifications are materially complete, bilingual parity is good, protected content is preserved, and no copyright/private-source boundary was crossed.

Publication approval should wait only for the bounded closure register:

1. reconcile actual user authorization and row-level source governance;
2. reconcile the implementation log to the committed diff;
3. finish block-level claim traceability;
4. close the scholar no-script inert-control case;
5. correct the muted-token typo and reproducibility/path hygiene.

The first four are approval gates. None requires a new literature review or a rewrite of either research page. A narrow-width and print-preview browser matrix should also be captured as closure evidence because those graphical modes were not available in this audit, but no defect is currently indicated by source or desktop behavior.

## 18. Suggested next Codex task

Run one read-only-preserving, locally controlled Stage 4 closure task after explicit user authorization: reconcile the Stage 4A approval/row decisions and committed log inventory; add existing claim IDs to the orphan substantive blocks; gate the scholar language toggle; correct the muted CSS token; replace host-specific log paths with reproducible commands; then rerun per-file syntax, claim/source mapping, no-JavaScript dependency failures, 320/375/768/1024/desktop bilingual layouts, and print preview. Do not add research claims, sources, pages, portraits, or routes.
