# Stage 2 Closure and Stage 3 Work Audit

Audit date: 2026-07-26

Repository: `Raycaesar/CN_logicians_EML`

Candidate branch: `controlled-modernization`

Direct comparison baseline: `3a9c35f1e207f56cf18bf2f58e5cbb374a69a57f`

Candidate audited: `bef939af10582d17dff5de234b1624d5aec08793`

Original route/asset baseline: `main` at `63baa257fc841332c7de158c989ccb6675ab4059`

## 1. Executive verdict

`PASS SUBJECT TO LOCAL CONTROLLED REPAIRS`

The candidate closes S2-01, S2-03, S2-04, and S2-05 in implementation source; preserves the S2-06 Ladd-Franklin governance deferral; and implements Stage 3 as a restrained visual, responsive-source, semantic, accessibility, print, metadata, and failure-resilience pass. No P0 or P1 defect was found. Scholarly prose, the five proof stages, all reviewed formula fragments, scholar records, publication status language, team descriptions, routes, scholar IDs, and all ten portrait binaries are preserved from the direct baseline.

Three bounded P2 repairs remain:

1. no-JavaScript and missing-shared-runtime enhancement gating is incomplete on the fixed and research pages, leaving some visible, focusable controls inert and allowing page scripts other than the scholar renderer to raise a `CNLogic` reference error;
2. the Stage 2 log still describes its closure as a current unstaged working tree rather than reconciling it to the present committed candidate;
3. the Stage 3 log likewise retains implementation-time working-tree and sidecar statements as if current, and its JavaScript syntax command does not by itself check every glob-expanded file.

These defects do not block preparation of a user-approved Tang/Jin source-and-claim specification. They should be closed before a later content implementation is merged.

Evidence labels used below:

- **Browser-confirmed:** exercised against the immutable candidate commit, not the old public deployment.
- **Source/VM-confirmed:** checked mechanically from the candidate source and, where useful, in an independent dependency-free VM harness.
- **Not available:** a real 320/375/768/1024 viewport-emulation surface, graphical print preview/PDF pagination, forced-colors rendering, and an actual screen reader. The default desktop browser and its accessibility-oriented DOM snapshot were available.

The repository was not modified during this audit. The candidate working tree remained clean.

## 2. Candidate commits and scope

### Commit relationship

| Role | Commit | Relationship |
|---|---|---|
| Original baseline | `63baa257fc841332c7de158c989ccb6675ab4059` | `origin/main` |
| Prior Stage 1 candidate | `8b505d46ae303fd34eb89a1104d7b1fa2d01a978` | child of `main` |
| Direct Stage 2 baseline | `3a9c35f1e207f56cf18bf2f58e5cbb374a69a57f` | child of Stage 1 |
| Current candidate | `bef939af10582d17dff5de234b1624d5aec08793` | direct child of `3a9c35f1…` |

`git merge-base 3a9c35f1… bef939af…` returns `3a9c35f1…`. The candidate is exactly one commit ahead of that direct baseline and three commits ahead of `main`; there is no merge or history replacement in the audited chain.

### Exact `3a9c35f1…` to candidate diff

The range contains 16 paths and approximately 2,722 insertions and 478 deletions:

| Status | Path | Classification |
|---|---|---|
| Added | `.gitignore` | repository-support/cleanup |
| Modified | `CLF.html` | implementation source |
| Added | `css/print.css` | implementation source |
| Modified | `css/research.css` | implementation source |
| Modified | `css/scholar.css` | implementation source |
| Modified | `index.html` | implementation source |
| Modified | `js/research-2.js` | S2-05 implementation source |
| Modified | `js/scholar-page.js` | S2-04 and metadata implementation source |
| Modified | `research-1.html` | implementation source |
| Modified | `research-2.html` | implementation source |
| Deleted | `revision/02_stage1_p1_repairs_work_reaudit.md:Zone.Identifier` | generated Windows metadata cleanup |
| Modified | `revision/02_stage2_shared_architecture_implementation_log.md` | implementation log |
| Added | `revision/03_stage1_closure_and_stage2_work_audit.md` | supplied Work audit report |
| Added | `revision/03_stage3_visual_accessibility_implementation_log.md` | implementation log |
| Modified | `scholar.html` | S2-04 and Stage 3 implementation source |
| Modified | `style.css` | implementation source |

No portrait, scholar-data, README, repository-instruction, or private-source file is in the range.

### Complete candidate inventory

The candidate contains 35 tracked files:

