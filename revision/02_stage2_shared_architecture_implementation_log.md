# Stage 2 Shared Architecture — Unified Implementation Log

## 1. Stage objective

Stage 2 reduced duplicated presentation, language-state, accordion, mathematics, scholar-data, and page-behavior implementations while preserving the post-Stage-1 site’s public routes, scholarly content, formulas, visual values, and interactive contracts. The result remains a GitHub Pages-compatible static site using HTML, CSS, and vanilla JavaScript, with no framework, backend, bundler, template engine, client-side router, or new runtime dependency.

## 2. Starting candidate state

- Branch: `controlled-modernization`.
- Candidate `HEAD`: `8b505d46ae303fd34eb89a1104d7b1fa2d01a978` (`refine page`, 2026-07-26T14:38:06+08:00).
- Stage 2 began after the four Stage 1 closure repairs were present as uncommitted working-tree changes: `AGENTS.md`, `research-2.html`, `script.js`, and `revision/01_stage1_p1_repairs_implementation_log.md` were modified, and `revision/CN_logicians_EML_repository_audit.md:Zone.Identifier` was deleted.
- `revision/02_stage1_p1_repairs_work_reaudit.md` and its untracked `Zone.Identifier` sidecar were supplied Work Max inputs. Stage 2 read and preserved both; neither is part of the committed candidate or a Stage 2-created file.
- The audit Markdown began Stage 2 at SHA-256 `180cb9b9f5c3cbc7b0e9ddd6936d0bbbcaf83c13836f6f91c6e078ea67b181e7`.
- Baseline hashes were captured before extraction for the page-local scripts, homepage translations, scholar records, the 23 proof-formula fragments, README, shared stylesheet, audit, and all ten portrait binaries.
- No Git write operation was performed.

## 3. Stage 1 closure repairs confirmed

- **RA-01:** `revision/CN_logicians_EML_repository_audit.md:Zone.Identifier` remains deleted. The audit Markdown remains present and retains SHA-256 `180cb9b9f5c3cbc7b0e9ddd6936d0bbbcaf83c13836f6f91c6e078ea67b181e7`.
- **RA-02:** `AGENTS.md` points to `revision/CN_logicians_EML_repository_audit.md`. The obsolete path is absent from operative instructions. Repository search finds it only in two preserved documentary statements: the Stage 1 log says the alias is not present, and the Work Max input records the former defect.
- **RA-03:** the Stage 1 log distinguishes website implementation files, repository-support files, the audit, the removed sidecar, implementation-time state, and the committed candidate. Its `git diff --check` statements name the actual unstaged-working-tree scope rather than a base-to-candidate range.
- **RA-04:** notice presentation is scoped to `#math-fallback`; the root `<html>` element receives no notice margin, color, or other notice styling. The ordinary renderer, missing-renderer fallback, throwing-renderer fallback, localized notice, readable raw TeX, initial render, and changed-root render paths all passed the Stage 2 behavior harness.

## 4. Architecture before Stage 2

- `style.css` held shared Stage 1 rules, while both research pages retained page style blocks and the two profile pages retained independent near-duplicate full style blocks.
- `script.js` combined the shared Stage 1 utilities with homepage translations and homepage initialization.
- Theme I, Theme II, the generic scholar route, and `CLF.html` each embedded their behavior and bilingual data in inline scripts.
- `scholar.html` combined five records, routing, profile rendering, portrait behavior, and localized interface text in one page.
- The current semantic navigation and footer markup was static and repeated, which gave the site a useful no-JavaScript shell.

## 5. Architecture after Stage 2

```text
style.css
css/
  research.css
  scholar.css
script.js
js/
  home.js
  research-1.js
  research-2.js
  scholars-data.js
  scholar-page.js
  clf.js
```

- `style.css` remains the compatibility/shared entry and is now loaded by all five current HTML pages.
- `css/research.css` holds the shared research-page link/reference styles plus the genuinely page-specific Theme I selector and Theme II proof/topology styles.
- `css/scholar.css` holds the common generic-scholar/CLF profile presentation and the generic scholar’s portrait/directory controls.
- `script.js` is the single shared language-state, accordion, and root-scoped mathematics runtime.
- Each page loads a clearly named page script; scholar records and scholar rendering are separate.
- Navigation and footer markup remains semantic static HTML. All local references are relative and GitHub Pages subpath-safe.

