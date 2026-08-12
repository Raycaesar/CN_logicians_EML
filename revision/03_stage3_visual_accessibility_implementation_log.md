# Stage 3 Visual and Accessibility Modernization — Unified Implementation Log

## 1. Stage objective

Stage 3 established a restrained bilingual academic visual system, a reliable responsive page shell, mechanical semantic and metadata improvements, accessible focus and control presentation, resilient formula/proof layout, and a print stylesheet. The work preserves the site as static HTML, CSS, and vanilla JavaScript for GitHub Pages.

Stage 3 did not revise historical or logical claims, change the research section order, alter any proof formula or proof text, redesign the Theme I selector/proof stepper/topology mnemonic, change portrait behavior or binaries, add a framework or build tool, create new research pages, or resolve the two Ladd-Franklin content surfaces.

## 2. Starting branch and commit

- Branch: `controlled-modernization`.
- Starting `HEAD`: `3a9c35f1e207f56cf18bf2f58e5cbb374a69a57f`.
- Stage 1 parent of that candidate: `8b505d46ae303fd34eb89a1104d7b1fa2d01a978`.
- Stage 3 began on the current working tree after the bounded Stage 2 closure repairs had been applied but not staged or committed.
- The pre-Stage-3 working-tree HTML, CSS, JavaScript, audit inputs, and protected hashes were copied to `<TEMP_DIR>/cnlogic-stage3-baseline` for local comparison.
- No future commit identifier was recorded or inferred at implementation time; the later audited candidate is reconciled in Section 30 without fabricating a subsequent repair-commit identifier.
- No Git write operation was performed.

## 3. Stage 2 closure repairs confirmed

- **S2-01:** the filesystem scan excluding `.git` finds zero paths ending in `:Zone.Identifier`. The root `.gitignore` contains only `*:Zone.Identifier`, and `git check-ignore --no-index` confirms the rule. The legitimate audit Markdown files remain present with unchanged hashes.
- **Implementation-time S2-01 index limitation:** before the later candidate commit, the deleted Work-report sidecar remained listed once by `git ls-files` because its deletion was intentionally unstaged under the task’s Git restrictions. The file was absent from the working tree; Section 30 records the later committed state.
- **S2-02:** `revision/02_stage2_shared_architecture_implementation_log.md` distinguishes the Stage 1 candidate, implementation-time state, Work-reviewed Stage 2 candidate, supplied audit material, Codex-authored source, and working-tree versus branch-range checks.
- **S2-03:** `css/scholar.css` contains no `position: static`, `flex-wrap: nowrap`, or `gap: normal` profile-navigation reset. Profile and CLF navigation inherit shared sticky/wrapping behavior.
- **S2-04:** the ordinary scholar HTML retains the bilingual five-link directory/failure state. The VM matrix confirms readable fallback for missing `script.js`, `js/scholars-data.js`, `js/scholar-page.js`, and a missing required DOM root.
- **S2-05:** repository source search finds none of `p_4_key_steps` or `p_4_step1` through `p_4_step5`; the static proof and live proof controls remain intact.
- **S2-06:** remains explicitly deferred. Neither Ladd-Franklin surface was merged, redirected, deleted, designated as the other’s canonical content source, or rewritten.

## 4. Protected content and programs

The following remained protected throughout Stage 3:

- homepage, Theme I, Theme II, scholar, team, publication, README, and CLF substantive wording;
- all historical and logical claims and their epistemic qualifications;
- the five-stage proof text, formulas, source order, and attribution;
- Theme I selector behavior and selected-state persistence;
- proof-stepper behavior, focus movement, and show-all/reset design;
- topology mnemonic expression/state behavior;
- portrait order, paths, controls, alt/caption behavior, and binaries;
- five scholar IDs and all public route filenames;
- bilingual dictionaries and scholar data;
- shared Stage 2 runtime architecture and KaTeX 0.16.8 delivery.

The sole Stage 3 JavaScript change is isolated scholar-route metadata management after successful rendering. The existing scholar routing, directory, biography, publication, portrait, language, and failure functions remain source-identical to the pre-Stage-3 working-tree baseline.

## 5. Stage 3A visual-system work