| Category | Count | Inventory and role |
|---|---:|---|
| Public HTML | 5 | `index.html`, `research-1.html`, `research-2.html`, `scholar.html`, `CLF.html` |
| CSS | 4 | shared `style.css`; page-family `css/research.css`, `css/scholar.css`; print-only `css/print.css` |
| JavaScript/data | 7 | shared `script.js`; `js/home.js`, `js/research-1.js`, `js/research-2.js`, `js/scholar-page.js`, `js/clf.js`; authoritative `js/scholars-data.js` |
| Portraits | 10 | two files for each of five scholars |
| Instructions/scholarship/support | 3 | `AGENTS.md`, `README.md`, `.gitignore` |
| Revision documents | 6 | original repository audit; Stage 1/2/3 implementation logs; two supplied Work audit reports |

All local CSS, script, data, portrait, and link paths resolve relative to the repository root and remain compatible with a GitHub Pages project subpath. There is no package manifest, lockfile, build output, archive, source map, framework, bundler, backend, module router, or generated dependency directory.

### Repository integrity

- `git status --porcelain`: empty.
- Tracked `Zone.Identifier` paths: zero.
- Working-tree `Zone.Identifier` paths excluding `.git`: zero.
- `.gitignore`: exactly `*:Zone.Identifier`.
- All legitimate audit Markdown files remain present.
- All ten candidate portrait paths exist and their SHA-256 values equal the direct baseline values.
- `README.md` and `js/scholars-data.js` are byte-identical to `3a9c35f1…`.
- Public HTML filenames are identical on `main`, `3a9c35f1…`, and the candidate.
- The scholar IDs remain exactly `shen-yuting`, `shen-youqian`, `tang-zaozhen`, `jin-yuelin`, and `ladd-franklin` on all three baselines.

The old public GitHub Pages deployment was not used as candidate proof.

## 3. Stage 2 closure verification

### S2-01 — sidecar cleanup and recurrence prevention

**Verified.**

- Neither the index nor working tree contains a `Zone.Identifier` path.
- The sole ignore rule matches names ending in `:Zone.Identifier`; it does not ignore ordinary Markdown, portraits, source, or other legitimate material.
- The original audit and both supplied Work reports remain. The protected audit hashes recorded in the Stage 3 log match the current files.
- The only deleted path is the generated sidecar. No legitimate report was deleted with it.

### S2-02 — Stage 2 log reconciliation

**Implementation distinction verified; final committed-state wording partially stale.**

The Stage 2 log now correctly distinguishes:

- Stage 1 candidate and implementation-time `HEAD`;
- the committed Stage 2 candidate `3a9c35f1…`;
- Codex-authored implementation source;
- supplied Work audit material;
- generated sidecars and cleanup;
- no-argument working-tree checks from branch-range checks;
- the intentional two-space Markdown hard-break diagnostics in the supplied Stage 1 Work report.

The remaining inconsistency is temporal, not architectural: the log still calls the S2-01 through S2-05 state a “current closure working tree,” says the sidecar remains in the index until staged, and says no future closure commit is known. At the audited candidate, those repairs are committed in `bef939af…`, the sidecar is absent from the index, `.gitignore` is tracked, and the working tree is clean. This is repair `S2-LOG-01`.

### S2-03 — profile navigation cascade

**Verified in source and browser.**

- Shared `nav` remains `position: sticky; top: 0`.
- `.nav-container` keeps inherited wrapping and the shared row/column gap.
- `css/scholar.css` no longer resets `position`, `flex-wrap`, or `gap`.
- Generic scholar and `CLF.html` navigation both computed as sticky.
- After an End-key scroll at the available desktop viewport, each navigation bar remained at `top: 0`, measured 69 px high, and remained visible.
- The desktop pages showed no whole-document horizontal overflow.

### S2-04 — scholar dependency failure

**Verified.**

An independent VM/static-source matrix produced the following:

| Missing dependency | Result |
|---|---|
| Shared runtime `script.js` | no escaped exception; static fallback visible; profile and generated route state hidden |
| `js/scholars-data.js` | no escaped exception; same static fallback |
| `js/scholar-page.js` | ordinary static fallback remains initially visible |

The fallback contains exactly five valid links with the supported IDs. It is bilingual, does not select a person, and prevents a blank main region.

Normal browser behavior is unchanged:

- all five supported query IDs rendered the correct title, profile, portrait, and exact query canonical;
- missing ID rendered a directory and five visible links;
- unknown and encoded-unknown IDs rendered a clear not-found state and the same five links;
- unknown routes had no canonical or Open Graph URL;
- no route silently rendered Shen Yuting or another scholar.

### S2-05 — dead proof translations

**Verified.**