## 6. Files created

- `css/research.css`
- `css/scholar.css`
- `js/home.js`
- `js/research-1.js`
- `js/research-2.js`
- `js/scholars-data.js`
- `js/scholar-page.js`
- `js/clf.js`
- `revision/02_stage2_shared_architecture_implementation_log.md`

The temporary closure harnesses were kept under `/tmp` and were not added to the repository.

## 7. Files modified

Stage 2 modified:

- `index.html`
- `research-1.html`
- `research-2.html`
- `scholar.html`
- `CLF.html`
- `script.js`

The modifications are mechanical architecture changes: stylesheet/script references, page-scoping body classes, removal of extracted inline blocks, and an updated non-visible shared-runtime comment. `research-2.html` and `script.js` already contained uncommitted Stage 1 closure changes at the start; Stage 2 preserved those repairs while extracting the page code.

`AGENTS.md` and `revision/01_stage1_p1_repairs_implementation_log.md` remain modified relative to `HEAD` only because of the pre-existing Stage 1 closure work; Stage 2 did not edit them.

## 8. Files deleted

Stage 2 deleted no file. The only deletion in the final working tree is the Stage 1 RA-01 deletion of `revision/CN_logicians_EML_repository_audit.md:Zone.Identifier`.

## 9. Shared CSS decisions

- Retained `style.css` unchanged, including current tokens, body/typography, navigation, language control, focus, container/card, accordion, button, formula overflow, footer, responsive, and reduced-motion rules.
- Moved the two research style blocks into `css/research.css` and deduplicated their shared scholar-link and reference-target rules without changing declaration values.
- Replaced the two near-duplicate profile style blocks with scoped rules in `css/scholar.css`; the profile-specific secondary colors remain `#c0392b` for the generic scholar page and `#16a085` for `CLF.html`.
- Scoped profile styles prevent leakage to other routes. Explicit profile-nav resets preserve the formerly non-sticky, non-wrapping profile navigation after those pages began loading `style.css`.
- Retained one-off, genuinely page-specific inline declarations inside reviewed Theme I/Theme II content and proof markup. Moving those declarations would have enlarged the protected proof/content diff without removing a shared cross-page implementation.
- Source inspection found no new `100vw`, fixed-position layout, or fixed/minimum width of 400 px or more. Existing local overflow containment and narrow-width rules remain unchanged.

## 10. Shared language-state decisions

- `script.js` remains the only language-state manager.
- Storage key remains `cnlogic.language`; accepted stored values remain `zh` and `en`.
- Chinese continues to set `html.lang` to `zh-Hans`; English continues to set it to `en`.
- Title updates, language-control text/state, persistence, query preference, and storage read/write failure handling remain shared.
- Homepage strings moved to `js/home.js`; Theme I, Theme II, and CLF strings moved mechanically into their page-local scripts; scholar prose remains in the dedicated local scholar-data module.
- Long page-specific scholarly dictionaries were not centralized into one executable site-wide object. Their exact page-local movement keeps source review bounded.
- Language changes preserve open accordions, Theme I symbol choice, proof current/show-all state, topology state, and scholar portrait index.

## 11. Shared accordion implementation

- Both Theme I and Theme II use `CNLogic.initializeAccordions` from `script.js`.
- Existing accordion and panel IDs, `aria-controls`, region labeling, initial post-initialization visibility, and section order remain unchanged.
- State is synchronized through `aria-expanded`, the active class, and `hidden`.
- Native `button type="button"` controls preserve keyboard activation and visible focus.
- Static source retains readable panel content before JavaScript initializes.

## 12. KaTeX lifecycle extraction