- Rationalized shared color, type, spacing, width, radius, shadow, and focus values in `style.css`.
- Preserved the project’s navy/ink, warm paper, muted red, and blue-link identity.
- Replaced heavy or inconsistent surface treatment with restrained borders, small radii, and one low-contrast resting shadow.
- Kept cards only where the existing homepage and profile information structures already use them.
- Preserved static navigation/footer markup and avoided a hamburger menu.
- Retained the 900 px research container, 800 px profile container, and 250 × 333 reserved portrait frame as compatibility bounds while applying a 72-character paragraph measure.
- Normalized research and scholar component presentation through their existing shared stylesheets.
- Introduced no gradient, glass effect, decorative animation, dark mode, arbitrary multicolor theme, or oversized marketing heading.

## 6. Stage 3B semantic and accessibility work

- Every current page now has one meaningful content `h1`.
- Heading levels progress coherently without a skipped source level.
- Every page has one labeled navigation landmark, one identified `main`, and one footer.
- Initial document language is `zh-Hans`; the shared runtime continues switching to `en` and back.
- Each page has a first-focusable bilingual skip link targeting its actual `main` ID.
- Main targets are programmatically focusable and receive a visible focus outline.
- Index and research navigation have mechanical `aria-current` page/location indication; profile navigation contains only a back link, so no false current-route link was added.
- Existing native buttons, relationships, state attributes, and restrained live regions were retained.
- External links retain `noopener noreferrer` and now receive a visible external-link cue.
- Theme II formula/proof scroll roots are keyboard focusable and associated with their step headings where applicable.
- Forced-colors handling preserves borders, current/selected state outlines, and topology shape distinctions.

## 7. Responsive layout changes

Responsive source and constraint checks cover approximately 320, 375, 768, 1024, and desktop widths:

| Width | Source-level closure |
|---|---|
| 320 px | 12 px gutter, one-column card grid, wrapping nav/controls, 250 px portrait within available width, locally scrolling proof/formula roots |
| 375 px | one-column cards where required, wrapping navigation and proof/topology/portrait controls, no fixed minimum wider than the content box |
| 768 px | navigation moves to a full-width wrapped link row, sticky-anchor offset increases, grids and widgets shrink through `min-width: 0` |
| 1024 px | shell remains bounded by 72 rem; research/profile measures remain 900/800 px or narrower |
| Desktop | shell maxes at 72 rem, research at 56.25 rem, profile at 50 rem; text measure remains bounded |

The CSS contains no `100vw` layout, fixed minimum width above 320 px, or page-level horizontal clipping rule. Formulae, proof lines, long bibliography entries, URLs, cards, widgets, and portrait controls have local shrink/wrap/scroll policies.

Actual browser viewport emulation was unavailable; these are source/constraint results, not claimed screenshots or computed browser measurements.

## 8. Typography and color decisions

- UI/navigation: system-first sans stack using `system-ui` and bilingual local fallbacks.
- Long-form scholarship: system-first serif stack with CJK serif fallbacks.
- Monospaced proof source: local system monospace stack.
- Body size remains 16 px equivalent, with line height increased from 1.6 to 1.72 for long-form reading.
- Page titles are capped at 2.25 rem; there is no all-caps or oversized landing-page treatment.
- Primary tested contrast ratios:

| Pair | Ratio |
|---|---:|
| Ink / paper | 13.50:1 |
| Muted text / paper | 5.66:1 |
| White / navy navigation | 11.48:1 |
| Accent red / paper | 6.27:1 |
| Accent red / white | 6.77:1 |
| Link blue / paper | 6.42:1 |
| Link blue / white | 6.94:1 |
| Focus blue / paper | 5.54:1 |
| CLF green / white | 5.67:1 |
| Disabled text / muted surface | 5.27:1 |
| Proof selected state / white | 7.74:1 |
| Topology label / shape | 6.90:1 |

Additional source-checked ratios include navigation hover at 8.17:1, link hover at 8.79:1, proof green at 6.73:1, math failure text at 8.74:1, and portrait error text at 8.54:1.

## 9. Navigation and focus behavior

- Shared navigation remains `position: sticky`, with wrapping enabled.
- Profile navigation retains its 900 px maximum width and now inherits the shared sticky/wrap/gap policy repaired during Stage 2 closure.
- All navigation links and language controls have a minimum 44 px-equivalent target height.
- Focus uses a 3 px outline; navigation focus switches to white for contrast on navy.
- Current page/location is represented by underline plus an inset marker, not color alone.
- Skip links are visually hidden off-canvas only until focused and are not clipped by the navigation.
- Shared `scroll-padding-top` and per-ID `scroll-margin-top` account for sticky navigation; the offset increases at the wrapped-navigation breakpoint.
- Reduced-motion mode removes nonessential transitions.