- None of `p_4_key_steps` or `p_4_step1` through `p_4_step5` remains in either language dictionary: twelve dead properties are gone.
- The current Theme II dictionaries contain 54 keys in each language; key parity is exact.
- Every current `data-i18n` key and every live proof-status/math-fallback key exists in both dictionaries.
- The ordered sequence of all 68 `$...$` fragments in `research-2.html` is exactly equal to `3a9c35f1…`; its audit sequence hash is `5b8cea1407a097194a0a78232328a48539d499b2a192d1111d46c5f14fb39a7f`.
- Static proof text is unchanged. Browser use confirmed Step 5, Show all, nested topology notation, language switching, and KaTeX rendering without raw-dollar leakage or rendered-markup duplication.

### S2-06 — Ladd-Franklin governance deferral

**Verified as preserved and explicit.**

`CLF.html` and `scholar.html?id=ladd-franklin` remain separate routes and content surfaces. The candidate did not delete, redirect, merge, sentence-harmonize, or cross-canonicalize them. `CLF.html` self-canonicalizes to `CLF.html`; the generic record receives its own exact query canonical only after valid route rendering. The CLF page still contains its distinct color-vision and publication material.

Both the Stage 2 and Stage 3 logs explicitly defer any parity, merge, or canonical-governance decision pending a user-approved field-level content review.

## 4. Stage 3 scope integrity

Stage 3 stayed within the authorized visual/accessibility shell:

- restrained visual tokens and component normalization;
- responsive constraints, wrapping, and local formula overflow;
- skip links, landmarks, focus, state cues, and forced-colors/reduced-motion source rules;
- print-only presentation;
- descriptions, Open Graph data, and route-sensitive scholar metadata;
- S2-04 dependency failure resilience.

It did not:

- rewrite a historical or logical claim;
- replace the user’s research with web material;
- strengthen a research hypothesis;
- alter a proof formula or proof dependency;
- create Tang or Jin research pages;
- create Theme III, Theme IV, Resources, Timeline, Network, Method, or other new content routes;
- introduce a dark mode, unrelated feature, framework, bundler, router, backend, package runtime, or asynchronous data fetch;
- change a portrait binary, path, or order.

### Classification of every visible/textual difference from `3a9c35f1…`

| Difference | Classification |
|---|---|
| Bilingual skip-link text added to all five pages | authorized accessibility shell text |
| Scholar `<noscript>` instruction replaced by ordinary bilingual dependency/no-JS fallback wording | authorized S2-04 operational failure text |
| Bilingual footer added to Theme II | authorized semantic-shell text reused from approved project wording |
| Page descriptions, Open Graph titles/descriptions/site name, and fixed canonicals | authorized metadata reuse of existing page titles/subtitles/biographies |
| Query-specific scholar title/description/OG/canonical updates | authorized metadata reuse of the selected authoritative local scholar record |
| CSS-generated external-arrow, accordion plus/minus, selection check, and current-page markers | authorized non-scholarly state cues |
| Twelve unrendered proof translation properties removed | authorized dead-code cleanup |
| Stage 2 and Stage 3 log prose | implementation/audit documentation, not public scholarship |

There is no accidental scholarly drift or unauthorized scholarly revision.

## 5. Visual-system audit

The candidate reads as a restrained scholarly digital-history site rather than a commercial landing-page template.

### Palette and contrast

The visual system retains ink/navy, warm paper, muted red, and blue links. Independent calculations reproduce the log’s primary ratios:

| Pair | Ratio | Result |
|---|---:|---|
| ink on paper | 13.50:1 | pass |
| muted text on paper | 5.66:1 | pass |
| white on navy navigation | 11.48:1 | pass |
| accent red on paper | 6.27:1 | pass |
| link blue on paper | 6.42:1 | pass |
| focus blue on paper | 5.54:1 | pass |
| navigation hover on navy | 8.17:1 | pass |

State is not carried by color alone: current navigation uses underline and inset marker; Theme I and proof selected states add a check; accordions use plus/minus; proof steps expose ARIA and a border; topology states retain shape/border distinctions.

### Typography, hierarchy, and measure

- UI uses a system-first sans stack with bilingual fallbacks.
- Long-form content uses a system-first serif stack.
- Proof source uses a local monospace stack.
- Body size remains 1 rem with 1.72 line height.
- Paragraph measure is capped at 72 characters; research and profile shells preserve the former 900/800 px compatibility bounds.
- Page `h1` is capped at 2.25 rem. There is no oversized marketing heading or all-caps treatment.
- All five source heading sequences are coherent and contain one meaningful `h1`.

### Surfaces and components

Navigation, hero/title areas, cards, research panels, references, profiles, proof, topology, and footer use consistent borders, small radii, paper surfaces, and restrained spacing. There is no gradient, glass effect, decorative animation, dark mode, or arbitrary multicolor section scheme. The source contains one low-contrast resting-shadow token applied only to existing card/profile surfaces; the other shadows are functional selected/current outlines. Protected proof colors remain but are normalized for print.