- The shared `CNLogic.renderMath` lifecycle remains in `script.js`; Theme II orchestration moved unchanged to `js/research-2.js`.
- The pinned KaTeX 0.16.8 stylesheet, runtime, and auto-render CDN URLs and delivery method are unchanged.
- One initial Theme II root render remains attached to the existing DOM-ready path.
- Translation, topology updates, and first proof-step reveal render only their changed roots.
- Rendered roots retain the existing marker, preventing repeated rendering of generated KaTeX.
- Missing or throwing renderers expose the localized `#math-fallback` notice and retain readable raw TeX; rendering exceptions do not escape.
- Proof-step first-reveal behavior and ignored classes remain unchanged.

## 13. Scholar-data extraction

- The exact five-record object moved from `scholar.html` to `js/scholars-data.js`.
- It is exposed synchronously as the frozen local `window.CNLogicScholars` object; no fetch, module server, or asynchronous loading path was introduced.
- IDs remain, in order: `shen-yuting`, `shen-youqian`, `tang-zaozhen`, `jin-yuelin`, and `ladd-franklin`.
- Authority names, dates, roles, biographies, contribution text, publication descriptions/status wording, portrait paths/order, and bilingual fields are semantically identical to the pre-Stage-2 records.
- The closure schema check verifies both language records, exactly two dense image entries per scholar, dense nonempty publication arrays, and all ten existing portrait paths.
- Missing ID still produces the five-entry directory; unknown and encoded-unknown IDs still produce the not-found state and never substitute a person.

## 14. Page-specific JavaScript extraction

- `js/home.js`: homepage translation data and initialization.
- `js/research-1.js`: Theme I translations and the existing Ladd-Franklin symbol selector.
- `js/research-2.js`: Theme II translations, proof stepper, topology mnemonic, and page-level KaTeX orchestration.
- `js/scholar-page.js`: validated-route rendering, directory/not-found states, portrait controls, error state, and scholar-page language updates.
- `js/clf.js`: standalone CLF bilingual rendering.
- No inline event handler was introduced. All extracted page scripts passed `node --check`.
- Theme I, Theme II, and CLF extracted scripts match their pre-Stage-2 inline sources after mechanical de-indentation and line-end whitespace normalization. The normalization removes only inherited trailing spaces.

## 15. Compatibility and no-JavaScript decisions

- All runtime source remains plain non-module JavaScript loaded in deterministic order at the end of each page; this works on GitHub Pages and ordinary local static servers without a build.
- No absolute-root local URL, fetch, client-side route, or generated navigation was added.
- Homepage, research essays, CLF content, static navigation, and static footers remain readable without JavaScript.
- Both research pages retain their complete source content; accordion panels are not source-hidden.
- Theme II keeps all five proof stages visible in source, with proof controls hidden until successful initialization and the existing `noscript` notice retained.
- The scholar page retains its five-link bilingual `noscript` directory.
- `CLF.html` remains a useful standalone route with unchanged wording. It was not redirected or canonicalized because this stage explicitly protects its unique visible content.

## 16. Content-preservation checks

- Normalized visible text, excluding extracted script/style blocks, matches the pre-Stage-2 candidate for `index.html`, `research-1.html`, `research-2.html`, `scholar.html`, and `CLF.html`.
- The homepage translation object matches the pre-Stage-2 object byte-for-byte.
- The scholar-record object matches the pre-Stage-2 object semantically after whitespace-only de-indentation.
- Theme I, Theme II, and CLF scripts each match the extracted pre-Stage-2 inline script after normalizing line-end whitespace. Theme I also retains its exact captured SHA-256 `2a6b9878e716c409bc95e8c139cabc1385cd181422033b35401e199c27afe1a3`; Theme II and CLF differ from their raw captured hashes only because inherited trailing spaces were removed from the new source files.
- The 23 five-stage proof formula fragments retain the captured JSON-sequence SHA-256 `9e4946761554a05789ebedd36ebc99d8b2412f030cf08df91831c5fa0d7a18fa`.
- Homepage prose/team text, both research essays, scholar biographies/contribution text/publications, CLF prose, README claims, and all formulas therefore remain unchanged in substance.
- `README.md` retains SHA-256 `38db3a66b82762a3bf253942df4cb174525d6a756eea4d65ada91baed328aea9`; `style.css` retains SHA-256 `f53e0b50c2295da73d8155a073d51f7b985d2ab8bedf2957c3da45090a78f19`.
- The audit and all ten portrait binaries match `HEAD`; the audit’s before/after hash is identical.
- Unavoidable markup movement is limited to replacing inline style/script blocks with local `<link>`/`<script>` references and adding page-scoping body classes.