## 10. Research-component presentation

- Accordion controls use restrained paper surfaces, borders, and explicit plus/minus indicators while retaining native button and `aria-expanded` behavior.
- The Theme I selector retains four existing symbols and current logic, with a check mark and inset marker added to the selected visual state.
- Source/reference links use accessible link/accent colors and retain their existing destinations and relationship semantics.
- Reference blocks use one shared restrained panel presentation and hanging list indentation.
- The topology mnemonic uses the existing shape, scale, dashed/double borders, and status text while reducing unrelated accent colors to navy and neutral blue.
- Slides and source callouts retain their existing wording, links, and placement.
- Research hypotheses remain textually and visually within their existing qualified context; no success/result badge or stronger status treatment was added.

## 11. Scholar/profile presentation

- Profile title, dates, role, biography, contribution, publication, directory, not-found, and failure structures remain in the same order.
- The portrait frame remains 250 × 333 with a 3:4 reservation and `object-fit: contain`.
- Existing intrinsic `width`, `height`, `decoding="async"`, person-specific dynamic alt text, localized caption/index, and failure announcement remain.
- The initially visible principal image is not lazy-loaded.
- Portrait controls meet the 44 px-equivalent target size and are grouped with a bilingual accessible label.
- Directory, not-found, and dependency-failure panels use the same restrained profile surface without becoming a blank main area.
- `CLF.html` and `scholar.html?id=ladd-franklin` remain separate visible content surfaces.

## 12. Formula and proof resilience

- `.math-scroll`, `.proof-lines`, generated `.katex-display`, and `pre` remain locally horizontally scrollable on screen.
- Formula/proof scroll roots that require keyboard scrolling have `tabindex="0"` and visible focus.
- Proof lines retain monospace presentation and do not force page-level overflow.
- Bibliographic items and long links wrap anywhere without changing the reference text.
- Print CSS exposes every accordion panel and every proof stage, including states hidden by successful JavaScript initialization.
- The normalized proof text matches the pre-Stage-3 working-tree baseline.
- The ordered proof formula sequence matches the baseline and has SHA-256 `7edf6ca0f4fd4f4114456ffab03642351db2f2970f284774c0b2c3e7ef1d3999`.
- KaTeX 0.16.8 URLs, raw TeX, render lifecycle, and missing/throwing-renderer fallbacks are unchanged.

## 13. Print behavior

Created `css/print.css`, linked with `media="print"` from all five pages.

The stylesheet:

- removes sticky navigation, language, proof-stepper, topology, and portrait controls that have no printed function;
- preserves page/project identity and footer;
- expands all accordion panels and proof steps;
- removes dark backgrounds and nonessential shadows;
- retains source/reference links and prints external URL destinations;
- makes proof and formula roots visible rather than clipped;
- uses break-avoidance for cards, profile blocks, figures, bibliography items, and proof steps where practical;
- preserves portrait captions and the currently rendered language state.

No PDF was generated. A graphical print-preview inspection was unavailable.

## 14. Metadata changes

- Added approved-wording description metadata to all five pages.
- Added Open Graph title, description, type, URL where fixed, and site name without inventing a social-preview image or new claim.
- Added fixed self-canonical URLs for the homepage, both research pages, and `CLF.html`.
- The query-routed scholar page has no static canonical that would collapse all profiles.
- After successful scholar route rendering:
  - each valid scholar ID receives its own encoded query canonical and matching Open Graph URL;
  - the missing-ID directory receives the generic `scholar.html` canonical;
  - unknown and encoded-unknown IDs receive no canonical and no Open Graph URL;
  - title, description, and Open Graph type follow the rendered route/language.
- `CLF.html` self-canonicalizes only to `CLF.html`; the generic Ladd-Franklin query self-canonicalizes only to its exact query URL. Neither is designated as the canonical content source for the other.

## 15. Reduced-motion and failure behavior

- `prefers-reduced-motion: reduce` disables nonessential transitions and animation duration.
- No essential state or information depends on animation.
- Forced-colors mode preserves borders and explicit selected/current indicators.
- The existing scholar static directory remains visible until runtime, data, roots, and intended route rendering all succeed.
- Missing `script.js`, `js/scholars-data.js`, or `js/scholar-page.js` leaves a bilingual five-link directory.
- Missing or throwing KaTeX leaves readable raw TeX and a localized notice.
- Portrait failure exposes localized text and leaves previous/next controls available.
- Unavailable and malformed storage fall back safely while language switching remains usable.
- A simulated missing proof control restores all five proof stages, hides unusable navigation, and shows the proof fallback notice.
- Static no-JavaScript source retains navigation, research prose, all proof stages, CLF content, and the scholar directory.