The result is an intentional Stage 3 refinement, not an excessive redesign.

## 6. Responsive audit

### Evidence matrix

| Width/state | Evidence | Result |
|---|---|---|
| available desktop viewport, approximately 1363 px | browser-measured on all five pages and all scholar route classes | no document-level horizontal overflow; navigation and language control reachable |
| approximately 1024 px | source/constraint audit | bounded shell, shrinking research/profile measures, no fixed minimum wider than content |
| approximately 768 px | source/constraint audit | navigation link row wraps, offsets increase, grids/widgets use `min-width: 0` |
| approximately 375 px | source/constraint audit only | one-column layouts, 1 rem gutter, wrapping controls, local formula overflow |
| approximately 320 px | source/constraint audit only | 0.75 rem gutter, one-column grid, portrait frame fits, no `100vw` or wide minimum |

The Work browser did not expose a permitted viewport-emulation control. A graphical narrow-width result therefore remains unconfirmed; this audit does not relabel source reasoning as a browser pass.

### Expanded and active states

At desktop, the following were browser-confirmed:

- all four Theme I accordions expanded with Enter;
- all six Theme II accordions expanded with Enter;
- the non-default Theme I “Antilogism” selection survived English switching;
- proof navigation reached Step 5, then Show all, with correct disabled and completion states;
- the topology expression reached nested `\Box(\Diamond(\Box(p)))` and rerendered immediately;
- the second Ladd-Franklin portrait loaded and retained image 2/2 and person-specific alt text across a language switch;
- valid, missing, unknown, and encoded-unknown scholar routes;
- sticky generic scholar and CLF navigation while scrolled.

### Overflow, wrapping, focus, and anchors

Source constraints are appropriate:

- cards, grids, panels, and profile regions use `min-width: 0`;
- formulas, proof lines, KaTeX display roots, and preformatted material scroll locally;
- proof, topology, symbol, and portrait control groups wrap;
- long prose, bibliography, and external URLs wrap;
- the 250 × 333 portrait reservation has `max-width: 100%`;
- focus roots receive a 3 px outline;
- `scroll-padding-top` and `scroll-margin-top` use a 7 rem desktop offset and an 11 rem wrapped-navigation offset.

At desktop, the skip link focused `main`, produced `#main-content`, and exposed a 3 px focus outline. The desktop sticky bar measured 69 px, so the 7 rem offset clears it. The 11 rem narrow offset is reasonable from source but still needs the declared 320/375 two-language measurement before pixel-level closure can be claimed.

No P1 responsive failure is demonstrated.

## 7. Semantic/accessibility audit

### Structural checks

Each page has:

- one meaningful `h1`;
- a coherent heading sequence;
- one identified and programmatically focusable `main`;
- one labeled navigation landmark;
- a first-focusable bilingual skip link;
- a semantic footer;
- initial `lang="zh-Hans"` and runtime `lang="en"` behavior;
- a current-page/location indication where the navigation contains such a target.

All buttons have `type="button"`. Every `aria-controls` reference resolves. Runtime accordion panels receive `role="region"` and `aria-labelledby`. External links keep `noopener noreferrer`.

### Keyboard and state walkthrough

| Control | Evidence and result |
|---|---|
| Skip link | Enter moved focus to `main`; visible 3 px focus outline |
| Primary navigation | native anchor activated by Enter and loaded the candidate homepage |
| Language toggle | Enter switched language, title, label, and pressed state |
| Theme I accordions | four of four expanded by Enter; state survived language switch |
| Theme I selector | non-default button activated by Enter; `aria-pressed` and check state updated |
| Theme II accordions | six of six expanded by Enter with synchronized panel state |
| Topology controls | Enter applied interior/closure operations and retained nested expression |
| Proof stepper | Enter advanced through Step 5 and Show all; status, pressed/current, disabled, and focus behavior were coherent |
| Portrait controls | Enter loaded portrait 2; localized index and alt text were correct |
| Source/internal links | native href/rel semantics verified; internal navigation activated with Enter |

The accessibility-oriented DOM snapshot exposed the skip link first, labeled navigation, meaningful headings, named accordion buttons, linked regions, proof status, native links, and footer. It is not an actual screen reader transcript; no screen-reader surface was available.

### Focus, targets, motion, and high contrast

- Minimum control height is 2.75 rem (44 px equivalent) for navigation, language, proof, topology, symbol, and portrait controls.
- Inline scholarly links rely on the WCAG inline-link spacing exception and remain visibly underlined.
- Reduced-motion source rules effectively eliminate transitions/animations without hiding state.
- Forced-colors source rules restore explicit borders/outlines and topology distinctions.
- Live regions are polite and localized: proof status, topology status, symbol detail, portrait position/error. There is no assertive or continuously chattering region.