## 17. Route and behavior matrix

| Route/state | Static-server result | Behavior closure result |
|---|---:|---|
| `/`, `/index.html` | 200 | Two-way language, title/lang/control state, storage failure, persistence |
| `/research-1.html` | 200 | Four accordions, symbol choice, two-way language, component state |
| `/research-2.html` | 200 | Six accordions, proof controls/state/focus, topology controls/reset, math lifecycle/fallback |
| `/CLF.html` | 200 | Two-way language, title/lang/control state, persistence |
| `scholar.html?id=shen-yuting` | 200 | Correct record and both portraits |
| `scholar.html?id=shen-youqian` | 200 | Correct record and both portraits |
| `scholar.html?id=tang-zaozhen` | 200 | Correct record and both portraits |
| `scholar.html?id=jin-yuelin` | 200 | Correct record and both portraits |
| `scholar.html?id=ladd-franklin` | 200 | Correct record and both portraits |
| `scholar.html` | 200 | Five-entry directory; no substituted person |
| `scholar.html?id=unknown` | 200 | Not-found state and directory; no substituted person |
| `scholar.html?id=%3Cscript%3E` | 200 | Encoded unknown remains a safe not-found state |

Cross-page Chinese → English → Chinese persistence, `html.lang`, titles, accordion state, proof language-state preservation, portrait state, and the full page-specific control matrix passed in the VM DOM harness. Local server results verify route/source delivery independently of the state harness.

## 18. Tests and commands actually run

- Required-document/source inspection with `sed`, `rg`, `find`, `wc`, `git show`, and `sha256sum`.
- JavaScript syntax: `node --check script.js` and `node --check js/*.js`.
- CSS delimiter/source validation: `node /tmp/stage2_css_check.js`.
- HTML/local-reference validation: `python3 /tmp/stage2_structural_check.py`.
- Translation/data validation: `node /tmp/stage2_translation_check.js`.
- Static and trusted-string links: the structural checker plus `node /tmp/stage2_trusted_link_check.js`.
- Content comparison: normalized visible-text `cmp` checks against `HEAD`, object extraction/canonical comparison, captured script SHA-256 checks, and `node /tmp/stage2_proof_hash.js`.
- Behavior and route-state simulation: `node /tmp/stage2_behavior_check.js`.
- KaTeX source inspection with `rg`; normal renderer instrumentation, missing renderer, and throwing renderer were also exercised by the behavior harness.
- Local delivery: `python3 -m http.server 8124`, a `curl` loop for the homepage, both research routes, CLF, all five scholar IDs, missing ID, and unknown ID, plus a separate encoded-unknown request.
- Responsive/overflow source inspection with `rg` and unchanged `style.css` hash verification.
- Read-only Git inspection: `git branch --show-current`, `git rev-parse HEAD`, `git log -1`, `git status --short`, `git diff --name-status`, `git diff --stat`, `git diff --numstat -- portraits`, `git ls-files --others --exclude-standard`, `git diff --quiet`, and `git diff --check`.
- New-file whitespace inspection used `git diff --no-index --check /dev/null <file>` per Stage 2-created file because ordinary `git diff --check` does not include untracked files.

No package was installed.

## 19. Test results