## 16. Files created

Stage 3 created:

- `css/print.css`
- `revision/03_stage3_visual_accessibility_implementation_log.md`

The root `.gitignore` predates the Stage 3 baseline and belongs to the Stage 2 closure repair, not Stage 3.

## 17. Files modified

Stage 3 modified:

- `style.css`
- `css/research.css`
- `css/scholar.css`
- `index.html`
- `research-1.html`
- `research-2.html`
- `scholar.html`
- `CLF.html`
- `js/scholar-page.js` — query-specific metadata only

At implementation time, `js/research-2.js` and `revision/02_stage2_shared_architecture_implementation_log.md` were modified in the overall working tree by the pre-Stage-3 Stage 2 closure repairs; Stage 3 did not change them.

## 18. Files deleted

Stage 3 deleted no file.

The only deletion in the overall pre-commit working tree was the pre-Stage-3 S2-01 deletion:

- `revision/02_stage1_p1_repairs_work_reaudit.md:Zone.Identifier`

No legitimate source, audit, research, or portrait file was deleted.

### Historical combined working-tree scope before the candidate commit

Historical tracked modifications:

- `CLF.html`
- `css/research.css`
- `css/scholar.css`
- `index.html`
- `js/research-2.js` — Stage 2 closure only
- `js/scholar-page.js`
- `research-1.html`
- `research-2.html`
- `revision/02_stage2_shared_architecture_implementation_log.md` — Stage 2 closure only
- `scholar.html`
- `style.css`

Historical tracked deletion:

- `revision/02_stage1_p1_repairs_work_reaudit.md:Zone.Identifier` — Stage 2 closure only

Historical untracked paths:

- `.gitignore` — Stage 2 closure only
- `css/print.css`
- `revision/03_stage1_closure_and_stage2_work_audit.md` — supplied Work Max input, not authored or edited by Codex
- `revision/03_stage3_visual_accessibility_implementation_log.md`

`git diff --numstat -- portraits` is empty. No path outside this combined inventory is changed or newly present.

## 19. Content-preservation evidence

- Normalized visible `header` plus `main` text for all five pages is exactly equal to the pre-Stage-3 working-tree baseline.
- Combined five-page header/main text SHA-256: `558f47da77c61657ef952da4893524b3d80b2aa8edbf1ec71a001a8492d07f55`.
- `README.md` remains SHA-256 `38db3a66b82762a3bf253942df4cb174525d6a756eea4d65ada91baed328aea9`.
- Repository audit remains SHA-256 `180cb9b9f5c3cbc7b0e9ddd6936d0bbbcaf83c13836f6f91c6e078ea67b181e7`.
- Stage 1 Work report remains SHA-256 `9857d27b3818976a180edf4d29acbd3229366dfdaf87cf02812bff0ac5a24415`.
- Latest supplied Stage 2 Work report remains SHA-256 `52c702f35dfeba82fbf2cf71fb6997293006b4ede151dad268210e68deb11045`.
- `script.js`, `js/home.js`, `js/research-1.js`, `js/research-2.js`, `js/scholars-data.js`, and `js/clf.js` are byte-identical to the pre-Stage-3 working-tree baseline.
- The five scholar records and bilingual dictionaries are unchanged.
- The normalized proof text and formula sequence are unchanged.
- All ten portrait hashes match the captured baseline.

The new skip-link and research-page footer strings are mechanical interface/shell text drawn from existing approved project wording; they are outside the compared substantive header/main surfaces.

## 20. Program-behavior preservation evidence

The dependency-free VM matrix passed:

- Chinese → English → Chinese language round trips;
- cross-page language persistence;
- unavailable and malformed storage;
- all four Theme I accordions and preserved selected symbol state;
- all six Theme II accordions;
- proof Previous, Next through Step 5, Reset, Show all, status, disabled/pressed state, and focus movement;
- proof language switching at an intermediate step and complete state;
- topology interior, closure, nested expression, and reset;
- normal, missing, and throwing KaTeX renderer paths;
- five valid scholar IDs and both portrait positions;
- missing, unknown, and encoded-unknown scholar states;
- portrait image failure;
- query-specific scholar metadata and canonical policy;
- missing scholar runtime, data, renderer, and required DOM root;
- proof initialization failure with readable full-proof recovery;
- CLF and homepage language behavior.