### Remaining accessibility failure-mode issue

With JavaScript absent, the language buttons and research-page accordions remain visible and focusable but inert; Theme I symbol and Theme II topology buttons likewise remain interactive-looking even when their page script or shared runtime is missing. Page scripts other than the guarded scholar renderer directly dereference `CNLogic`. Content remains readable, so this is bounded P2 rather than P1, but the state is not fully nondeceptive. See `S3-FR-01`.

## 8. Existing-program preservation

| Existing program | Preservation result |
|---|---|
| Shared bilingual manager | normal Chinese/English persistence, title, `html.lang`, labels, and state preservation browser-confirmed; storage guards source-confirmed |
| Shared accordions | all ten buttons, regions, hidden states, keyboard activation, and language preservation browser-confirmed |
| Theme I selector | four existing symbols and existing content retained; non-default state survives language switching |
| Theme II proof stepper | Step 1–5, Previous, Reset, Show all, current/pressed/disabled/status behavior retained |
| Theme II topology mnemonic | existing schematic expression model retained; nested state and reset preserved; no topology engine introduced |
| Portrait component | two-image order, controls, captions, localized alt/index, and language preservation retained |
| Scholar routing | five exact IDs plus directory/not-found handling retained; no wrong-person fallback |
| KaTeX lifecycle | one shared root renderer, changed-root rendering, first-reveal proof rendering, topology rerender, and fallback retained |

Browser behavior at the candidate commit agrees with the protected Stage 2 contracts. No interaction was substantively redesigned under visual/accessibility cover.

## 9. Content/formula preservation

### Mechanical results

- Normalized visible `header + main` text is sequence-identical for `index.html`, `research-1.html`, `research-2.html`, and `CLF.html`.
- The only scholar-main difference is the authorized static dependency/no-JavaScript fallback wording.
- `README.md`: byte-identical.
- `js/scholars-data.js`: byte-identical.
- All ten portrait hashes: identical.
- Ordered 68-fragment Theme II TeX sequence: identical.
- Five public route names and five scholar IDs: identical.
- `research-2.html` proof titles still state the five required stages:
  1. `◇◇p ≺ ◇p`;
  2. `◇p ≺ ◇◇p`;
  3. `◇◇p = ◇p`;
  4. `◇p ≺ □◇◇p`;
  5. strict-equivalence replacement to `◇p ≺ □◇p`.

### Protected scholarly areas

The candidate preserves:

- homepage project, publication-status, team, and research-theme wording;
- Theme I class-algebra/exclusion qualifications, Eugene Shen chronology, and System D hypothesis status;
- Theme II Lewis-base, Shen direction-of-credit, Becker, Parry, Wajsberg, Tang, and later-semantics qualifications;
- Tang authority forms, 1936/1938 distinction, Baylis limitation, and conservative priority language;
- Jin’s documented-role versus interpretive-question language;
- all five scholar biographies, contributions, publication arrays, and bilingual fields;
- CLF’s separate content;
- accepted versus published status distinctions.

Difference classification is therefore:

- authorized markup/accessibility movement;
- metadata reuse of approved text;
- operational failure copy;
- dead non-rendered key deletion.

No accidental content drift or unauthorized scholarly revision was found.

## 10. Formula, bibliography, and print audit

### Screen formula and bibliography behavior

The candidate gives `.math-scroll`, `.proof-lines`, `.katex-display`, and `pre` local horizontal overflow and keyboard focus where needed. Proof controls wrap; long bibliography entries and URLs use `overflow-wrap: anywhere`. At desktop, initial, changed-language, Step 5, Show all, and nested topology formulas rendered successfully. No whole-page overflow or blank formula state was observed.

### Print source audit

`css/print.css` is linked with `media="print"` from all five pages. It:

- removes skip/navigation/language and proof/topology/portrait controls with no printed purpose;
- forces all accordion panels and all proof stages to display;
- changes dark surfaces and colored proof text to black on white;
- removes nonessential shadows;
- makes formulas and proof roots visible rather than clipped;
- prints external URL destinations and permits wrapping;
- preserves bibliography, portrait captions, footer identity, and source links;
- applies practical `break-inside`/`break-after` safeguards to cards, figures, lists, proof steps, and accordion headings.

All five proof stages remain present in static HTML and therefore remain printable even after JavaScript has put the screen stepper into a partial state.

### Limitation

No graphical print preview or generated PDF was available, so pagination, engine-specific KaTeX breaking, and large-block fragmentation are source-confirmed rather than visually confirmed. The log correctly declares this limitation. No source-level content loss was found.