- Seven local JavaScript files passed syntax checking.
- All three stylesheets passed balanced block/comment/string checks.
- Five HTML pages passed duplicate-ID, button-type, local asset/script/style, fragment, `_blank` relation, inline-handler/block, script-order, excluded-route, and subpath-safety checks.
- Thirty-three translated anchors plus the encoded scholar-directory route passed local/fragment and `_blank` checks.
- All five bilingual page/UI dictionaries passed duplicate-key and Chinese/English key-parity checks.
- Scholar validation passed for five exact IDs, ten dense bilingual records, ten portrait paths, and dense nonempty publication arrays.
- The complete VM behavior matrix passed, including storage failure, all interactive programs, no-JavaScript proof source, initial/changed-root/nonduplicate mathematics rendering, localized unavailable-KaTeX behavior, and caught renderer exceptions.
- Thirteen requested static-server route forms returned HTTP 200.
- Content comparisons and protected hashes passed.
- No excluded/placeholder research page exists.
- No portrait path or binary changed; `git diff --numstat -- portraits` is empty.
- The final working-tree scope contains only the supplied Stage 1 inputs/closure changes and Stage 2 allowlisted paths.
- `git diff --check` with no ref/range arguments passed for the unstaged tracked working-tree diff against the index at `HEAD` `8b505d46ae303fd34eb89a1104d7b1fa2d01a978`. It was not a base-to-candidate range check and does not include untracked files.
- Per-file `git diff --no-index --check` produced no whitespace diagnostics for the untracked Stage 2-created source/log files.

## 20. Checks unavailable and limitations

- No Chromium, Chrome, Firefox, Playwright, Puppeteer, or jsdom executable/package is installed locally. A real browser pixel comparison, accessibility-tree/screen-reader pass, and real keyboard-event dispatch were therefore unavailable.
- Narrow widths and whole-page overflow were checked from the unchanged responsive source policies and extracted CSS, not with browser viewport screenshots.
- KaTeX’s ordinary call path was instrumented with the expected renderer API and its pinned source URLs were source-checked. The external CDN was not used as a source of replacement content, and live network rendering was not required for this architecture-only stage.
- GitHub Pages production deployment was not mutated or live-tested. Local relative-path checks and the ordinary static server cover the repository’s subpath-safe delivery contract.
- The closure harnesses are temporary and dependency-free rather than a new permanent lint/test package.

## 21. Deviations from the intended scope

- The suggested architecture’s separate `language.js`, `accordion.js`, and `math.js` files were not created. The existing compact `script.js` already provides exactly one implementation of all three concerns, and keeping that shared runtime together avoids empty or overly granular modules.
- Long reviewed page translations remain page-local JavaScript rather than being centralized. This follows the task’s reviewability constraint and preserves exact content.
- One-off page/proof inline presentation remains where it is genuinely page-specific; shared and repeated page-level style blocks were extracted.
- Static navigation/footer HTML remains repeated by design for no-JavaScript compatibility.
- No CLF content migration, redirect, or canonicalization was performed because exact visible wording and route behavior were protected in this stage.

## 22. Protected scholarly and visual material left unchanged

- Homepage, Theme I, Theme II, scholar, team, README, and CLF scholarly prose.
- Chinese and English wording, headings, section order, publication descriptions/status labels, dates, names, IDs, references, citations, and route filenames.
- All five proof stages, 23 proof formula fragments, formal notation, proof-stepper design, and topology mnemonic behavior.
- Colors, typography, spacing values, cards, page widths, navigation/button/portrait/proof/topology presentation, footer wording, and current responsive policies.
- All ten portrait files, their filenames, paths, ordering, and hashes.
- The audit Markdown and both supplied Work Max input files.

## 23. Deferred original-research content work

Stage 2 did not create a Tang Tsao-Chen/Tang Zaozhen research page or a Jin Yuelin research page. It also did not create `research-3.html`, `research-4.html`, or any placeholder route. Those pages require a later user-directed content stage using supplied research notes and designated sources; this architecture stage did not browse for, replace, or infer that content.

## 24. Remaining known issues

- Browser-rendered visual parity, real narrow-viewport overflow, screen-reader output, and production Pages behavior remain to be confirmed in an environment with a browser/deployment surface.
- KaTeX remains an externally hosted pinned 0.16.8 dependency without vendoring or SRI because changing its delivery was explicitly excluded.
- `CLF.html` and the generic Ladd-Franklin record remain separate editable content surfaces; resolving their content parity/canonical relationship requires a later content-authorized decision.
- Portrait source/rights metadata and other audit-deferred provenance/licensing work remain unresolved and were outside this architecture stage.
- No blocker prevents Work Max from re-auditing the Stage 2 candidate.

## 25. Final readiness verdict for Work Max

`READY FOR WORK MAX STAGE 2 RE-AUDIT WITH DECLARED LIMITATIONS`