No protected interaction program was redesigned.

## 21. Route and interaction matrix

| Route/state | HTTP | Behavioral result |
|---|---:|---|
| `/`, `/index.html` | 200 | Language/title/lang/persistence pass |
| `/research-1.html` | 200 | Four accordions, selector state, language pass |
| `/research-2.html` | 200 | Six accordions, Step 1–5, Show all, topology, KaTeX fallbacks pass |
| `/CLF.html` | 200 | Language/title/lang pass; distinct self-canonical route |
| `scholar.html?id=shen-yuting` | 200 | Correct profile, portrait 1/2, exact query canonical |
| `scholar.html?id=shen-youqian` | 200 | Correct profile, portrait 1/2, exact query canonical |
| `scholar.html?id=tang-zaozhen` | 200 | Correct profile, portrait 1/2, exact query canonical |
| `scholar.html?id=jin-yuelin` | 200 | Correct profile, portrait 1/2, exact query canonical |
| `scholar.html?id=ladd-franklin` | 200 | Correct profile, portrait 1/2, exact query canonical distinct from CLF |
| `scholar.html` | 200 | Five-link directory; directory canonical |
| `scholar.html?id=unknown` | 200 | Not-found + directory; no canonical |
| `scholar.html?id=%3Cscript%3E` | 200 | Safe encoded not-found + directory; no canonical |
| Missing scholar dependency/root | N/A VM | Static five-link failure state, no wrong scholar or blank main |

All 21 local CSS, JavaScript, and portrait assets returned HTTP 200 from the local server.

## 22. Tests and commands actually run

The `<TEMP_DIR>` helper names below identify short-lived implementation-time aids. They are retained as historical provenance, not as fresh-clone commands or dependencies of the current Stage 4 closure; the reusable current checks are the repository scripts described in `revision/04_stage4_tang_jin_research_pages_implementation_log.md` §42.

- Required document/source inspection with `sed`, `rg`, `find`, `wc`, `file`, `git status`, `git diff --name-status`, `git diff --stat`, `git rev-parse`, `sha256sum`, and `git show`-based prior evidence where applicable.
- Pre-Stage-3 baseline copy under `<TEMP_DIR>/cnlogic-stage3-baseline`.
- JavaScript syntax used the explicit per-file loop:

  ```sh
  for file in script.js js/*.js; do
      node --check "$file"
  done
  ```
- Existing CSS delimiter/source check: `node <TEMP_DIR>/stage2_css_check.js <REPO_ROOT>`.
- Existing HTML/local-reference check: `python3 <TEMP_DIR>/stage2_structural_check.py <REPO_ROOT>`.
- Trusted translated links: `node <TEMP_DIR>/stage2_trusted_link_check.js <REPO_ROOT>`.
- Duplicate keys, translation parity, unresolved `data-i18n`, scholar schema: `node <TEMP_DIR>/stage2_translation_check.js <REPO_ROOT>`.
- Stage 3 semantics/metadata/local assets/formula-focus check: `python3 <TEMP_DIR>/stage3_closure_check.py <REPO_ROOT>`.
- Stage 3 tokens/contrast/responsive/focus/print/forced-colors source check: `node <TEMP_DIR>/stage3_css_accessibility_check.js <REPO_ROOT>`.
- Program/route/failure simulation: `node <TEMP_DIR>/stage2_behavior_check.js <REPO_ROOT>`, extended locally for Stage 3 closure cases.
- Content, formula, audit, program, README, and portrait preservation: `node <TEMP_DIR>/stage3_preservation_check.js <REPO_ROOT> <TEMP_DIR>/cnlogic-stage3-baseline`.
- Local route delivery: `python3 -m http.server` plus `curl` for 13 route forms.
- Local asset delivery: static server plus `curl` for every file under `css/`, `js/`, and `portraits/`.
- Sidecar checks: filesystem `find`, index-only `git ls-files | rg`, and `git check-ignore --no-index`.
- Framework/dependency/new-route source searches with `rg` and `find`.
- Implementation-time scope: `git status --short`, `git diff --name-status`, `git ls-files --others --exclude-standard`, `git diff --stat`, and `git diff --numstat -- portraits`.
- Whitespace: no-argument `git diff --check` for tracked working-tree changes; `git diff --no-index --check /dev/null` for new Stage 3 files.