## 11. Metadata audit

### Fixed routes

The homepage, both research pages, and `CLF.html` have:

- meaningful titles;
- approved-text descriptions;
- self-canonical URLs;
- Open Graph title, description, type, URL, and site name;
- no invented social image.

Descriptions reuse existing project, subtitle, or profile wording and introduce no research claim.

### Scholar-query route

`scholar.html` deliberately has no static canonical. After successful routing:

- each valid ID receives the exact encoded query canonical and matching Open Graph URL;
- the missing-ID directory receives the generic `scholar.html` canonical;
- unknown and encoded-unknown IDs remove canonical and OG URL;
- title, description, OG title/description/type, and document language follow the rendered route and language.

The browser route matrix confirmed valid, directory, unknown, and encoded-unknown canonical behavior. The generic Ladd-Franklin profile and `CLF.html` do not canonicalize to each other. There is no false collapse among profiles and no unauthorized Ladd governance decision.

## 12. Failure-mode audit

| Failure/state | Evidence | Result |
|---|---|---|
| No JavaScript | source | navigation, long-form content, all proof stages, CLF, and five-link scholar directory remain readable; some enhancement controls remain inert (**partial**) |
| Missing shared runtime on scholar | independent VM | bilingual five-link fallback, no exception, no person selected |
| Missing scholar data | independent VM | same |
| Missing scholar renderer | static source | same initial fallback |
| Missing/throwing KaTeX | independent VM | returns failure without escaped exception, exposes localized notice, leaves raw TeX source available |
| Normal KaTeX | browser + VM | one intended render path, changed roots render, no repeat render of already-marked roots |
| Image failure | source | localized polite error; controls remain available to try the other image |
| Malformed/denied storage | source | guarded reads/writes; defaults safely to Chinese |
| Missing proof control/root | source | full proof restored, navigation hidden, fallback notice shown |
| Scholar render/metadata exception | source | readable fallback or preserved profile; no wrong-person fallback |
| Missing shared runtime on fixed/research pages | source | content remains, but unguarded page script can raise and visible controls remain inert (**partial**) |

The principal failure-resilience boundary—never substitute the wrong scholar and never blank the scholar main region—passes. The incomplete enhancement gating is repair `S3-FR-01`.

## 13. Stage 3 log reliability

### Major-claim classification

| Major claim in `03_stage3_visual_accessibility_implementation_log.md` | Classification | Audit finding |
|---|---|---|
| Stage objective and static/vanilla scope | verified | implementation matches |
| Starting `HEAD` `3a9c35f1…` and Stage 1 parent | verified | Git history matches |
| No future commit identifier at implementation time | verified historically | not a current-state reconciliation |
| S2-01 filesystem cleanup | verified | current index and tree are cleaner than the log’s implementation-time state |
| S2-02 distinction | partially verified | distinctions are good; final committed state is absent |
| S2-03 sticky profile navigation | verified | source and scrolled desktop browser |
| S2-04 scholar dependency fallback | verified | independent VM plus route browser matrix |
| S2-05 dead proof keys | verified | twelve removed; live parity complete |
| S2-06 deferral | verified | source, canonicals, and logs |
| Protected text/formulas/programs | verified | mechanical comparisons and browser behavior |
| Visual tokens and restrained presentation | verified | source plus desktop visual review |
| One `h1`, landmarks, skip link, focus, current state | verified | structural parser and browser |
| Responsive 320/375/768/1024 results are source-level | verified as scoped | log accurately says viewport emulation was unavailable |
| Color ratios | verified | independent recomputation |
| Formula/proof resilience | verified | formula sequence and browser states |
| Print behavior | partially verified | source passes; graphical print preview still unavailable as declared |
| Metadata/canonical policy | verified | source and browser route matrix |
| Reduced-motion/forced-colors | partially verified | source correct; actual media rendering unavailable |
| Failure behavior | partially verified | scholar/KaTeX/proof/storage paths pass; general enhancement gating is incomplete |
| Files created/modified by Stage 3 | verified as authorship list | `print.css`, Stage 3 log, visual HTML/CSS, and scholar metadata helper match |
| “Combined current working-tree scope” | incorrect for current candidate | those paths are committed; the tree is clean |
| Sidecar remains in index until staged | incorrect for current candidate | no tracked sidecar remains |
| Content-preservation hashes | verified where independently repeatable | README, audits, data, portraits, visible text, and formula order agree |
| Route/interaction matrix | verified for normal desktop routes and states | dependency rows verified in VM/source |
| JavaScript syntax command checks all seven files | partially supported | every file actually passes an independent loop, but `node --check js/*.js` by itself does not establish a per-file loop |
| Browser/screen-reader/viewport limitations | verified as honest disclosure | Work filled the desktop/keyboard/accessibility-tree gap only |
| Tang/Jin and Ladd deferrals | verified | no page/content/governance change |
| “No remaining Stage 3 source or behavior blocker” | partially verified | no P0/P1 blocker, but bounded P2 failure gating and log reconciliation remain |

