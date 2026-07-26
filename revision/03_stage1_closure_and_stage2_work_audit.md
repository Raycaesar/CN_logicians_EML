# Stage 1 Closure and Stage 2 Shared-Architecture Work Audit

Audit date: 2026-07-26  
Repository: [Raycaesar/CN_logicians_EML](https://github.com/Raycaesar/CN_logicians_EML)  
Candidate branch: [`controlled-modernization`](https://github.com/Raycaesar/CN_logicians_EML/tree/controlled-modernization)

## 1. Executive verdict

`PASS SUBJECT TO LOCAL CONTROLLED REPAIRS`

The current candidate closes RA-01 through RA-04 and successfully delivers the central Stage 2 objective: one small shared runtime, shared research/profile styles, page-specific programs, and one synchronous local data module for the five query-routed scholar profiles. The current pages, routes, reviewed prose, proof formulas, interactive state, portrait order, and normal KaTeX behavior remain intact.

No P0 or P1 defect was found. Six bounded P2 findings remain:

1. a newly tracked Windows `Zone.Identifier` sidecar accompanies the previous Work report;
2. the Stage 2 log describes implementation-time working-tree scope but incorrectly says the Work report and that sidecar are not in the committed candidate;
3. extracted profile CSS changes the scholar and `CLF.html` navigation from sticky to static and also changes two computed flex properties;
4. a missing shared scholar-data/runtime script can leave the JavaScript-enabled scholar page without a readable main state;
5. twelve unused Theme II translation entries duplicate proof material that is now authoritative in static HTML; and
6. `CLF.html` and the generic Ladd-Franklin record remain two separately editable content surfaces.

The first five are compact local repairs. The sixth is a documented, nonblocking content-governance decision and must not be “fixed” by deleting or redirecting `CLF.html` without user approval.

Stage 2 did not create or begin Theme III, Theme IV, Tang Tsao-Chen, Jin Yuelin, Resources, Timeline, Network, Method, or other new research-content pages. It introduced no framework, bundler, backend, package runtime, fetch-based data path, or client-side router.

Evidence classification used below:

- **Browser-confirmed:** exercised against the current commit, and where stated the prior Stage 1 commit, through a real browser.
- **VM-confirmed:** exercised in a dependency-free JavaScript VM with controlled failure conditions.
- **Source-confirmed:** established from Git objects, hashes, static source, and local static-server delivery.
- **Not available:** actual 768/375/320 browser viewport rendering and screen-reader speech output; the browser surface had a fixed desktop viewport and exposed no viewport emulation.

## 2. Candidate commits and comparison baselines

| Role | Commit | Relationship and use |
|---|---|---|
| Original pre-modernization baseline | [`63baa257fc841332c7de158c989ccb6675ab4059`](https://github.com/Raycaesar/CN_logicians_EML/commit/63baa257fc841332c7de158c989ccb6675ab4059) | `origin/main`; merge base for both candidate commits |
| Prior Stage 1 behavioral/content baseline | [`8b505d46ae303fd34eb89a1104d7b1fa2d01a978`](https://github.com/Raycaesar/CN_logicians_EML/commit/8b505d46ae303fd34eb89a1104d7b1fa2d01a978) | Parent of current HEAD; direct preservation baseline |
| Current implementation under audit | [`3a9c35f1e207f56cf18bf2f58e5cbb374a69a57f`](https://github.com/Raycaesar/CN_logicians_EML/commit/3a9c35f1e207f56cf18bf2f58e5cbb374a69a57f) | `controlled-modernization` HEAD; one commit after the Stage 1 candidate |

The ancestry is linear:

```text
63baa257 (main) -> 8b505d46 (Stage 1 candidate) -> 3a9c35f1 (current Stage 2 candidate)
```

The local audit clone was clean. The current candidate was checked by commit-qualified raw rendering, not by the older GitHub Pages deployment from `main`.

### Exact `8b505d46..3a9c35f1` path inventory

| Status | Path |
|---|---|
| Modified | `AGENTS.md` |
| Modified | `CLF.html` |
| Added | `css/research.css` |
| Added | `css/scholar.css` |
| Modified | `index.html` |
| Added | `js/clf.js` |
| Added | `js/home.js` |
| Added | `js/research-1.js` |
| Added | `js/research-2.js` |
| Added | `js/scholar-page.js` |
| Added | `js/scholars-data.js` |
| Modified | `research-1.html` |
| Modified | `research-2.html` |
| Modified | `revision/01_stage1_p1_repairs_implementation_log.md` |
| Added | `revision/02_stage1_p1_repairs_work_reaudit.md` |
| Added | `revision/02_stage1_p1_repairs_work_reaudit.md:Zone.Identifier` |
| Added | `revision/02_stage2_shared_architecture_implementation_log.md` |
| Deleted | `revision/CN_logicians_EML_repository_audit.md:Zone.Identifier` |
| Modified | `scholar.html` |
| Modified | `script.js` |

There are no portrait changes in this range. The only deletion is the intended original audit sidecar.

## 3. Stage 1 closure repair verification

### RA-01 — original audit sidecar

**Result: verified, with a separate new sidecar finding.**

- `revision/CN_logicians_EML_repository_audit.md:Zone.Identifier` is absent from the current tree.
- No legitimate file was deleted.
- `revision/CN_logicians_EML_repository_audit.md` remains present.
- Its current SHA-256 is `180cb9b9f5c3cbc7b0e9ddd6936d0bbbcaf83c13836f6f91c6e078ea67b181e7`, exactly matching the blob at `8b505d46`.
- `README.md` and `style.css` likewise retain their Stage 1 hashes.

A different tracked sidecar now exists at `revision/02_stage1_p1_repairs_work_reaudit.md:Zone.Identifier`. It is a 382-byte Windows transfer metadata file and contains transfer-origin metadata that should not be committed. This does not undo the literal RA-01 deletion, but it repeats the underlying repository-hygiene problem; see S2-01.

### RA-02 — operative audit path

**Result: verified.**

The only `AGENTS.md` change from the Stage 1 candidate is:

```diff
- revision/00_CN_logicians_EML_repository_audit.md
+ revision/CN_logicians_EML_repository_audit.md
```

No operative reference to the nonexistent `00_...` alias remains. No other policy changed.

### RA-03 — Stage 1 implementation-log precision

**Result: verified.**

The revised Stage 1 log now:

- distinguishes the eight Stage 1 website implementation files from repository-support files;
- identifies `AGENTS.md` and the implementation log as repository-support files;
- identifies the original audit separately and records its hash;
- records the former sidecar rather than concealing it;
- states the exact 12-path `main..8b505d46` inventory;
- distinguishes implementation-time HEAD `63baa257...` from committed Stage 1 candidate `8b505d46...`;
- explains that no-argument `git diff --check` tested the unstaged working tree against the index, not a branch range; and
- records reproducible route, portrait, structural, behavior, and formula scopes.

Its references to closure changes as “uncommitted” describe the implementation-time state. The Stage 2 log should have added the final packaging state after commit; that separate omission is S2-02.

### RA-04 — KaTeX-unavailable path and notice scoping

**Result: verified.**

Source and browser checks establish:

- failure presentation is scoped to `#math-fallback`;
- `showMathFallbackNotice()` only unhides that notice;
- no class is added to the root `<html>`;
- normal browser-computed root margin remained `0`, with ordinary page text color intact;
- the notice is hidden during normal rendering;
- the Chinese/English language callback updates the notice text;
- the raw TeX root is not replaced or cleared when the renderer is missing;
- missing and throwing renderer cases return `false` without an escaping exception;
- a successful root is marked once and a second call does not re-render it; and
- proof first reveal, topology updates, and language replacement still render dynamically in the normal browser path.

The controlled VM results were:

| Case | Result |
|---|---|
| Renderer missing | `false`; localized notice available; raw TeX unchanged; no escaped exception |
| Renderer throws | `false`; notice shown; raw TeX retained; warning contained; no escaped exception |
| Renderer available | first and second calls return `true`; renderer called once; root marked |

The real browser did not expose request blocking, so CDN-unavailable behavior is VM- and source-confirmed rather than browser-confirmed. The normal KaTeX path is browser-confirmed. The proof source segment is byte-identical to the prior candidate, so no formula or proof wording changed.

## 4. Stage 2 scope integrity

Stage 2 remained an architecture refactor in its implementation content. It did not:

- redesign the site;
- rewrite or strengthen scholarly prose;
- replace supplied research with public-web content;
- create Theme III or Theme IV;
- create Tang or Jin research pages;
- create Resources, Timeline, Network, Method, or other content pages;
- alter the five-stage proof or its formulas;
- redesign the Theme I symbol selector;
- redesign the proof stepper;
- replace the topology mnemonic with a different mathematical model;
- rename any HTML route or scholar ID;
- delete or redirect `CLF.html`;
- modify any portrait binary;
- add a framework, bundler, backend, package manifest, module loader, router, or runtime dependency; or
- introduce asynchronous data loading or a `file://`-hostile fetch path.

### Unexpected scope or preservation deviations

1. **New tracked metadata sidecar:** `revision/02_stage1_p1_repairs_work_reaudit.md:Zone.Identifier` is not an implementation asset and should not be in the candidate.
2. **Profile navigation behavior:** `css/scholar.css` explicitly resets three values that the prior pages inherited from `style.css`:
   - `position: sticky` → `static`;
   - `flex-wrap: wrap` → `nowrap`;
   - `gap: 12px 16px` → `normal`.

The first change is browser-visible when scrolling. The latter two do not cause a demonstrated desktop overflow and the two-item profile navigation still has ample narrow-width source space, but they are nonetheless unneeded departures from the prior computed style.

No other unexpected scope expansion was found.

## 5. Architecture inventory

### HTML pages

| File | Purpose | Loaded CSS | Loaded JavaScript/data | Shared or page-specific | Used and path-safe |
|---|---|---|---|---|---|
| `index.html` | Homepage, project overview, themes, publications, team | `style.css` | `script.js`, then `js/home.js` | Page-specific HTML over shared shell/runtime | Yes; root route and `index.html`; all local paths relative |
| `research-1.html` | Theme I historical/logical essay and symbol selector | `style.css`, then `css/research.css` | `script.js`, then `js/research-1.js` | Page-specific content/program; research CSS shared with Theme II | Yes; all local paths relative |
| `research-2.html` | Theme II essay, proof stepper, topology mnemonic | `style.css`, `css/research.css`, KaTeX 0.16.8 CSS | deferred KaTeX core/auto-render; body-end `script.js`, then `js/research-2.js` | Page-specific content/program; shared runtime and research CSS | Yes; order is correct and paths are relative |
| `scholar.html` | Query-routed template, directory, not-found state, five profiles | `style.css`, then `css/scholar.css` | `script.js`, `js/scholars-data.js`, then `js/scholar-page.js` | Shared template plus authoritative local route data | Yes; order is required and correct |
| `CLF.html` | Standalone Ladd-Franklin route with unique visible content | `style.css`, then `css/scholar.css` | `script.js`, then `js/clf.js` | Standalone content; profile CSS/runtime shared | Yes; route preserved and relative paths safe |

No HTML file is unused or orphaned. `CLF.html` is a deliberate live route, not a redirect.

### CSS

| File | Purpose and consumers | Shared/page-specific | Actually used | Duplication and findings |
|---|---|---|---|---|
| `style.css` | Tokens, body, navigation, cards, accordion, focus, proof controls, overflow, footer, responsive and reduced-motion rules; all five pages | Shared | Yes | No competing shared stylesheet; some proof rules are only exercised on Theme II, acceptable for this project size |
| `css/research.css` | Shared research links/reference highlighting plus Theme I selector and Theme II topology styles; both research pages | Mixed shared/page-specific | Yes | Each research page downloads a small set of rules for the other; proportionate, not a second implementation |
| `css/scholar.css` | Common profile presentation, scholar portraits/directory, CLF color override; scholar and CLF pages | Shared profile CSS with generic-scholar additions | Yes | Replaces two large inline blocks; contains the erroneous navigation resets in S2-03 |

There are no remaining `<style>` blocks. One-off inline `style` attributes remain in reviewed research/proof markup. They are not repeated architecture and their preservation kept the proof/content diff bounded.

### JavaScript and local data

| File | Purpose | Pages | Shared or page-specific | Used, duplication, and order |
|---|---|---|---|---|
| `script.js` | `cnlogic.language` storage, language resolution/control, translations, accordions, root-scoped math lifecycle | All five | Shared | Used; one shared implementation; must precede every page program |
| `js/home.js` | Homepage bilingual dictionary and one-time initialization | Homepage | Page-specific | Used; initializes once, at body-end/DOMContentLoaded |
| `js/research-1.js` | Theme I dictionary, symbol data/selection, accordion and language initialization | Theme I | Page-specific | Used; one selector program and one page language initialization |
| `js/research-2.js` | Theme II dictionary, proof stepper, topology mnemonic, KaTeX orchestration | Theme II | Page-specific | Used; one page initialization; contains dead duplicate proof dictionary entries, S2-05 |
| `js/scholars-data.js` | Exactly five bilingual scholar records and portrait paths, exposed synchronously as `window.CNLogicScholars` | Scholar template | Local data module | Used; authoritative for all five query-routed profiles; precedes renderer |
| `js/scholar-page.js` | ID validation, profile/directory/not-found rendering, portrait controls and language updates | Scholar template | Page-specific template program | Used; depends on both preceding globals; missing-dependency fallback is S2-04 |
| `js/clf.js` | Standalone CLF dictionary and language initialization | `CLF.html` | Page-specific | Used; unique page text overlaps the generic Ladd subject but is not a duplicate runtime |

### Dependency and dead-code findings

- All seven JavaScript files pass `node --check`.
- All local scripts are classic scripts. No `type="module"` mismatch exists.
- Body-end local scripts intentionally omit `defer`; their parser order is deterministic.
- KaTeX core and auto-render are deferred in the head. Theme II waits for `DOMContentLoaded` before the initial math call, so the deferred libraries execute first.
- There are no circular imports, dynamic imports, fetch calls, client-side routes, or absolute-root local paths.
- No page initializes its language manager or accordion program twice.
- No stale inline script or inline CSS block remains after extraction.
- Twelve dead keys remain in `js/research-2.js`: `p_4_key_steps` and `p_4_step1` through `p_4_step5`, in both `zh` and `en`. No current `data-i18n`, `htmlKeys`, or program reference consumes them. They duplicate proof text whose authoritative version is static HTML.
- `currentLang` variables in Theme I, Theme II, and the scholar renderer mirror component state; they do not read/write storage or compete with the shared language manager.
- Every local HTML/CSS/JS/image URL resolved through a local static server. All requested route forms returned HTTP 200.

The resulting architecture is proportionate to a five-page static GitHub Pages project. Splitting `script.js` further into tiny language/accordion/math files is not necessary.

## 6. Content-preservation audit

### Independent comparison evidence

- Normalized visible text, excluding script/style blocks, is exactly equal between `8b505d46` and current HEAD for all five HTML files.
- The extracted Theme I, Theme II, and CLF scripts are exactly equal to their prior inline scripts after only common indentation and line-end whitespace normalization.
- The current scholar object is JSON-semantically identical to the prior inline five-record object.
- The entire static proof segment is byte-identical: SHA-256 `96ffcceb3a7e959795a29e0a3f59eab0df1a063860c4a81b162bf938ed6e7b27`.
- `README.md` is byte-identical to the prior candidate: SHA-256 `38db3a66b82762a3bf253942df4cb174525d6a756eea4d65ada91baed328aea9`.
- The original audit and all ten portraits retain their prior hashes.

### Required protected content

| Content area | Result | Difference classification |
|---|---|---|
| Homepage prose and team descriptions | Preserved exactly | Authorized mechanical movement only |
| Theme I historical and logical prose | Preserved in static text and exact extracted dictionary | Authorized mechanical movement only |
| Theme II historical and logical prose | Preserved in static text and exact extracted dictionary | Authorized mechanical movement only |
| Five proof stages and formulas | Static segment byte-identical | No textual difference |
| Ladd-Franklin notation qualifications and System D status | Preserved | No substantive difference |
| Eugene Shen chronology and characterization | Preserved | No substantive difference |
| Shen Yuting theorem scope, direction, attribution, and strict-equivalence rule | Preserved | No substantive difference |
| Parry and Wajsberg chronology | Preserved | No substantive difference |
| Tang names, dates, formal qualification, limitation, and priority wording | Preserved | No substantive difference |
| Jin interpretive-status language | Preserved | No substantive difference |
| Five biographies and contribution descriptions | Scholar object semantically identical | Authorized data movement only |
| Publication statuses | Preserved | No substantive difference |
| README scholarly claims | Byte-identical | No difference |
| `CLF.html` visible and bilingual content | Visible text and dictionary preserved | Authorized extraction only |

No accidental content drift and no unauthorized scholarly revision were found. Harmless normalization is limited to indentation and trailing-space removal in extracted JavaScript; it does not alter a string value. The dead proof dictionary entries are maintenance duplication, not public content drift.

## 7. Visual-preservation audit

### Desktop browser comparison

The prior Stage 1 and current candidates were rendered at a fixed browser viewport (`innerWidth` 1363 px; document client width 1348 px). Computed typography, colors, dimensions, spacing, cards, headings, body text, controls, portraits, and representative component bounds were compared.

| Route | Computed comparison |
|---|---|
| Homepage | No measured difference |
| Theme I | No measured difference |
| Theme II | No measured difference |
| `scholar.html?id=shen-yuting` | Three navigation properties differ: sticky→static, wrap→nowrap, `12px 16px` gap→normal |
| `CLF.html` | Same three navigation-property differences |

All five current pages had `scrollWidth == clientWidth == 1348` at desktop; no whole-page horizontal overflow was observed.

The sticky regression is browser-confirmed. After loading completed, both prior and current scholar pages had the same document height. Pressing End produced:

| Candidate | Scroll position | Navigation top | Computed position |
|---|---:|---:|---|
| Prior Stage 1 | 342 px | 0 px | `sticky` |
| Current Stage 2 | 342 px | -342 px | `static` |

Thus the current profile navigation scrolls away while the Stage 1 navigation remains fixed at the top. This is a bounded behavior drift, not a redesign or site break.

### 768/375/320 assessment

Actual narrow viewport emulation was unavailable. The following are source-confirmed:

- `style.css` is byte-identical to Stage 1, including 680 px and 360 px navigation/grid rules.
- Extracted research declaration values are preserved.
- cards can shrink through `min-width: 0`;
- the 320 px grid becomes a single `minmax(0, 1fr)` column;
- navigation and proof/topology/portrait controls retain wrapping rules;
- formula and proof lines retain local horizontal scrolling rather than requiring whole-page overflow;
- long publication items retain `overflow-wrap: anywhere`;
- portrait frames use `width: min(250px, 100%)`;
- reduced-motion rules remain unchanged; and
- the profile navigation has only a back link and language button, whose content does not approach the available narrow content width.

The profile `nowrap`/gap resets should nevertheless be removed because they are not equivalent to the prior cascade and weaken the shared responsive contract.

### Focus

Browser keyboard checks found visible 3 px focus outlines on:

- the language button;
- Theme I/II accordion buttons;
- scholar portrait controls; and
- the proof step moved to by Next.

The proof step uses a 4 px outline offset; ordinary controls use 3 px. Focus did not disappear during state changes.

No changed page width, colors, typography, card structure, hero presentation, portrait layout, proof presentation, topology shape, or section order was found beyond the profile-navigation behavior above.

## 8. Shared bilingual-state audit

### Browser-confirmed round trips

Chinese → English → Chinese returned to the exact initial language/title/hero/control state on:

- homepage;
- Theme I;
- Theme II;
- `CLF.html`;
- all five valid scholar profiles;
- missing scholar state;
- `id=unknown`; and
- encoded unknown `id=%3Cscript%3E`.

The valid scholar titles/names corresponded to the requested IDs in both languages. Missing and unknown states remained directory/not-found states and never substituted a scholar.

### Shared contract

| Check | Result |
|---|---|
| Storage key | `cnlogic.language`, unchanged |
| Accepted values | `zh`, `en`, unchanged |
| Chinese `html.lang` | `zh-Hans` |
| English `html.lang` | `en` |
| Toggle text/state/name | Updated consistently; `aria-pressed` false/true |
| Cross-page persistence | Browser-confirmed |
| Malformed stored value | VM-confirmed safe fallback to `zh` |
| Storage read failure | VM-confirmed safe fallback to `zh` |
| Storage write failure | VM-confirmed; page remains usable |
| `?lang=en` precedence | VM-confirmed |

### Component state across language changes

- Theme I accordion openness and non-default symbol selection were retained.
- Theme II accordion state, Step 3, Show-all mode, proof status, rendered formulas, and topology expression were retained.
- Scholar portrait index was retained; alt text, index announcement, and control labels changed language without returning to portrait 1.
- Missing/unknown route type remained unchanged.

There is one language manager and one storage implementation. Each page calls it once. A single click changes language once, and a single accordion activation changes its state once; no duplicate listeners or double initialization were observed.

Exact extracted-script and scholar-object comparisons provide the content evidence that long bilingual scholarly passages were not lost during extraction.

## 9. Shared accordion and page-program audit

### Accordions

All four Theme I and all six Theme II accordions were tested individually:

- initial post-initialization state was collapsed;
- Enter opened each;
- Space closed each;
- `aria-expanded` tracked the state;
- `aria-controls` resolved to an existing stable panel ID;
- each panel had `role="region"` and `aria-labelledby` pointing back to the button;
- `hidden` remained the inverse of expanded state;
- focus stayed on the activating button with a visible outline; and
- language switching did not reset or strand an open panel.

Native `button type="button"` semantics provide the keyboard operation. No competing page-local accordion implementation remains.

### Theme I selector

All four symbol buttons responded to pointer, Enter, and Space. The selected class/`aria-pressed`, title, modern reading, and description remained synchronized. Switching language with Antilogism selected retained that selection. The exact page program matches the Stage 1 inline source.

### Theme II proof stepper

Browser checks covered:

- initial Step 1;
- Next through Step 5;
- Previous;
- Reset;
- Show all;
- disabled and pressed states;
- completion status;
- repeated navigation;
- focus movement to the revealed step;
- Step 3 language switching;
- Show-all language switching; and
- one KaTeX rendering per first reveal without duplicate formula output.

The five static proof stages and all formulas remain unchanged.

### Theme II topology mnemonic

Pointer and keyboard sequences correctly accumulated notation:

```text
p
\Box(p)
\Diamond(\Box(p))
\Box(\Diamond(\Box(p)))
p  (Reset)
```

Each update contained one rendered KaTeX expression. The visual class represents only the most recent operator, while the text expression preserves the complete operation sequence. Both languages explicitly say the shape is a schematic notation mnemonic and does not compute a topological interior or closure.

### Portrait controls

All five routes were tested with Next and Previous by keyboard. Their first/second source order matched `js/scholars-data.js`, announcements changed from 1/2 to 2/2, localized alt text named the scholar, and Previous returned to the first image. After load, all ten images had nonzero natural dimensions and no visible error state.

No race or order failure was observed in any normal page program.

## 10. KaTeX architecture audit

| Requirement | Finding |
|---|---|
| One shared renderer | `CNLogic.renderMath` in `script.js`; no second wrapper |
| One intended initial path | `renderInitialMath()` once on DOMContentLoaded/ready state |
| Changed-root rendering | Translation callback renders only changed roots |
| Proof first reveal | Hidden `math-pending` steps render when first exposed |
| Topology updates | `#topo-log` is replaced with raw reviewed TeX, then rendered |
| Translation rendering | Browser-confirmed; proof/topology state retained |
| Duplicate prevention | Root marker prevents repeat rendering; browser counts stable |
| Readable fallback | VM/source-confirmed raw TeX and localized notice |
| Failure styling | Scoped to `#math-fallback`; root unaffected |
| CDN/version | KaTeX 0.16.8 URLs exactly unchanged |
| Load order | Deferred core, deferred auto-render, body-end local runtime/page program, DOMContentLoaded render |
| Module dependency | None; all scripts are classic |

Normal browser use produced no page-origin JavaScript errors during language, accordion, proof, topology, or portrait operations. Browser logs contained only unrelated extension-origin metadata errors.

The renderer call sites are bounded to:

- the Theme II initial content root;
- first-revealed proof steps;
- the changed topology status; and
- changed translation roots.

There is no duplicate auto-render initialization. The unused proof dictionary entries in S2-05 contain raw formulas but are never rendered and should be removed as dead data.

## 11. Scholar-data architecture audit

### Supported IDs and data integrity

Exactly five IDs exist, in the preserved order:

1. `shen-yuting`
2. `shen-youqian`
3. `tang-zaozhen`
4. `jin-yuelin`
5. `ladd-franklin`

For every record:

- `zh` and `en` objects are present;
- names, dates, titles, biography headings/content, contribution headings/content, publication headings, and publication arrays are present;
- publication arrays are dense and nonempty;
- the image array is dense and contains exactly two paths;
- both portrait paths exist and returned HTTP 200;
- portrait order is identical to the Stage 1 object; and
- the complete record is semantically identical to the prior candidate.

### Routing behavior

- Every valid ID rendered the correct person.
- Missing ID rendered a five-entry directory.
- unknown and encoded-unknown IDs rendered a not-found state and the directory.
- titles, language, controls, image labels, and content corresponded to the route.
- no state silently fell back to Shen Yuting or any other scholar.
- public query URLs are unchanged.

### Delivery model

`js/scholars-data.js` is synchronous classic JavaScript. There is no fetch, promise, module/CORS requirement, server-only path, or unnecessary `file://` assumption. Script order is explicit:

```text
script.js -> js/scholars-data.js -> js/scholar-page.js
```

This works under a local static server and relative GitHub Pages subpaths; commit-qualified browser rendering also succeeded.

The generic query-routed profiles have one authoritative data source. `CLF.html`, however, remains a separate standalone Ladd-Franklin content/dictionary surface with unique additional material. That protected route is not a competing route renderer, but it is a continuing content-parity maintenance risk; see S2-06.

## 12. No-JavaScript and failure-mode audit

| Check | Result | Evidence |
|---|---|---|
| Static navigation readable | Pass on all pages | Source-confirmed |
| Homepage/research/CLF long-form content present | Pass | Source and no-script markup inspection |
| All five proof stages present without JS | Pass | Byte-identical static proof source |
| Proof hiding only after successful initialization | Pass | Source-confirmed; controls initially hidden |
| Proof initialization failure restores full proof | Pass | Source/VM logic |
| No unusable proof controls on failure | Pass | navigation remains/returns hidden |
| Research pages blank if shared JS fails | No; essays and proof remain | Source-confirmed |
| KaTeX failure preserves raw notation | Pass | VM/source-confirmed |
| Scholar no-JS behavior | Bilingual five-link directory | Source-confirmed `<noscript>` |
| Unknown scholar behavior | Readable not-found state; no wrong person | Browser-confirmed |

One partial-failure gap remains. With JavaScript enabled, both `#route-message` and `#profile-content` are initially hidden. If `script.js`, `js/scholars-data.js`, or the page renderer fails to load, the `<noscript>` directory does not apply and no readable scholar main state becomes visible. Normal delivery is correct, but this is weaker graceful degradation than the research pages and is an extraction-related dependency risk; see S2-04.

Actual browser JavaScript disabling, CDN request blocking, and screen-reader speech output were not available. Assertions about those conditions are explicitly source- or VM-confirmed, not represented as browser observations.

## 13. Implementation-log reliability

Audit target: `revision/02_stage2_shared_architecture_implementation_log.md`.

| Major claim | Classification | Audit result |
|---|---|---|
| Static vanilla architecture; no framework/backend/build | **Verified** | Tree and source confirm |
| RA-01–RA-04 implementation | **Verified** | Original closure repairs work; new unrelated sidecar remains |
| Post-Stage-2 architecture inventory | **Verified** | CSS/JS/data files and consumers match |
| “Work report and sidecar are not part of committed candidate” | **Incorrect** | Both are tracked in current HEAD |
| Created/modified/deleted inventory as final branch inventory | **Partially verified** | Accurate as implementation-time authorship categories, not as the actual 20-path current commit diff |
| Shared CSS preserves former profile navigation | **Incorrect** | Prior computed values were sticky/wrap/gapped; current CSS resets them |
| One shared language manager | **Verified** | Source and browser behavior confirm |
| One shared accordion implementation | **Verified** | Source and ten browser-tested accordions confirm |
| KaTeX lifecycle and failure behavior | **Verified** | Normal browser path plus controlled VM failures |
| Exact five-record scholar extraction | **Verified** | Semantic object equality and route/image matrix |
| Inline-program extraction | **Verified** | Normalized exact script comparisons |
| No-JS static research/proof shell | **Verified** | Source inspection |
| Full scholarly/content preservation | **Verified** | Visible text, script, object, README, proof, and portrait comparisons |
| Route/behavior matrix | **Verified independently** | Browser and local server reproduced the material outcomes |
| Commands and scopes in test section | **Partially verified** | Commands/scopes are concrete and honest; temporary harness files are not retained, but independent checks reproduced their outcomes |
| Browser/viewport checks unavailable during implementation | **Verified as an honest limitation** | The log does not falsely claim them as passed |
| Responsive policies unchanged | **Incorrect in part** | Shared `style.css` is unchanged, but profile nav resets change the inherited policy |
| Deferred Tang/Jin pages | **Verified** | No page or placeholder exists |
| Final “ready for Work Max re-audit” verdict | **Verified** | Re-audit was appropriate; current P2s require closure before treating the record as final |

The log does state actual commands and their scopes, including the important distinction between no-argument working-tree `git diff --check` and a branch-range check. It does not claim a real browser, narrow viewport, or screen-reader pass.

The current range `8b505d46..3a9c35f1` produces `git diff --check` diagnostics for the two-space Markdown hard breaks in the supplied Work report. Those are intentional Markdown line breaks, not source-code defects. The implementation log did not claim that supplied untracked report was part of its per-created-file whitespace scope.

The log’s content-preservation verdict is justified. Its final commit inventory and profile visual-parity statements are not.

## 14. Protected-boundary audit

| Protected boundary | Result |
|---|---|
| Public filenames and routes | Preserved |
| Five scholar IDs | Preserved |
| `CLF.html` | Present; not redirected or deleted |
| Portrait files, paths, order, binaries | Preserved; all ten hashes match |
| Original audit Markdown | Preserved byte-for-byte |
| Homepage, research, scholar, team, README and CLF claims | Preserved |
| Proof formulas and inference wording | Preserved byte-for-byte in static proof |
| Theme I selector design | Preserved |
| Proof-stepper design and behavior | Preserved |
| Topology mnemonic model | Preserved |
| KaTeX CDN/version | Preserved |
| Theme III/IV or Tang/Jin pages | Not created |
| Resources/Timeline/Network/Method pages | Not created |
| Public-web replacement research | None introduced |
| Private scans/archives | None added |
| Framework/bundler/backend/router/package runtime | None introduced |

The only repository-boundary expansion is the tracked Work-report metadata sidecar. The only public behavior drift is profile navigation stickiness.

## 15. Remaining repair register

### S2-01 — tracked Work-report metadata sidecar

- **Severity:** P2
- **Category:** Repository hygiene / metadata exposure
- **File/location:** `revision/02_stage1_p1_repairs_work_reaudit.md:Zone.Identifier`
- **Observed behavior:** A 382-byte Windows transfer sidecar is tracked. It contains transfer-origin metadata and a URL-bearing record unrelated to the website or audit prose.
- **Cause:** The supplied file’s filesystem metadata sidecar was included in the final commit even though the implementation log treated it as untracked input.
- **Exact repair:** Delete only this sidecar from version control. Preserve `revision/02_stage1_p1_repairs_work_reaudit.md`.
- **Acceptance test:** `git ls-files | rg 'Zone\\.Identifier$'` returns no path; both audit Markdown files remain; their hashes/content are unchanged.
- **Blocks later research-content stage:** No, but remove it before the next repository change.

### S2-02 — Stage 2 log does not describe the committed candidate

- **Severity:** P2
- **Category:** Log reliability / auditability
- **File/location:** `revision/02_stage2_shared_architecture_implementation_log.md`, especially §§2, 6–8, 19 and 22
- **Observed behavior:** The log says the Work report and its sidecar are not part of the committed candidate, while current HEAD tracks both. It records `8b505d46` as implementation-time HEAD but never records final candidate `3a9c35f1`. It also claims profile visual policies were unchanged.
- **Cause:** The log was written against an uncommitted working tree and was not given a post-commit inventory reconciliation.
- **Exact repair:** Add a clearly labeled post-commit reconciliation that records current/pre-repair commit `3a9c35f1`, its parent, the exact 20-path diff, the provenance of the supplied Work report, removal of S2-01, and the profile-nav correction from S2-03. Preserve historical implementation-time statements but label them as such. Do not claim a future repair commit SHA before it exists.
- **Acceptance test:** The revised log’s committed inventory exactly matches `git diff --name-status 8b505d46..<repaired HEAD>`; it distinguishes Stage 1 closure, Stage 2 source, supplied audit material, and cleanup; no statement says an actually tracked file is untracked.
- **Blocks later research-content stage:** No; it blocks treating the implementation log as a fully reliable final record.

### S2-03 — profile navigation is no longer sticky

- **Severity:** P2
- **Category:** Visual/behavior preservation
- **File/location:** `css/scholar.css`, `.profile-page nav` and `.profile-page .nav-container`
- **Observed behavior:** Scholar and CLF navigation changed from computed `sticky`, `wrap`, and `12px 16px` gap to `static`, `nowrap`, and `normal`. Browser scrolling confirms current navigation leaves the viewport while Stage 1 remains at top.
- **Cause:** Extraction added explicit “reset” declarations based on an incorrect reading of the prior CSS cascade; the inline profile rules had not overridden those inherited shared properties.
- **Exact repair:** Remove `position: static`, `flex-wrap: nowrap`, and `gap: normal`. Retain only the profile declarations that existed in the prior inline rule, such as the 900 px max width and padding.
- **Acceptance test:** On both `scholar.html?id=shen-yuting` and `CLF.html`, computed navigation is `position: sticky`, nav-container is `flex-wrap: wrap` with `12px 16px` gap, End-key scrolling leaves nav top at 0, desktop top-of-page geometry remains equivalent, and no 320/375/768 whole-page overflow appears.
- **Blocks later research-content stage:** No, but it should be repaired in the Stage 2 closure patch.

### S2-04 — scholar dependency failure can leave an empty main state

- **Severity:** P2
- **Category:** Failure-mode resilience
- **File/location:** `scholar.html` initial hidden states; `js/scholar-page.js` dependency assumptions
- **Observed behavior:** Normal and no-JS routes are readable, but with JavaScript enabled and a missing shared runtime/data/page script, both normal route sections can remain hidden while `<noscript>` is inactive.
- **Cause:** The extracted multi-file architecture has no visible-by-default runtime-failure state and dereferences `window.CNLogicScholars`/`CNLogic` without a guarded fallback.
- **Exact repair:** Provide a static, readable bilingual directory/failure section that remains visible until successful scholar initialization, then hide it only after dependencies and route rendering succeed. Add explicit dependency guards. Do not default to any person.
- **Acceptance test:** Block each of `script.js`, `js/scholars-data.js`, and `js/scholar-page.js` in turn. The page must show a readable bilingual directory/failure state with five valid links, never a blank main area or wrong scholar. Normal valid/missing/unknown routes and portrait controls must remain unchanged.
- **Blocks later research-content stage:** No.

### S2-05 — unused duplicate proof translations

- **Severity:** P2
- **Category:** Dead data / scholarly maintenance risk
- **File/location:** `js/research-2.js`, both language objects: `p_4_key_steps`, `p_4_step1`–`p_4_step5`
- **Observed behavior:** Twelve long HTML strings duplicate proof content but are not referenced by HTML, `htmlKeys`, or JavaScript.
- **Cause:** The former inline dictionary was moved mechanically after Stage 1 made the static five-step HTML authoritative.
- **Exact repair:** Delete only those twelve unused properties. Do not alter the static proof sections, live proof UI strings, or any formula.
- **Acceptance test:** Repository search finds none of those keys; JavaScript syntax passes; the proof static-segment hash remains unchanged; Step 1–5, translation at Step 3 and Show-all, and KaTeX counts match the current candidate.
- **Blocks later research-content stage:** No.

### S2-06 — two editable Ladd-Franklin content surfaces

- **Severity:** P2
- **Category:** Content architecture / maintenance
- **File/location:** `CLF.html` + `js/clf.js`; `js/scholars-data.js` record `ladd-franklin`
- **Observed behavior:** The generic Ladd profile and standalone CLF page concern the same scholar but contain different scopes and independently maintained bilingual prose.
- **Cause:** Stage 2 correctly preserved unique public content and route behavior rather than forcing an unauthorized merge, but no canonical/parity policy now governs the overlap.
- **Exact repair:** Do not delete, redirect, or silently merge either route. First obtain user approval for a field-level parity specification identifying shared facts, CLF-only material, and the canonical source for each claim. A later bounded refactor may share only approved identical fields while preserving both URLs and all unique visible content.
- **Acceptance test:** A user-approved parity map exists; both URLs remain stable; every existing sentence is accounted for as shared, route-specific, or intentionally revised with source approval; bilingual and no-JS behavior remains readable.
- **Blocks later research-content stage:** No. It is relevant to later content governance, not Tang/Jin page implementation.

## 16. Readiness for the user-directed research-content stage

There is no remaining P0/P1 defect and no evidence that Stage 2 altered the project’s scholarship or broke a current feature. The architecture is suitable for later lightweight static-page growth.

Before repository implementation of new research content, the compact S2-01 through S2-05 closure repairs should be completed and rechecked. S2-06 requires a user-approved content decision and need not be bundled into that mechanical patch.

Tang Tsao-Chen and Jin Yuelin pages remain intentionally absent. Their absence is not a defect. The next content phase must begin with a user-approved source and claim specification, not with generated HTML or public-web replacement prose. That specification should separate:

- established historical facts;
- exact formal claims and limitations;
- interpretive theses;
- unresolved questions;
- permitted bilingual wording;
- required citations and source locations; and
- formulations that must not be strengthened.

Only after user approval of that specification should page structure or substantive prose be implemented.

## 17. Suggested next Codex task

**Prepare a user-approved Tang Tsao-Chen and Jin Yuelin source-and-claim specification.**

The task should:

1. accept only user-designated notes, primary sources, and approved secondary sources;
2. produce a claim ledger for each proposed page with source, status, exact names/dates/transliterations, qualification, and Chinese/English wording constraints;
3. identify unresolved claims and prohibited overstatements;
4. specify section-level content boundaries and citation requirements;
5. request explicit user approval of the ledger; and
6. stop before creating `research-3.html`, `research-4.html`, navigation links, or finished scholarly prose.

The bounded Stage 2 closure repairs in the register can be executed separately before any approved research-page implementation.