No package was installed.

## 23. Test results

- All seven local JavaScript files pass syntax checks.
- All four stylesheets pass balanced block/comment/string checks.
- Five pages pass duplicate-ID, button type, local reference/fragment, script order, target-blank relation, subpath-safety, one-h1, heading-order, main/footer/nav, skip-link, ARIA-reference, metadata, canonical-policy, and formula-focus checks.
- Thirty-three translated anchors plus the encoded scholar-directory route resolve.
- Duplicate translation keys: none.
- Chinese/English dictionary key parity: pass.
- Unresolved current `data-i18n` keys: none.
- Scholar schema: five exact IDs, dense bilingual records/publications, ten valid portrait paths.
- VM route, language, storage, interaction, portrait, math, metadata, dependency, image-failure, and initialization-failure matrix: pass.
- Static-server routes: 13/13 returned HTTP 200.
- Local CSS/JavaScript/portrait assets: 21/21 returned HTTP 200.
- Contrast pairs tested: all at or above 4.5:1.
- Protected visible content, dictionaries/programs, proof text/formula sequence, audits, README, and portrait hashes: pass.
- Working-tree portrait numstat: empty.
- Filesystem `Zone.Identifier` count excluding `.git`: zero.
- Future sidecar ignore rule: pass.
- No framework, package manifest, module router, fetch path, new research page, or Stage 4 page exists.
- Implementation-time no-argument `git diff --check`: pass.
- New `css/print.css` no-index whitespace check: pass.

## 24. Browser, screen-reader, or viewport checks unavailable

No installed Chromium, Chrome, Firefox, Playwright, Puppeteer, jsdom, Selenium, axe, Pa11y, or screen-reader surface was available.

Therefore the following are declared limitations rather than claimed passes:

- pixel/computed-layout checks at 320, 375, 768, 1024, and desktop;
- real whole-page `scrollWidth` measurements;
- keyboard focus traversal in an actual browser;
- screen-reader speech and accessibility-tree inspection;
- forced-colors rendering in a browser;
- graphical print preview/PDF pagination;
- live GitHub Pages deployment comparison.

Responsive, focus, forced-color, print, and overflow closure was checked from source constraints, structural contracts, and VM behavior. Local HTTP delivery was checked independently.

## 25. Deviations from scope

- No visual or content scope was expanded beyond Stage 3A/3B.
- `js/scholar-page.js` received the minimum technically necessary query-specific metadata helper; visible profile behavior functions remain unchanged.
- A mechanical bilingual footer was added to `research-2.html` so every current page has a meaningful footer. Its wording is reused from existing approved project shell text.
- No permanent test framework or dependency was added; closure harnesses remain temporary under `/tmp`.
- Stage 3 did not create Tang or Jin research pages.
- Stage 3 did not rewrite scholarly content.
- Stage 3 did not redesign the Theme I selector, proof stepper, or topology mnemonic.
- Stage 3 did not resolve the two Ladd-Franklin content surfaces.

## 26. Deferred Tang and Jin research-content work

Stage 3 did not create `research-3.html`, `research-4.html`, or any Tang Zaozhen/Tang Tsao-Chen or Jin Yuelin research page, placeholder, navigation destination, or generated prose.

That work remains deferred to a user-approved content stage with designated sources, claim status, exact bilingual wording constraints, and scholarly review.

## 27. Deferred Ladd-Franklin content-governance decision

`CLF.html`/`js/clf.js` and the generic `ladd-franklin` scholar record remain separate content surfaces with separate exact self-canonical URLs.

Stage 3 did not:

- merge or redirect either route;
- remove unique content;
- designate either surface as the content source of the other;
- force sentence parity;
- rewrite either version.

A future user-approved field-level parity map remains required before content-governance changes.

## 28. Remaining known issues

- Real-browser responsive, focus, forced-color, and print-preview verification remains unavailable as declared in Section 24.
- At implementation time, the deleted S2-01 sidecar remained visible in the Git index until the user staged the deletion; the working-tree filesystem itself was clean and future sidecars were ignored. This is not a current-candidate statement.
- KaTeX remains the existing pinned external 0.16.8 CDN dependency without vendoring or SRI; changing it was outside Stage 3.
- Portrait provenance/rights metadata, licensing decisions, and broader bibliographic work remain audit-deferred and were not altered.
- No Stage 3 source or behavior blocker was identified in the implementation-time evidence; the later Work audit identified the bounded progressive-enhancement and reconciliation repairs addressed by this continuation.