### Inventory and test-scope reliability

The Stage 3 log is strong about authorship, protected hashes, unavailable browser evidence, and scope limits. Its principal reliability defect is that Sections 18 and 28 were never reconciled after the combined work was committed as `bef939af…`. A reader following only the log would incorrectly believe that `.gitignore`, `css/print.css`, and the supplied audit were untracked and that the sidecar remained index-visible.

The reproducible syntax command should be:

```sh
for file in script.js js/*.js; do
    node --check "$file"
done
```

That independent loop passes all seven current files. The committed range’s `git diff --check` reports only two deliberate Markdown hard-break spaces in the supplied `revision/03_stage1_closure_and_stage2_work_audit.md`; no implementation-source whitespace diagnostic appears.

## 14. Protected-boundary audit

| Boundary | Result |
|---|---|
| Public routes and scholar IDs | unchanged through `main`, direct baseline, and candidate |
| README scholarship | byte-identical |
| Homepage/Theme I/Theme II scholarship | substantively identical |
| Five proof stages and formulas | identical |
| Scholar data | one unchanged authoritative file |
| Portrait paths/order/binaries | unchanged |
| `CLF.html` | retained, distinct, self-canonical |
| Generic Ladd record | retained, distinct exact-query canonical |
| Tang/Jin pages | not created; absence is intentional, not a defect |
| Resources/Timeline/Network/Method pages | not created |
| Framework/build/backend/runtime | not introduced |
| External research replacement | none |
| Dark mode/unrelated feature | none |
| Supplied audit reports | retained and distinguishable from implementation logs |
| Windows sidecar metadata | removed and ignored prospectively |

The protected boundary passes.

## 15. Remaining repair register

### S3-FR-01

- **Severity:** P2
- **Category:** failure resilience / progressive enhancement / accessibility
- **File/location:** `index.html`, `research-1.html`, `research-2.html`, `CLF.html`; `script.js`; initialization tails of `js/home.js`, `js/research-1.js`, `js/research-2.js`, and `js/clf.js`
- **Observed result:** with JavaScript or the shared runtime unavailable, public content remains readable, but language buttons and research enhancement controls remain visible/focusable and inert. The four page scripts directly reference `CNLogic`, so a missing shared runtime can raise a `ReferenceError`. The scholar route is already guarded and is not affected.
- **Cause:** most controls are rendered as enabled in static HTML; only the proof stepper and scholar profile use a complete “disabled until successful initialization” pattern.
- **Exact repair:** add a shared pre-initialization contract. Keep language, Theme I symbol, and Theme II topology controls hidden until their listener setup succeeds. Render accordion buttons as disabled/`aria-disabled="true"` with panels expanded in static HTML, then have `initializeAccordions` remove the disabled state only after relationships and listeners are installed. Guard each page initializer with a `window.CNLogic` capability check; on failure, leave all prose/panels/proof visible and enhancement controls hidden or disabled. Do not change translated scholarship, formulas, or interaction behavior after successful initialization.
- **Acceptance test:** with all JavaScript disabled, with `script.js` omitted, and with each page-specific script omitted in turn: no uncaught exception; no focusable inert language/symbol/topology control; accordion content remains visible with controls conveyed as unavailable; all five proof stages remain visible; scholar fallback retains five links; normal language, accordion, selector, topology, proof, and CLF behavior remains unchanged.
- **Blocks user-directed research-content preparation:** no.

### S2-LOG-01

- **Severity:** P2
- **Category:** implementation-log reliability / inventory
- **File/location:** `revision/02_stage2_shared_architecture_implementation_log.md`, especially the closure-working-tree and remaining-issues statements
- **Observed result:** the log accurately reconstructs Stage 2 implementation time and `3a9c35f1…`, but still calls S2-01 through S2-05 current uncommitted work and says the sidecar remains in the index. At `bef939af…`, the closure is committed, the sidecar is absent from the index, `.gitignore` is tracked, and the tree is clean.
- **Cause:** no post-commit addendum was added after the combined Stage 2 closure/Stage 3 commit.
- **Exact repair:** append a clearly dated post-commit reconciliation naming `bef939af10582d17dff5de234b1624d5aec08793`, its parent `3a9c35f1…`, the committed S2-01 through S2-05 paths, clean working tree, zero tracked/untracked sidecars, and retained S2-06 deferral. Preserve the historical implementation-time account but label every formerly “current” working-tree statement as historical. Replace glob syntax-check wording with the explicit per-file loop.
- **Acceptance test:** Git facts in the addendum equal `git rev-parse`, `git diff --name-status 3a9c35f1…bef939af…`, `git status --porcelain`, `git ls-files | rg 'Zone.Identifier$'`, and the per-file syntax loop; no sentence implies that the current candidate still needs the sidecar staged.
- **Blocks user-directed research-content preparation:** no.

