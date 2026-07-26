# Work Max read-only re-audit: CN_logicians_EML Stage 1 P1 repairs

Audit date: 2026-07-26  
Repository: [Raycaesar/CN_logicians_EML](https://github.com/Raycaesar/CN_logicians_EML)  
Candidate: [`controlled-modernization`](https://github.com/Raycaesar/CN_logicians_EML/tree/controlled-modernization)  
Baseline: [`main`](https://github.com/Raycaesar/CN_logicians_EML/tree/main)

## 1. Executive verdict

**PASS SUBJECT TO LOCAL CONTROLLED REPAIRS**

The candidate branch closes the Stage 1 P1 programme in substance. I found no remaining P0 or P1 defect in the repaired routes, current interactive features, mathematical presentation, or reviewed scholarly claims. In a direct candidate-branch browser preview:

- all five supported scholar routes displayed the correct profiles;
- missing, unknown, and encoded-unknown scholar IDs produced deliberate directory/not-found states rather than a silent Shen Yuting fallback;
- all ten Theme I/II accordions, all portrait controls, the Theme I symbol selector, the topology mnemonic, language switching, and the five-stage proof stepper worked by keyboard and pointer;
- proof state and portrait state survived language changes;
- newly revealed and dynamically replaced mathematics rendered without duplicate KaTeX markup or page-generated console errors; and
- the candidate retained the required public routes, query IDs, portrait binaries, historical proof sequence, and deferred-stage boundaries.

Four bounded P2 defects remain:

1. an accidental 25-byte Windows `Zone.Identifier` sidecar is tracked;
2. `AGENTS.md` points future agents to a nonexistent `revision/00_...` audit path;
3. the implementation log's changed/created-file inventory does not match the actual branch diff; and
4. the KaTeX-unavailable state applies the notice class to the root `<html>` element, causing an avoidable failure-mode style collision.

These are local closure repairs. They do not require reopening the Stage 1 scholarly review, changing the formal derivation, modifying portraits, or beginning Stage 2.

### Evidence distinction

| Evidence plane | Use in this report |
|---|---|
| Candidate source | Local read-only checkout at candidate HEAD; comparison against the candidate's exact parent/base commit |
| Candidate browser behavior | Direct branch preview through `raw.githack.com`, not the public GitHub Pages deployment |
| Old public deployment | Checked only to confirm that it still reflects the unrepaired baseline; never used as evidence of candidate behavior |
| Source-only checks | KaTeX-CDN interruption, JavaScript-disabled startup, forced portrait-load failure, malformed storage, reduced-motion emulation, and 320/375/768 px behavior where the available browser could not supply the required control |

## 2. Candidate branch and comparison baseline

### Exact branch objects

| Role | Commit | Relationship |
|---|---|---|
| Candidate HEAD | [`8b505d46ae303fd34eb89a1104d7b1fa2d01a978`](https://github.com/Raycaesar/CN_logicians_EML/commit/8b505d46ae303fd34eb89a1104d7b1fa2d01a978) | `controlled-modernization`; commit subject `refine page` |
| Baseline HEAD | [`63baa257fc841332c7de158c989ccb6675ab4059`](https://github.com/Raycaesar/CN_logicians_EML/commit/63baa257fc841332c7de158c989ccb6675ab4059) | current `main`; exact parent and merge base of the candidate |

The candidate is one commit ahead and zero commits behind this baseline. The comparison is therefore reliable and unambiguous: [`main...controlled-modernization`](https://github.com/Raycaesar/CN_logicians_EML/compare/main...controlled-modernization).

### Actual file-level branch diff

| Status | Path |
|---|---|
| Added | `AGENTS.md` |
| Modified | `CLF.html` |
| Modified | `README.md` |
| Modified | `index.html` |
| Modified | `research-1.html` |
| Modified | `research-2.html` |
| Added | `revision/01_stage1_p1_repairs_implementation_log.md` |
| Added | `revision/CN_logicians_EML_repository_audit.md` |
| Added | `revision/CN_logicians_EML_repository_audit.md:Zone.Identifier` |
| Modified | `scholar.html` |
| Modified | `script.js` |
| Modified | `style.css` |

No package manifest, lockfile, dependency tree, build output, archive, scan, private source, test harness, generated website bundle, or Stage 2 directory was added. The sole unexpected generated artifact is the `Zone.Identifier` sidecar identified in RA-01.

### Original-audit SHA discrepancy

The original audit names `63baa257952af57d73768b16518845097c625d55`, but that full object does not exist in the available repository history. The actual baseline is `63baa257fc841332c7de158c989ccb6675ab4059`. Both share the displayed seven-character prefix `63baa25`; the latter is the current `main`, the candidate's exact parent, and the commit whose files exhibit the pre-repair defects documented by the audit.

This is best treated as a harmless long-SHA transcription error. It does not impair comparison reliability because:

- the candidate-parent relationship establishes the exact pre-repair tree;
- the audit's source descriptions match that tree;
- the candidate changes are a single-commit diff from it; and
- the audit file on the candidate is byte-identical to the previously delivered audit artifact (SHA-256 `180cb9b9f5c3cbc7b0e9ddd6936d0bbbcaf83c13836f6f91c6e078ea67b181e7`).

### Public deployment distinction

The public site at [raycaesar.github.io/CN_logicians_EML](https://raycaesar.github.io/CN_logicians_EML/) still behaves like `main`. For example, the public `scholar.html?id=unknown` silently displayed Shen Yuting during this audit. The same route in the candidate preview displayed the intended not-found state. The public result is evidence that deployment has not moved to the candidate; it is not a candidate defect.

## 3. Implementation-log reliability

The implementation log is generally reliable about the repairs themselves, but not fully reliable as a branch inventory or as proof of browser behavior. Its own limitations section correctly says that no real browser was available during implementation. This re-audit independently filled most of that gap.

### Significant-claim classification

| Log claim group | Classification | Independent result |
|---|---|---|
| Homepage closing markup, accepted-status text, and dummy-link removal | verified | Parsed cleanly; publication is non-link text and remains `[Accepted by AWPL]`/`[AWPL 已接收]`. |
| Five known scholar IDs plus distinct missing/unknown states | verified | All requested route forms, including an encoded unknown, were browser-tested. |
| Portrait buttons, localized alt/index, reserved space, state preservation | verified | Pointer, Space activation, next/previous behavior, language preservation, image completion, dimensions, and accessible DOM were checked. |
| Portrait-load error state | partially verified | The source path is defensive and preserves the frame; no browser request-blocking control was available to force a real failure. |
| Theme I/II accessible accordions | verified | All ten accordions passed Enter/Space, state, relationship, visibility, focus, and bilingual-state tests. |
| Shared bilingual persistence, document title/lang, control state | verified | Tested across all current pages and all scholar route states. |
| Storage-unavailable and malformed-storage safety | partially verified | Source independently confirms normalization and `try`/`catch`; the browser could not expose storage-denial controls. |
| KaTeX initial/change-root/dynamic rendering lifecycle | verified | Normal browser rendering, topology updates, first proof reveal, repeated navigation, and language changes passed. |
| KaTeX-unavailable fallback | partially verified | Raw-TeX preservation and notice behavior are supported by source control flow; actual CDN blocking was unavailable. RA-04 identifies a small failure-state styling defect. |
| Topology component retitled as a mnemonic and state made consistent | verified | Browser-tested with mixed operation sequences, language changes, Reset, and keyboard use. |
| Stage 1B Ladd-Franklin/Eugene Shen corrections | verified | Candidate Theme I and profiles use compatible, bounded formulations. |
| Stage 1B Shen/Lewis/Becker/Parry/Wajsberg corrections | verified | Direction, base, credit, chronology, proof provenance, and open-influence wording match the audit specifications. |
| Stage 1B Tang and Jin corrections | verified | Names, dates, formal scope, priority, institutional roles, interpretive caution, publication status, and team wording pass. |
| Five-stage proof preserved by formula hash | verified | The displayed formula sequence and line-level formulas match `main`; presentation containers and historical qualification changed, not the derivation. |
| Proof-stepper interaction/fallback contract | verified, with source-only failure paths | Full normal interaction was browser-tested; no-JavaScript and initialization failure are independently supported by static markup and control flow. |
| Responsive behavior at four conceptual widths | partially verified | Desktop dimensions were measured in the browser; 320, 375, and 768 px could only be source-audited because the browser exposed no viewport emulation. |
| Screen-reader behavior | partially verified | Accessible DOM snapshots were inspected; no actual screen reader was available. |
| No portrait binaries changed | verified | Tree comparison is empty under `portraits/`; all ten tracked files match and load. |
| No private archive, route rename, Stage 2 migration, or new theme/resource pages | verified | Complete tree and branch-diff inspection passed. |
| “Files changed or created” list in §5 | incorrect | It omits branch-added `AGENTS.md`, the original audit, and its `Zone.Identifier` sidecar. |
| “No permanent test/support file was added” | unsupported by the candidate as written | `AGENTS.md` is a permanent instruction/support file in the branch diff; provenance cannot be separated from the single candidate commit. |
| Unqualified `git diff --check: passed` | partially verified | A working-tree-only check may have passed during implementation. The actual base-to-candidate range reports Markdown trailing spaces in the added audit file, used as deliberate Markdown line breaks. This is not a site defect, but the command scope should be recorded. |
| Local `HEAD` remained `63baa...` during the work | verified as an implementation-time statement | The log explicitly describes a no-commit working session. It is not the candidate's present HEAD, which is `8b505...`. |
| Audit and `Zone.Identifier` not edited during Stage 1C | not contradicted, but branch provenance is incomplete | The audit hash is preserved; the sidecar is nevertheless an inappropriate tracked artifact. |

### Reliability conclusion

The log is good evidence of intent and of the implementation-time checks it records. Its material feature claims agree with the candidate. It should not be used as the authoritative branch manifest, and source-only/VM claims should not be relabeled as real-browser evidence. RA-03 is sufficient to reconcile it with the actual candidate history.

## 4. Stage 1A route and technical repairs

### Homepage

`index.html` passes the requested closure checks:

- the publication list item has valid closing markup;
- italics end with the title and do not leak into following text;
- no `href="#"` remains;
- the project item is explicitly accepted, not published;
- the formerly empty publication link is gone;
- the structural parser found no malformed nesting, duplicate ID, invalid button, missing fragment, or unresolved local reference; and
- the expected research, scholar, team, publication, navigation, and footer content remains present.

No unrelated homepage section was lost. The wording changes that did occur are within the authorized scholarly repair scope.

### Scholar-route matrix

| Requested route | Browser-confirmed candidate result |
|---|---|
| `scholar.html?id=shen-yuting` | Shen Yuting / 沈有鼎; correct title, portrait set, controls, publications, and language |
| `scholar.html?id=shen-youqian` | Eugene Shen / 沈有乾; correct data and two portraits |
| `scholar.html?id=tang-zaozhen` | Tang Tsao-Chen / Tang Zaozhen / 湯璪真; correct data and two portraits |
| `scholar.html?id=jin-yuelin` | Jin Yuelin / 金岳霖; correct data and two portraits |
| `scholar.html?id=ladd-franklin` | Christine Ladd-Franklin; correct data and two portraits |
| `scholar.html` | Deliberate scholar directory with five valid links; no profile content |
| `scholar.html?id=unknown` | Clear localized not-found state with five valid links; no fallback profile |
| `scholar.html?id=%3Cscript%3E` | Clear localized not-found state; no script interpretation and no fallback profile |

Directory and not-found profile links were activated in the browser and resolved to the chosen valid scholars. Page title, `html.lang`, hero text, content language, and available controls corresponded to each route. The candidate no longer makes Shen Yuting the implicit result of an absent or invalid ID.

The five scholar objects contain dense bilingual records and usable publication arrays. Placeholder records are now labeled as bibliographic leads or as requiring verification rather than presented as fully verified publications.

### Portrait controls

All five profiles passed the following real-browser checks:

- initial `src` points to the current scholar's first image and loads;
- the frame reserves approximately 250 × 333 CSS pixels before/around image rendering;
- Previous and Next are `<button type="button">` controls;
- Next worked by pointer, and Previous worked with Space;
- the image itself is not a click control;
- the localized index moved from 1 of 2 to 2 of 2 and back;
- alt text identifies the named scholar and current image position;
- the current image remained selected across Chinese/English changes; and
- both files for each scholar decoded with nonzero natural dimensions.

The accessible snapshot at image 2 exposed a named figure, a scholar-specific image alt, a live position status, and named Previous/Next controls. The error handler replaces the image with a localized failure message without collapsing the reserved frame and leaves navigation available. That unavailable-image branch is source-verified rather than browser-forced.

### Accordions

Every accordion in Theme I (four) and Theme II (six) was exercised:

- each control is a real button with `type="button"`;
- `aria-controls` points to the existing stable panel ID;
- each panel is a labeled `role="region"` with `aria-labelledby`;
- `aria-expanded` and `hidden` remained inverse and synchronized;
- Enter opened controls and Space closed them;
- focus stayed visible with the declared 3 px outline;
- an all-open state survived Chinese → English, with translated labels and unchanged panel visibility; and
- every panel remained reachable after repeated toggling and language changes.

### Links, fragments, controls, and subpath safety

Independent structural checks covered five HTML files, 93 unique IDs, 47 static links, and 28 buttons. The result contained:

- no missing `type="button"` on non-submit controls;
- no `_blank` anchor without `rel="noopener noreferrer"`;
- no dummy `href="#"`;
- no missing same-document fragment;
- no missing current-page or portrait asset;
- no broken public route name; and
- no absolute-root internal link that would break the `/CN_logicians_EML/` GitHub Pages subpath.

New historical/source anchors in the candidate correspond to URLs already established in the original audit's source record; no publication or source URL appears to have been fabricated for Stage 1.

## 5. Bilingual and persistent-state audit

Chinese → English → Chinese was browser-tested on:

- `index.html`;
- `research-1.html`;
- `research-2.html`;
- `CLF.html`;
- all five supported scholar profiles;
- the scholar directory state;
- the unknown-ID state; and
- the encoded-unknown state.

On every tested page:

- Chinese set `html.lang="zh-Hans"` and English set `html.lang="en"`;
- the document title changed with the content;
- the toggle's visible text, `aria-label`, `aria-pressed`, and stored language state changed coherently;
- a second toggle restored the original controlled Chinese strings;
- no controlled `[data-i18n]` interface node retained unintended CJK text in English mode on the four non-scholar pages;
- state belonging to a component was preserved rather than reset merely because language changed; and
- corrected English and Chinese historical passages retained equivalent qualification and epistemic strength.

Cross-page persistence was also browser-confirmed. English selected on the homepage remained active after navigating to Theme I, Theme II, Tang's profile, `CLF.html`, and back to the homepage. Restoring Chinese likewise persisted.

Specific state-preservation checks passed:

- Theme I's non-default universe/zero symbol selection survived both language changes;
- all-open accordion states survived;
- portrait image 2 of 2 survived;
- proof Step 3 survived;
- Show-all proof mode survived; and
- a nested topology expression survived.

Source parsing found four bilingual dictionaries with matching Chinese/English key sets and no duplicate keys. The shared language code normalizes values to `zh` or `en`, catches storage reads/writes, and falls back to Chinese. Therefore unavailable storage and malformed values should not break initialization, although those failure conditions could not be induced in the available browser.

## 6. KaTeX lifecycle audit

### Normal lifecycle

The Theme II page now has one intended initial rendering path:

1. KaTeX and auto-render load with `defer`;
2. there is no competing `onload` render invocation;
3. `renderInitialMath()` calls the shared renderer once after DOM readiness; and
4. successfully rendered roots are marked to prevent repeat rendering into KaTeX output.

Real-browser results:

- initial visible formulas rendered;
- language replacements inserted reviewed raw TeX and rerendered only changed roots;
- topology status rerendered immediately after every operation;
- a proof step rendered when first revealed;
- returning to an already rendered proof step did not add nested or duplicate KaTeX;
- Step 3 and Show-all states survived language switching;
- the final per-step KaTeX node counts remained stable through Previous/Next repetition; and
- page-generated console output contained no error during language, accordion, topology, or proof interactions.

Browser-extension metadata noise was excluded from the page-console result because it came from `chrome-extension://` URLs and was unrelated to the candidate.

### Failure lifecycle

The shared renderer:

- checks for `renderMathInElement`;
- keeps raw TeX in the DOM if it is unavailable;
- uses `throwOnError: false`;
- catches renderer exceptions;
- reveals a small localized `role="status"` notice; and
- does not make a failed render fatal to page initialization.

This control flow independently supports readable fallback and graceful malformed/unavailable-KaTeX behavior. The available browser could not block the CDN request or swap in a malformed renderer, so those exact network/failure cases are source-verified, not browser-confirmed.

One P2 issue remains. `showMathFallbackNotice()` adds `math-fallback` to `<html>`, while Theme II uses `.math-fallback` as the notice selector. On failure, notice-specific margin and color styling therefore also applies to the root element. The content remains readable and the page does not crash, but the root can shift in the exact state the fallback is meant to stabilize. RA-04 gives the local repair and acceptance test.

## 7. Topology safety audit

The Stage 1 candidate correctly avoids pretending to be a topology engine.

The component is titled and described as a “schematic mnemonic”/“示意助记图.” Both the surrounding passage and the component disclaimer state that it:

- does not compute a topological interior or closure;
- is not a historical model;
- applies modern notation only as an explanatory gloss; and
- does not turn CSS shrinking/enlargement into a proof.

Browser interaction was internally consistent:

| Action sequence | Displayed expression |
|---|---|
| Initial | \(p\) |
| Interior | \(\Box p\) |
| Interior → Closure | \(\Diamond(\Box p)\) |
| Interior → Closure → Interior | \(\Box(\Diamond(\Box p))\) |
| Reset | \(p\) |

Each status rendered immediately in KaTeX. Language changes retained the expression and changed only localized explanatory text. The visual class represented the latest mnemonic action without claiming to encode the full expression. All three controls are buttons, work by keyboard and pointer, wrap as a control group, expose a visible focus indicator, and include Reset.

No new unsupported historical or mathematical claim was introduced. The absence of a finite-topology engine is not a defect; that work remains properly deferred.

## 8. Stage 1B scholarly-content audit

This closure check compared the changed passages with the specifications and source conclusions already documented in `revision/CN_logicians_EML_repository_audit.md`. It did not reopen the project into an unlimited literature review.

### A. Ladd-Franklin and Eugene Shen

Verified across Theme I and the relevant profiles:

- the overlined wedge is exclusion;
- the plain/incomplete sign is described as an incomplete/contradictory exclusion or overlap form, not ordinary classical OR;
- the unsupported normalized antilogism formula is gone;
- the modern antilogism explanation is expressly explanatory, not an exact historical transcription;
- the proposed relation to modal System D is a research hypothesis/modern reconstruction requiring formal comparison;
- Eugene Shen's 1927 paper is an exposition and development of Ladd-Franklin's logic, not an intervention in the later priority dispute;
- Shen's 1927 paper and Ladd-Franklin's 1928 priority note are chronologically separated; and
- infinity/universe and zero remain in their class-algebraic context.

The profile and Theme I versions are compatible in date, notation, and claim strength.

### B. Shen Yuting, Lewis, Becker, Parry, and Wajsberg

Verified:

- C10 + C12 → C11 is stated over the relevant Lewis System B base;
- the site distinguishes that credited direction from C11 → C10 and C11 → C12;
- Y. T. Shen receives credit only for the supported forward direction;
- “4 + B → 5”/“S4 + B = S5” appears only as a qualified modern mnemonic after the historical base and numbering are fixed;
- the displayed proof is a modern reconstruction, not a surviving verbatim Shen manuscript;
- Step 5 names replacement by strict equivalents as the crucial historical rule;
- B1–B7 are labeled as a selection and the omitted B8–B9 are acknowledged;
- A. N. Whitehead's name is correct;
- Parry's 1931 Vienna report, 1932 thesis, and 1933 short report are separated;
- Parry is described as an important precursor/contributor, not the unsupported sole founder of relevance logic;
- Wajsberg's 1927 material is separated from an unresolved later bibliographic claim;
- causal statements about Shen “liberating” semantics or preventing wasted topological research are gone; and
- direct influence on later semantics is left open pending transmission evidence.

### C. Tang Tsao-Chen / Tang Zaozhen

Verified across README, homepage, profile, and research passages:

- the Chinese authority form is `湯璪真`;
- the historical byline Tang Tsao-Chen and normalized pinyin Tang Zaozhen are distinguished;
- the URL remains `tang-zaozhen`;
- the 1936 strict-implication paper is distinct from the 1938 interpretation;
- no 1936–1937 topological-semantics claim remains;
- the site does not claim a proved sound-and-complete semantics for exactly S2;
- Baylis's limitation is retained;
- priority is stated conservatively relative to Tang's 1938 context and McKinsey–Tarski 1944; and
- the unsupported statement that Nick Bezhanishvili personally confirmed the result is removed.

Dates and claim strength are compatible across the current pages.

### D. Jin Yuelin, publications, and team

Verified:

- Jin is presented through documented institutional, teaching, writing, interpretive, and transmission roles;
- promotional absolutes and single-person causal claims are removed;
- normativity, realism, anti-psychologism, and constructivism are presented as interpretive questions where the evidence remains incomplete;
- the prose remains informative about what the project is investigating;
- accepted project work is not promoted to published status; and
- the team area uses conservative authorship/research descriptions without inventing consent, formal membership, or assigned responsibilities.

No Stage 1 scholarly correction became materially stronger in one language than the other.

## 9. Stage 1C proof-stepper mathematical audit

The five required stages remain present in the same order:

1. C10 reduction to \(\Diamond\Diamond p \prec \Diamond p\);
2. the System B converse \(\Diamond p \prec \Diamond\Diamond p\);
3. strict equivalence \(\Diamond\Diamond p = \Diamond p\);
4. C12 substitution yielding \(\Diamond p \prec \Box\Diamond\Diamond p\); and
5. replacement by strict equivalents yielding C11, \(\Diamond p \prec \Box\Diamond p\).

Line-level comparison with `main` confirmed that the formulas within the five stages were preserved. The material mathematical changes are explanatory:

- Step 5 now says that the move is the historical rule of replacement by strict equivalents, not ordinary textual simplification;
- the conclusion is bounded to C10 + C12 → C11 over System B;
- the reverse directions are distinguished and not credited to Shen without evidence; and
- a provenance statement labels the presentation a modern reconstruction.

The original inference dependencies remain intact. The formal proof was changed in presentation and qualification, not in its formula sequence.

## 10. Proof-stepper interaction and fallback audit

### Browser interaction

| Test | Candidate result |
|---|---|
| Initial state | Step 1 visible; Steps 2–5 hidden; Step 1 `aria-current`; Previous and Reset disabled |
| Next to Step 5 | One new stage revealed at a time; focus moved to the revealed stage; live status advanced |
| Completion | Step 5 visible/current; status announced completion; Next disabled |
| Previous | Returned to Step 4 with correct current state and controls |
| Repeated navigation | No duplicate KaTeX; state remained coherent |
| Reset | Returned to Step 1; focus moved to Step 1; initial disabled states restored |
| Show all | All five visible; no single `aria-current`; completion status; Previous/Next/Show-all disabled; Reset available |
| Language at Step 3 | Step 3 preserved; controls and live status translated |
| Language in Show-all mode | Show-all preserved; translated completion state |
| First reveal math | Each newly shown root rendered once |
| Focus | Visible outline; focus followed step progression |

The browser's accessible DOM exposed the proof navigation group, named controls, live status, current step, labeled step regions, and rendered mathematical content.

### Static and failure behavior

All five stages are ordinary static HTML sections with no initial `hidden` attribute. The navigation is initially hidden. Only after successful stepper initialization does script progressively hide later steps and reveal the controls.

The candidate also includes:

- a bilingual `<noscript>` notice while leaving the whole proof readable;
- an initialization `try`/fallback path that unhides every step;
- a localized live fallback notice;
- removal of stepper-only state when initialization fails; and
- hidden navigation so failed controls do not remain as unusable decoration.

This is a correct progressive-enhancement design. JavaScript-disabled and forced-initialization-failure behavior could not be run in the available browser, so those two results are source-confirmed rather than browser-confirmed.

## 11. Accessibility and responsive browser audit

### Browser-confirmed desktop behavior

At the available standard desktop viewport (approximately 1363 × 936; document client width 1348 px):

- all five current HTML pages had document/body widths equal to the client width;
- navigation caused no whole-page horizontal overflow;
- the language control remained visible and reachable;
- candidate formulas, proof lines, bibliography items, long links, portraits, and topology/proof controls remained within their intended containers;
- focus indicators painted as a visible 3 px solid outline on tested controls; and
- navigation and relevant internal/external links were operable by keyboard.

### Narrow-width evidence

The browser surface did not expose viewport resizing or device emulation. Therefore 320, 375, and 768 px could not be honestly classified as rendered-browser checks.

Source-level responsive checks passed:

| Approximate width | Relevant candidate policy | Result |
|---|---|---|
| 768 px | wrapping nav/control flex layouts; bounded content and media | No source-level whole-page overflow cause found |
| 375 px | `@media (max-width: 680px)` stacking/spacing behavior; local math overflow | Controls remain reachable by design |
| 320 px | `@media (max-width: 360px)` single-column scholar grid; wrapping navigation/buttons | No fixed-width navigation dependency found |

Long mathematical/proof content uses local `overflow-x: auto`; bibliography/link text can wrap; portrait controls and topology/proof controls use wrapping flex layouts. These policies make the narrow layouts plausible, but a future screenshot/measurement pass remains an evidence requirement rather than a remaining Stage 1 defect.

### Keyboard walkthrough

Browser-tested by keyboard:

- primary navigation and relevant links;
- language toggle;
- all Theme I and Theme II accordions;
- all four Theme I symbol choices;
- scholar Previous/Next portrait controls;
- topology Interior, Closure, and Reset controls; and
- proof Previous, Next, Reset, and Show-all controls.

Pointer behavior was also checked for representative controls in every component.

### Accessible structure

Accessible DOM inspection confirmed:

- accordion name, expanded state, controlled panel, and labeled region;
- proof navigation group, live progress/completion status, and current step;
- portrait figure name, person-specific alt, live image position, and named controls;
- localized scholar-directory and not-found headings with valid choices; and
- language-toggle state and localized accessible name.

Heading and reading order remain coherent enough for Stage 1, and no Stage 1 edit introduced an orphaned heading or unreachable content.

### Reduced motion and assistive-technology limits

`prefers-reduced-motion: reduce` disables current transitions/animations at source level. The environment could not emulate the preference. It also provided no actual screen reader, so accessible DOM inspection is not equivalent to NVDA, JAWS, VoiceOver, or TalkBack output. No accessibility-tree problem was observed, but those assistive-technology and narrow-viewport checks remain appropriate future regression tests.

## 12. Protected-boundary and repository-integrity audit

| Boundary | Result |
|---|---|
| Portrait binaries | Unchanged between baseline and candidate; ten files retained at the same paths |
| Portrait paths referenced by `scholar.html` | All ten exist, use valid image formats, resolve in the candidate preview, and decode with nonzero dimensions |
| Public page filenames | Stable: `index.html`, `research-1.html`, `research-2.html`, `scholar.html`, `CLF.html` |
| Scholar query IDs | Stable: `shen-yuting`, `shen-youqian`, `tang-zaozhen`, `jin-yuelin`, `ladd-franklin` |
| `CLF.html` | Present, linked-compatible, not deleted, renamed, or redirected |
| Theme III/IV pages | Not added |
| Resources/Publications page | Not added |
| Timeline or Network page | Not added |
| Stage 2 architecture | No `css/`, `js/`, `data/`, component, build, or migration architecture added |
| Dependencies/build outputs | None added |
| Private archive/scan | None added |
| Formal derivation | Formula sequence preserved; presentation and qualification only |
| Original audit | Added to candidate but byte-identical to the prior delivered file |
| Unexpected artifact | One `Zone.Identifier` sidecar; see RA-01 |
| Working tree during re-audit | Clean; no repository file changed by this audit |

The original audit was not rewritten. The sidecar contains only Windows zone-transfer metadata, not a source scan or private research material, but it is still an out-of-scope generated artifact that should be removed.

## 13. Remaining repair register

No P0 or P1 item remains. The complete remaining register is:

### RA-01 — Remove tracked Windows transfer metadata

| Field | Finding |
|---|---|
| Severity | **P2** |
| Category | Repository integrity / generated artifact |
| Affected file and location | `revision/CN_logicians_EML_repository_audit.md:Zone.Identifier` (entire 25-byte file) |
| Observed behavior | The candidate branch adds a Windows alternate-data-stream sidecar containing zone-transfer metadata. It has no website or research function. |
| Why Stage 1 is incomplete/incorrect | The protected-boundary claim is that no unexpected generated artifact was added; this file is exactly such an artifact. |
| Exact recommended local repair | Delete only `revision/CN_logicians_EML_repository_audit.md:Zone.Identifier`. Do not delete or rewrite the Markdown audit. |
| Acceptance test | `git diff --name-status main..HEAD` no longer lists a `*:Zone.Identifier` path; the audit file hash remains unchanged; no other file is removed. |
| Blocks Stage 2 | No, but remove it in the closure commit to keep the baseline clean. |

### RA-02 — Correct the primary-audit path in repository instructions

| Field | Finding |
|---|---|
| Severity | **P2** |
| Category | Maintenance / agent instructions |
| Affected file and location | `AGENTS.md`, “Primary working documents,” item 2 (currently line 18) |
| Observed behavior | Future agents are told to read `revision/00_CN_logicians_EML_repository_audit.md`, which does not exist. The actual file is `revision/CN_logicians_EML_repository_audit.md`. |
| Why Stage 1 is incomplete/incorrect | The new instruction file can derail or delay the next bounded task and contradicts the repository tree. |
| Exact recommended local repair | Replace only the nonexistent path with `revision/CN_logicians_EML_repository_audit.md`. Preserve the instruction not to rewrite the audit. |
| Acceptance test | The referenced path exists; `rg '00_CN_logicians_EML_repository_audit' AGENTS.md` returns no match; no other policy wording changes. |
| Blocks Stage 2 | No functional block, but fix before delegating Stage 2 work. |

### RA-03 — Reconcile the implementation log with the committed branch diff

| Field | Finding |
|---|---|
| Severity | **P2** |
| Category | Log integrity / traceability |
| Affected file and location | `revision/01_stage1_p1_repairs_implementation_log.md`, especially §§5, 13–14, and 18 |
| Observed behavior | §5 lists eight modified files and only the log as created, while the branch also adds `AGENTS.md`, the original audit, and the sidecar. The unqualified `git diff --check` statement does not identify its working-tree scope. |
| Why Stage 1 is incomplete/incorrect | The log is meant to support closure review but does not reproduce the candidate's actual file scope. This is a traceability error even though the repaired site behavior is correct. |
| Exact recommended local repair | Update the inventory to distinguish (a) Stage 1 implementation files from (b) all paths bundled into the candidate commit; record deletion of the sidecar; identify the exact ref/range or working-tree scope for `git diff --check`; keep test claims and historical content unchanged. |
| Acceptance test | The log's branch inventory matches `git diff --name-status main..HEAD`; it distinguishes implementation-time `HEAD` from candidate `HEAD`; every check states enough scope to reproduce it. |
| Blocks Stage 2 | No, but close it with RA-01/02 so the audit trail is trustworthy. |

### RA-04 — Separate KaTeX failure state from fallback-notice styling

| Field | Finding |
|---|---|
| Severity | **P2** |
| Category | KaTeX fallback / CSS |
| Affected file and location | `script.js`, `showMathFallbackNotice()` (currently lines 86–91); `research-2.html`, `.math-fallback` rule (currently line 23) |
| Observed behavior | Failure handling adds class `math-fallback` to `<html>`, while `.math-fallback` is also the notice style. The root receives the notice's margin and color in the CDN-failure state. |
| Why Stage 1 is incomplete/incorrect | The fallback remains readable, but it can introduce a whole-page style shift precisely when graceful degradation is required. |
| Exact recommended local repair | Use a distinct root state such as `math-rendering-unavailable` (or remove the unused root class), and scope the notice style to `#math-fallback`. Do not alter rendering order, formulas, or notice wording. |
| Acceptance test | With `renderMathInElement` unavailable: raw TeX remains, the localized notice appears, no exception escapes, `<html>` receives no notice margin/color, and the normal KaTeX path still renders once without duplicate markup. |
| Blocks Stage 2 | No; it is a compact Stage 1 fallback cleanup. |

## 14. Readiness for Stage 2

The candidate has achieved the Stage 1 objective:

- current P1 routes and controls work;
- the repaired historical/logical claims remain within the already established evidence;
- the formal derivation is preserved and accurately framed;
- candidate dynamic math works in a real browser;
- progressive enhancement protects proof readability;
- no Stage 2 architecture or unauthorized new research page was introduced; and
- no remaining P0/P1 issue materially defeats the repair programme.

Stage 2 should begin only after one compact closure change addresses RA-01 through RA-04 and a focused recheck confirms that the candidate diff is clean. The unperformed 320/375/768 px, real screen-reader, forced-CDN-block, forced-image-failure, and JavaScript-disabled checks should be retained as explicit regression evidence to collect when the tooling permits; they do not justify reopening Stage 1 absent a concrete failure.

## 15. Suggested next Codex task

Perform one **Stage 1 closure-hygiene task** limited to RA-01–RA-04:

1. remove only the tracked `Zone.Identifier` sidecar;
2. correct the audit path in `AGENTS.md`;
3. reconcile the implementation log with the actual candidate diff and exact test scopes; and
4. separate the KaTeX root failure-state class from the notice selector.

Allowed files: `AGENTS.md`, `script.js`, `research-2.html`, `revision/01_stage1_p1_repairs_implementation_log.md`, plus deletion of the sidecar. Keep the original audit, portraits, proof formulas, current scholarly prose, public route filenames, scholar IDs, and all other pages unchanged. Do not begin shared-architecture extraction, visual redesign, or new-page work.

Acceptance should consist of the base-to-candidate file inventory, JavaScript syntax check, structural/link checks, normal Theme II browser interaction, simulated KaTeX-unavailable behavior, portrait hash comparison, and confirmation that the original audit hash is unchanged.