## 29. Final readiness verdict for Work Max

`READY FOR WORK MAX STAGE 3 AUDIT WITH DECLARED LIMITATIONS`

## 30. Post-commit reconciliation (2026-07-26)

This addendum reconciles the implementation-time account with Work's audited committed candidate. It does not assign a SHA to the later bounded repair described outside this log.

- Audited candidate: `bef939af10582d17dff5de234b1624d5aec08793`.
- Direct parent: `3a9c35f1e207f56cf18bf2f58e5cbb374a69a57f`.
- Work found the candidate working tree clean at audit time. `.gitignore` was tracked, and the generated `revision/02_stage1_p1_repairs_work_reaudit.md:Zone.Identifier` sidecar was removed from both the tracked index and working tree.
- The Work reports are supplied audit material, not implementation source. The Stage 2 closure source and Stage 3 visual/accessibility authorship remain distinct as classified below.

### Exact committed range inventory

The exact range `3a9c35f1e207f56cf18bf2f58e5cbb374a69a57f..bef939af10582d17dff5de234b1624d5aec08793` contains these 16 paths:

| Status | Path | Classification |
|---|---|---|
| Added | `.gitignore` | Stage 2 closure / repository cleanup |
| Modified | `CLF.html` | Stage 3 implementation source |
| Added | `css/print.css` | Stage 3 implementation source |
| Modified | `css/research.css` | Stage 3 implementation source |
| Modified | `css/scholar.css` | Stage 2 closure plus Stage 3 implementation source |
| Modified | `index.html` | Stage 3 implementation source |
| Modified | `js/research-2.js` | Stage 2 closure / S2-05 |
| Modified | `js/scholar-page.js` | Stage 2 closure / S2-04 plus Stage 3 metadata source |
| Modified | `research-1.html` | Stage 3 implementation source |
| Modified | `research-2.html` | Stage 3 implementation source |
| Deleted | `revision/02_stage1_p1_repairs_work_reaudit.md:Zone.Identifier` | generated metadata cleanup / S2-01 |
| Modified | `revision/02_stage2_shared_architecture_implementation_log.md` | Stage 2 closure documentation |
| Added | `revision/03_stage1_closure_and_stage2_work_audit.md` | supplied Work audit material |
| Added | `revision/03_stage3_visual_accessibility_implementation_log.md` | Stage 3 implementation log |
| Modified | `scholar.html` | Stage 2 closure / S2-04 plus Stage 3 implementation source |
| Modified | `style.css` | Stage 3 implementation source |

Stage 2 closure comprises S2-01 through S2-05, including the sidecar cleanup, ignore rule, scholar fallback, navigation cascade, and dead proof-key cleanup. Stage 3 authorship comprises the visual system, semantic shell, print CSS, metadata helper, and related mechanical HTML/CSS work. S2-06 remains explicitly deferred; no Ladd-Franklin governance decision was made.

### Work-recorded candidate inventory

Work records 35 tracked candidate files: five public HTML files (`index.html`, `research-1.html`, `research-2.html`, `scholar.html`, `CLF.html`); four stylesheets (`style.css`, `css/research.css`, `css/scholar.css`, `css/print.css`); seven JavaScript/data files (`script.js`, `js/home.js`, `js/research-1.js`, `js/research-2.js`, `js/scholar-page.js`, `js/clf.js`, `js/scholars-data.js`); ten portraits; three instruction/support files (`AGENTS.md`, `README.md`, `.gitignore`); and six revision documents. The candidate contains no framework, package manifest, build output, router, backend, or generated dependency directory.

The reproducible JavaScript syntax check is:

```sh
for file in script.js js/*.js; do
    node --check "$file"
done
```

The real narrow-viewport, graphical print-preview, forced-colors, and screen-reader-speech limitations in Sections 7, 13, and 24 are implementation-time evidence limitations, not current source defects.

## 31. Later non-mutating verification item (S3-EV-01)

A later non-mutating verification pass should measure 320 px, 375 px, 768 px, 1024 px, and desktop in both languages, plus forced colors, print-to-PDF, and one actual screen reader. Source changes are warranted only if that measurement finds a failure.