### S3-LOG-01

- **Severity:** P2
- **Category:** implementation-log reliability / final scope / test scope
- **File/location:** `revision/03_stage3_visual_accessibility_implementation_log.md`, especially Sections 18, 22–24, and 28
- **Observed result:** the Stage 3 authorship list and implementation-time evidence are largely reliable, but the “combined current working-tree scope,” untracked-file list, and index-visible sidecar statement are false for the audited committed candidate. `node --check js/*.js` also does not express a reproducible per-file loop even though all current files independently pass.
- **Cause:** the log was finalized before the user-owned commit and was not reconciled afterward.
- **Exact repair:** add a post-commit section naming `bef939af…`, its direct parent, the exact 16-path range, current 35-file inventory, clean tree, removed sidecar, tracked `.gitignore`, supplied-audit classification, Stage 2-closure versus Stage 3-authorship split, and the explicit seven-file syntax loop. Do not rewrite the honest historical limitations; mark them implementation-time evidence.
- **Acceptance test:** every current-state inventory statement matches Git output; the log does not call tracked files untracked; the sidecar is not said to remain in the index; the syntax command visibly iterates all seven files; declared browser/print/screen-reader limitations remain accurately scoped to implementation time.
- **Blocks user-directed research-content preparation:** no.

### S3-EV-01

- **Severity:** P3
- **Category:** remaining verification evidence
- **File/location:** test evidence only; no source file is presently identified as defective
- **Observed result:** this audit browser-confirmed the desktop route/state/keyboard matrix, but could not obtain actual 320/375/768/1024 computed layouts, forced-colors rendering, graphical print pagination, or screen-reader speech.
- **Cause:** those controls were unavailable in the Work browser surface.
- **Exact repair:** in a later non-mutating verification task, run the five fixed pages and representative scholar states at 320, 375, 768, 1024, and desktop in both languages; measure document `scrollWidth`, sticky-bar height versus anchor offset, focused-element clipping, and local formula overflow; inspect forced colors, print-to-PDF output, and at least one screen reader. Make no code change unless a measured failure is found.
- **Acceptance test:** a result matrix records route, language, viewport, active state, document/client width, sticky/anchor clearance, focus visibility, print section presence, and screen-reader names/states, with no hidden content or page-level overflow.
- **Blocks user-directed research-content preparation:** no.

No P0 or P1 repair remains. Intentionally absent Tang and Jin pages are not defects.

## 16. Readiness for user-directed Tang/Jin content preparation

The candidate is ready for **research-content preparation**, not automatic page generation.

The present architecture supplies stable routes, shared bilingual state, a central scholar-data source, accessible components, metadata patterns, print rules, and preserved proof/formula behavior. None of the P2 repairs changes the scholarly evidentiary basis, so they do not block preparation of an approved content specification.

Before any `research-3.html`, `research-4.html`, publication/resource page, timeline, or network implementation, the user should approve a source-and-claim specification that records:

- exact primary/secondary source and page/location;
- authority form, transliteration, date, title, and institution;
- permission status for private, archival, conference-derived, or non-redistributable material;
- claim status: established fact, formal reconstruction, interpretive thesis, ongoing research, or planned investigation;
- exact Chinese and English wording or translation constraints;
- formulas/notation and whether they are historical transcription or modern explanation;
- uncertainty, counterevidence, and open questions;
- permitted links, citation form, and image/scan rights.

The three P2 repairs should be closed before implementation pages are merged, but they need not delay the user’s evidentiary review.

## 17. Suggested next Codex task

Prepare one **user-approved bilingual source-and-claim specification** for the proposed Tang Tsao-Chen/Tang Zaozhen and Jin Yuelin research material.

The task should use only the user’s notes, designated primary sources, approved secondary sources, and explicitly permitted private or conference-derived information. It should output structured claim tables, citations, epistemic labels, proposed bilingual wording constraints, unresolved questions, and rights/provenance notes.

It must not create `research-3.html`, `research-4.html`, Resources, Timeline, Network, or other public pages, and it must not strengthen claims beyond the approved evidence. Page implementation should be a separate later task after the specification and the bounded P2 closure repairs are approved.
