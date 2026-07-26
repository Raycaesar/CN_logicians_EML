# CN_logicians_EML repository and website audit

**Project:** Early Chinese Logicians and Modal Logic / 早期中国逻辑学家与模态逻辑  
**Audit date:** 2026-07-26 (UTC)  
**Audited source:** `main` at commit `63baa257952af57d73768b16518845097c625d55`  
**Repository:** <https://github.com/Raycaesar/CN_logicians_EML>  
**Live site:** <https://raycaesar.github.io/CN_logicians_EML/>

This was a read-only audit. No repository file, branch, commit, pull request, deployment, or replacement page was created or changed.

## 1. Executive verdict

> **READY AFTER P0/P1 REPAIRS**

The project has a viable lightweight static foundation: eight source/content files, ten portrait assets, no backend, and only one external runtime dependency. A repository-wide rewrite or heavy framework is neither necessary nor justified. The present site is not yet a reliable scholarly baseline, however, because several public claims are materially inaccurate or stronger than their evidence; parts of the bilingual interface are incomplete; one advertised interaction is dead code; another displays raw TeX after use; unknown scholar routes silently show the wrong person; and the topology animation can teach a false mathematical model.

No P0 issue was found. The P1 issues fall into four distinct groups:

- **Technical defects:** the proof stepper has functions but no interface; dynamically generated topology formulas are not sent to KaTeX; unknown scholar IDs silently fall back to Shen Yuting; image cycling and accordions lack essential accessible state and keyboard behavior.
- **Architectural defects:** each content page carries its own navigation, CSS, translations, and behavior; the generic scholar template and `CLF.html` compete; long bilingual content is embedded in executable page scripts.
- **Scholarly defects:** the Ladd-Franklin notation panel reverses or modernizes original signs incorrectly; a proposed System D connection is presented too confidently; Eugene Shen's 1927 article is mischaracterized as a “defense”; Tang's 1938 construction is dated 1936–37 and described as a rigorous semantics for exactly S2; and Shen Yuting's result is compressed into a slogan without its historical System B setting or the two derivability directions.
- **Development opportunities:** the two missing theme pages, a lawful resources guide, an evidence-backed timeline, and a sourced network view are worthwhile, but none is a prerequisite for repairing the current site.

The correct strategy is controlled modernization: preserve routes and working prose, repair P1 behavior and public claims first, then centralize shared code, then improve the visual and accessibility system, and only then add verified new research pages.

### Evidence boundary

The audit inspected every file on `main`, the repository history, the current GitHub Pages deployment, all live routes, all supported scholar parameters, all portrait paths, internal and external links, desktop rendering, and the supplied primary/secondary-source corpus. Live desktop interactions were browser-confirmed. The available live-browser surface did **not** expose viewport emulation, so the 320/375/768 px findings are source-level responsive diagnoses rather than browser-confirmed mobile observations. They should be confirmed on real or emulated narrow viewports during Stage 0.

The supplied ZIP archives and PDFs were read locally. Their inclusion here is evidence use, not a recommendation to publish them. The archive itself marks some scans as private or unauthorized; those materials must not be redistributed.

## 2. Repository inventory

### 2.1 File-by-file inventory

| File | Current role | Actively linked? | Contents | Duplication / condition | Recommended disposition |
|---|---|---:|---|---|---|
| `README.md` | Bilingual project overview, theme list, team summary, licensing claims | Yes, as repository landing page | Content and project metadata | Describes MIT source license but links to absent `LICENSE`; promises four themes while only two have pages | Preserve; correct license statement, deployment/use instructions, status language, and route list after licensing is decided |
| `index.html` | Homepage and only global entry point | Yes | Presentation and content | Carries one of several independently maintained nav/footer implementations | Preserve; repair invalid markup and untranslated content, then refactor shared shell incrementally |
| `style.css` | Small shared stylesheet for homepage and research pages | Yes: `index.html`, `research-1.html`, `research-2.html` | Presentation | Only 24 rules/lines of substantive styling; most page styles bypass it | Preserve and grow into shared tokens/components in Stage 2; do not replace wholesale in Stage 1 |
| `script.js` | Homepage bilingual toggle | Yes: `index.html` only | Data and behavior | Translation dictionary duplicates concepts held separately in every other page | Preserve for Stage 1 repair; later split shared language behavior from page data |
| `research-1.html` | Theme I essay and Ladd-Franklin symbol selector | Yes: homepage and site nav | Content, presentation, translation data, and behavior | Large self-contained implementation; duplicates shell and bilingual logic | Preserve; urgently correct symbolic content, then move shared concerns out without changing verified prose |
| `research-2.html` | Theme II essay, static proof, dead proof-stepper code, topology animation, KaTeX integration | Yes: homepage and site nav | Content, presentation, translation data, behavior, external dependency | Largest mixed-concern page; 134 inline `style` attributes; duplicate translation keys | Preserve; repair functions and qualify scholarship before refactoring |
| `scholar.html` | Generic scholar template selected by `?id=` | Yes: all current profile links | Template, data, translations, presentation, and behavior | Competes with `CLF.html`; all scholar records are inline | Preserve as the canonical profile route; separate data in Stage 2 |
| `CLF.html` | Standalone Christine Ladd-Franklin profile | No internal link; direct URL only | Content, translations, presentation, behavior | Overlaps `scholar.html?id=ladd-franklin` but contains some unique biography/color-vision prose and no portrait | Preserve during audit and Stage 1; after verified content parity, retain URL through a compatibility notice or redirect to the generic canonical route |
| `portraits/jin-yuelin/jin1.jpg` | First Jin Yuelin portrait | Yes, through inline scholar data | Image asset | No duplicate detected; no provenance/rights metadata; 298×418 | Preserve pending rights/source review; add dimensions, meaningful alt text, caption/credit, and failure handling |
| `portraits/jin-yuelin/jin2.jpg` | Second Jin Yuelin portrait | Yes | Image asset | No duplicate detected; no provenance/rights metadata; 706×976 | Same as above |
| `portraits/ladd-franklin/clf1.jpg` | First Ladd-Franklin portrait | Yes | Image asset | No duplicate detected; largest portrait asset; 1316×1580 | Preserve; document source/rights and serve responsively |
| `portraits/ladd-franklin/clf2.jpg` | Second Ladd-Franklin portrait | Yes | Image asset | No duplicate detected; 1468×2048 | Preserve; document source/rights and serve responsively |
| `portraits/shen-youqian/eugene1.jpg` | First Eugene Shen portrait | Yes | Image asset | No duplicate detected; 414×521 | Preserve; document source/rights |
| `portraits/shen-youqian/eugene2.jpg` | Second Eugene Shen portrait | Yes | Image asset | No duplicate detected; 599×598 | Preserve; document source/rights |
| `portraits/shen-yuting/shen1.jpg` | First Shen Yuting portrait | Yes | Image asset | No duplicate detected; 447×436 | Preserve; document source/rights |
| `portraits/shen-yuting/shen2.png` | Second Shen Yuting portrait | Yes | Image asset | No duplicate detected; 309×409 | Preserve; document source/rights |
| `portraits/tang-zaozhen/tang1.jpg` | First Tang portrait | Yes | Image asset | No duplicate detected; 568×720; directory uses a transliteration that should be retained for URL stability | Preserve path; document source/rights and normalize displayed authority form separately |
| `portraits/tang-zaozhen/tang2.jpg` | Second Tang portrait | Yes | Image asset | No duplicate detected; 1200×951 | Preserve path; document source/rights |

No other tracked pages, scripts, stylesheets, images, license files, test files, build files, workflows, data files, `CNAME`, or `.nojekyll` file are present. No portrait is presently orphaned: every portrait path is referenced by `scholar.html`. `CLF.html` is the only orphaned page.

### 2.2 Active route and query inventory

| Route | Role | Current link status |
|---|---|---|
| `/` and `/index.html` | Homepage | Canonical entry in practice; no canonical metadata |
| `/research-1.html` | Theme I | Linked |
| `/research-2.html` | Theme II | Linked |
| `/scholar.html?id=shen-yuting` | Shen Yuting profile | Linked |
| `/scholar.html?id=shen-youqian` | Eugene Shen profile | Linked |
| `/scholar.html?id=tang-zaozhen` | Tang profile | Linked |
| `/scholar.html?id=jin-yuelin` | Jin Yuelin profile | Linked |
| `/scholar.html?id=ladd-franklin` | Ladd-Franklin profile | Linked and should become canonical |
| `/scholar.html` | Missing-ID state | Silently defaults to Shen Yuting; should become a scholar directory or explicit choice |
| `/scholar.html?id=<unknown>` | Unknown-ID state | Silently displays Shen Yuting; must become a not-found state |
| `/CLF.html` | Older standalone Ladd-Franklin profile | Direct access only; competing implementation |
| `/research-3.html`, `/research-4.html` | Promised themes III and IV | Absent; not currently linked as files |

The only query parameter used is `id` on `scholar.html`. There is no shareable language parameter.

### 2.3 CSS, scripts, libraries, data stores, and inline code

- **JavaScript files:** one external local file, `script.js`, used only by the homepage. Every other page embeds a separate inline script.
- **CSS files:** one external local file, `style.css`. `scholar.html` and `CLF.html` do not use it.
- **External libraries:** KaTeX 0.16.8 CSS, core JS, and auto-render extension from jsDelivr, only on `research-2.html`.
- **Bilingual stores:** five independent dictionaries: `script.js`, plus inline dictionaries in `research-1.html`, `research-2.html`, `scholar.html`, and `CLF.html`.
- **Scholar store:** a single large inline JavaScript object in `scholar.html`, combining bilingual prose, publications, and image paths.
- **Inline style counts:** homepage 0; Theme I 5; Theme II 134; scholar template 1 plus a full style block; `CLF.html` 1 plus a full style block.
- **Inline behavior:** Theme I has four `onclick` symbol controls; Theme II has three `onclick` topology controls and unreachable proof functions; scholar template makes the portrait itself clickable.
- **Inline markup in translations:** both research pages and `CLF.html` insert translated HTML, including links, emphasis, lists, formulas, and styles, through `innerHTML`.

This structure is lightweight, but it is not yet “easily maintainable” in the sense claimed by the README. Adding or correcting a navigation label, language rule, focus style, scholar field, or KaTeX behavior requires parallel edits in multiple independently evolved implementations.

### 2.4 Internal and external links

All existing local page and portrait targets resolve. The homepage publication entry with `href="#"` is a placeholder, not a real resource. The README's `LICENSE` target is absent and returns 404 on the live site.

External targets observed in source are:

- repository discussion issue 1;
- UNILOG 2025 Roy Cook page;
- Theme II conference slides;
- KaTeX files on jsDelivr.

These targets resolved during the audit. The slides site opens with a generic reveal.js document title, although the rendered deck heading is relevant. Every `target="_blank"` link lacks an explicit `rel="noopener noreferrer"`. Modern browsers commonly imply `noopener`, so this is not a serious security flaw, but explicit attributes and an external-link cue should be standardized.

### 2.5 Deployment and history

The current successful GitHub Pages deployment is built from `main` at the audited commit. The repository uses GitHub's Pages deployment workflow rather than a checked-in custom deployment configuration. There are only seven commits. Theme II's stepper functions have lacked matching DOM elements since the page was first added; this is an abandoned implementation, not a recent regression. `CLF.html` dates to the initial version and has never become the target of current profile links.

## 3. Live-site and route audit

### 3.1 Browser-confirmed desktop behavior

| Route/state | Browser-confirmed result |
|---|---|
| Homepage | Loads and navigates. Language toggle works on tagged strings, but team content and other visible strings remain Chinese in English mode. The publication title and subsequent content inherit italics because of an unclosed `<i>` tag. |
| Theme I | Four accordions open and close. Four symbol controls respond. The initial “Exclusion” selection agrees with the initially displayed record, and a non-default selection survives a language toggle. Interface strings remain mixed-language. |
| Theme II | Six accordions open and close. Initial KaTeX renders. Topology buttons change the diagram and log. Every dynamically inserted log formula remains raw `$...$` until another event, such as language switching, happens to render the body. No proof-stepper controls exist. |
| Each known scholar ID | Correct record appears and both image paths load; clicking cycles the portrait. |
| Missing or unknown scholar ID | Shen Yuting appears without warning, creating a false route result. |
| `CLF.html` | Loads independently, but is not reachable through current site navigation. |
| Internal links | All real page targets resolve. |
| External links | Discussion, UNILOG, slides, and KaTeX resources resolved during audit. |
| README license link / live `LICENSE` | 404. |

Switching a page Chinese → English → Chinese restores the strings controlled by that page's dictionary in the tested session. It does not restore a coherent whole-page language because untagged content never changes. Language choice does not persist when navigating to another page. The `<html lang>` attribute and document title remain Chinese after switching to English.

### 3.2 Narrow/mobile layout diagnosis

This portion is **source-diagnosed, not live-browser-confirmed**. The shared navigation uses a single flex row without a wrap, collapse, or menu rule. It combines the title/logo, a multi-link list, and language button. At 320–375 px, its minimum content width is larger than the viewport; the probable result is horizontal overflow or compression that can obscure or push the language control out of view. Page-specific navigation implementations repeat the risk.

Other predictable narrow-screen risks are:

- long proof formulas and monospaced proof lines have no consistent horizontal scrolling container;
- inline proof padding and fixed visual dimensions consume scarce width;
- bibliography entries have no controlled wrapping/hanging-indent treatment;
- cards use a `minmax(300px, 1fr)` floor that leaves little room inside a 320 px viewport after page padding;
- portrait dimensions are not declared, causing layout movement after JavaScript loads an image;
- the topology visualizer changes CSS scale and may spill beyond its intended region;
- navigation focus order is structurally reasonable, but the language button can become visually inaccessible if overflow occurs.

Stage 0 must record screenshots and keyboard results at 320, 375, 768, and approximately 1366 px before any responsive repair is accepted.

## 4. Functional defect audit

### 4.1 Global bilingual system

There is no global system in practice—only five similar toggles.

| Requirement | Result |
|---|---|
| Every visible string translated | **Fail.** Homepage theme names/team/publication/footer, Theme I symbol labels and “现代对应/学术解析,” Theme II topology UI and references, image alt text, and assorted navigation/footer content remain untranslated. |
| Titles and metadata translated | **Fail.** Browser title does not change; descriptive metadata is mostly absent. |
| Formulas translated consistently | **Partial.** Mathematical notation should normally remain invariant, but surrounding labels and some explanatory claims diverge. Theme II duplicate keys cause a Chinese label regression. |
| Switch twice restores original | **Pass for dictionary-managed nodes**, browser-confirmed; not meaningful for untagged mixed-language nodes. |
| `<html lang>` updated | **Fail.** |
| Preference persists across pages | **Fail.** No `localStorage`, cookie, query parameter, or propagated state. |
| Links/markup survive | **Pass in tested hard-coded content.** This depends on `innerHTML`, coupling translation and markup. |
| Dynamic math rerendered | **Partial.** Theme II language switching rerenders broadly; topology state updates do not. |
| Mechanisms compatible | **Fail architecturally.** Homepage uses `textContent`; research/CLF pages use `innerHTML`; scholar page reconstructs sections from data. |
| Safe/intentional insertion | **Mixed.** `textContent` is safe but cannot preserve markup. Existing `innerHTML` values are hard-coded, so current injection risk is low, but the data model would be unsafe if translations became externally editable. |

Names also vary among Eugene Shen, Shen Youqian, 沈有乾, E. Shen, Tang Tsao-Chen, Tang Zaozhen, and 汤藻真 without an authority rule. A bilingual project should not “translate” historical bylines; it should store preferred name, historical publication name, Chinese form, romanization, and aliases separately.

### 4.2 Theme I symbol panel

Functionally, all four buttons work. The initial selected style and initial explanation both point to “Exclusion.” Native buttons accept Tab and Enter/Space. The deficiencies are state semantics and content:

- selected state is only visual; there is no `aria-pressed`, radio-group model, or current-item announcement;
- buttons call inline global functions;
- static bilingual button labels remain mixed in either language;
- non-default selection is retained across a language toggle, which is correct;
- the displayed detail updates after language switching, but two field labels remain Chinese;
- original notation and the stated modern correspondences are not reliable (Section 10).

The component should remain a **simple, source-cited explanatory selector** in the first repair. A rigorous translator would need an explicit grammar, term/class semantics, universe, worked transformations from Ladd-Franklin and Shen, provenance for every normalized sign, and tests. That is a later research tool, not a safe Stage 1 embellishment.

### 4.3 Theme II proof presentation

The static proof is visible. `showNextStep()` and `resetSteps()` refer to `step-1` through `step-4`, next/reset buttons, and hidden proof-step classes that do not exist. The functions cannot be invoked through the page. This is unreachable dead code left from the first Theme II implementation. Section 5 specifies the repair.

### 4.4 Theme II topology controls

The three buttons respond visually and reset. Repeating interior or closure produces an idempotence message, but the single state variable stores only `p`, `interior`, or `closure`. Mixed operations discard the previous expression. Styling changes—scale, background, and border—are substituted for topological computation. This is mechanically functional but mathematically inadequate. Section 6 specifies the repair.

### 4.5 Scholar profile behavior

All five supported IDs resolve to their intended inline records and all ten portrait paths load. The portrait cycles only by pointer activation because the `<img>` has an `onclick` handler rather than an accessible control. Its initial `src=""` is invalid, and the real `src` is assigned on `window.onload`, causing an avoidable broken/blank state and layout shift. `alt="Scholar Photo"` is neither person-specific nor language-aware. There is no image-error state.

The largest functional error is silent fallback: any misspelled or malicious `id`, as well as no `id`, displays Shen Yuting. A public-history site must never make an unsupported URL appear to identify a different person.

## 5. Proof-stepper diagnosis

**Classification:** partially authored but unreachable dead code; static proof remains usable.

The source contains:

- `.proof-step`/stepper-oriented CSS;
- `showNextStep()` and `resetSteps()`;
- lookups for step IDs and controls.

It does not contain:

- a stepper container;
- elements with the referenced step IDs;
- hidden proof-step nodes;
- Next or Reset buttons;
- Previous or Show all behavior.

Git history confirms the disconnect was present when Theme II was introduced. There is no earlier working DOM to restore.

### Recommended repair: restore a genuine stepper

Restoration is justified because the existing derivation already has five conceptually distinct stages and progressive disclosure materially improves comprehension. The mathematical text must not be altered merely to fit controls. Wrap the existing proof and preserve a no-JavaScript fallback in which all stages remain visible.

The five stages should be:

1. **C10 reduction:** derive \(\Diamond\Diamond p \prec \Diamond p\).
2. **Converse available in System B:** derive \(\Diamond p \prec \Diamond\Diamond p\).
3. **Strict equivalence:** conclude \(\Diamond\Diamond p = \Diamond p\), explicitly stating the historical strict-equivalence notion.
4. **C12 substitution:** from \(p \prec \Box\Diamond p\), substitute \(\Diamond p\) to obtain \(\Diamond p \prec \Box\Diamond\Diamond p\).
5. **Replacement by strict equivalents:** replace \(\Diamond\Diamond p\) with \(\Diamond p\) within the modal context and obtain C11, \(\Diamond p \prec \Box\Diamond p\).

The interface should include Previous, Next, Reset, and Show all. Stage 1 is initially visible; stages 2–5 are hidden only after JavaScript successfully initializes. Controls must be real `button type="button"` elements. Previous is disabled at stage 1, Next is disabled at stage 5 or becomes “Complete,” and Reset returns to stage 1.

Accessibility requirements:

- put the controls in a group with an accessible label;
- expose “Step n of 5” in a polite `aria-live` region;
- use `hidden`, not only opacity/display styling, for inactive steps;
- when the user explicitly advances, move focus to the new step heading or a focusable step container; do not move focus during initialization;
- support native button keyboard behavior; do not add custom arrow-key behavior unless the controls are formally modeled as tabs;
- maintain meaningful content order when all steps are shown;
- do not animate when `prefers-reduced-motion: reduce`.

KaTeX requirements:

- keep raw TeX in the newly revealed source node;
- call the shared `renderMath(newStepElement)` exactly once after revealing it;
- never serialize already rendered `.katex` markup back into a translation dictionary;
- if a language change replaces a step's source HTML, replace it with raw TeX and rerender only that step or the proof root.

Acceptance tests:

1. With JavaScript disabled, all five stages and the final conclusion are readable.
2. With JavaScript enabled, only stage 1 starts visible and the controls reflect valid disabled states.
3. Next, Previous, Reset, and Show all produce the documented state from keyboard and pointer input.
4. Focus and the live announcement follow explicit step changes.
5. No formula appears as raw `$...$` at any stage in either language when KaTeX is available.
6. With KaTeX blocked, raw TeX remains readable and a non-blocking math-rendering notice appears.
7. Switching language at stage 3 retains stage 3 and renders its replacement exactly once.
8. The formulas and justifications match the reviewed proof; the interface introduces no new derivation.

## 6. Topology-visualizer diagnosis

### Current behavior and mathematical risk

The component does not compute interior or closure. It assigns a CSS class:

- “interior” shrinks/fades a shape;
- “closure” enlarges/emphasizes its border;
- reset restores the original class.

Repeated operations are recognized only when the immediately preceding operation is identical. The state cannot represent \(\operatorname{Int}(\operatorname{Cl}(A))\), \(\operatorname{Cl}(\operatorname{Int}(A))\), or any longer expression. Its log therefore rewrites mixed sequences as if only the latest operator existed. Dynamic formulas remain raw TeX because the update function does not invoke KaTeX.

Arbitrary shrinking is not an interior operation, and arbitrary enlargement is not a closure operation. Interior and closure depend on a specified topology or neighborhood structure, not on CSS geometry. Phrases such as “boundary stripped” and “all limit points added” are not justified by the displayed model. Calling the animation “Kuratowski operations” suggests a mathematical demonstration that it does not provide and can invite an incorrect identification of pictorial size with topological membership.

### Immediate decision

Do **not** build a new visualizer in Stage 1. First, stop the misleading inference: retitle the current element as a schematic mnemonic, add an explicit disclaimer that it does not compute topology, fix its expression/rendering state if it is retained, or replace it with a static definition panel. A genuine visualizer requires a reviewed mathematical specification and belongs in Stage 3 or 4.

### Defensible later implementation

A finite topological space is preferable to an animated blob because every result is inspectable. For example:

- universe \(X=\{a,b,c\}\);
- topology \(\tau=\{\varnothing,\{a\},\{b\},\{a,b\},X\}\);
- selected subset \(A=\{a,c\}\);
- \(\operatorname{Int}(A)=\{a\}\);
- \(\operatorname{Cl}(A)=X\setminus\operatorname{Int}(X\setminus A)=\{a,c\}\).

The page should show \(X\), list \(\tau\), mark membership of \(A\), and calculate results from:

\[
\operatorname{Int}(A)=\bigcup\{U\in\tau:U\subseteq A\},\qquad
\operatorname{Cl}(A)=X\setminus\operatorname{Int}(X\setminus A).
\]

An expression tree—not a last-operation string—should represent the state, for example `interior(closure(A))`. Evaluation returns an exact point set; the UI shows both the unsimplified expression and result. Repeated applications should visibly establish \(\operatorname{Int}\operatorname{Int}(A)=\operatorname{Int}(A)\) and \(\operatorname{Cl}\operatorname{Cl}(A)=\operatorname{Cl}(A)\). Mixed sequences must remain distinct and be evaluated rather than cosmetically normalized.

The historical panel must distinguish:

- Tang's 1938 Boolean-algebraic/topological interpretation;
- the modern reading of necessity as interior and possibility as closure;
- S4-valid topological identities;
- the much stronger “Kuratowski 14-set theorem,” which should not be named unless complement/closure generation and its hypotheses are actually demonstrated.

Acceptance criteria for a later visualizer should include exact set-valued unit cases, keyboard-operable set selection, text equivalents for every visual state, no reliance on color alone, correct mixed expression history, and review by a modal/topological logician.

## 7. Bilingual and KaTeX audit

### 7.1 Page-by-page bilingual implementations

| Page | Mechanism | Principal defect |
|---|---|---|
| Homepage | `script.js` maps `data-i18n` keys and assigns `textContent` | Safe for plain text but incomplete; cannot retain inline markup; no global preference |
| Theme I | Inline dictionaries assigned through `innerHTML`; symbol data separately bilingual | Untranslated control labels and field headings; scholarship duplicated between initial HTML, dictionaries, and symbol data |
| Theme II | Inline dictionaries through `innerHTML`, followed by broad math render | Duplicate keys; untranslated topology/references; broad rerender; dynamically updated math skipped |
| Scholar template | Rebuilds page from a bilingual inline data object | Data, routing, markup, and translations inseparable; title/alt/metadata unchanged |
| `CLF.html` | Independent inline dictionary and page shell | Duplicate profile implementation and duplicated bilingual behavior |

Theme II defines `p_1_logic_box` twice in each language. In Chinese the later value labels B2 as “析取化简” even though the displayed rule concerns conjunction; the last key silently wins. This is an example of why duplicate dictionaries are a correctness risk, not merely a style concern.

### 7.2 Target language behavior

Use one small shared language module with the following priority:

1. valid `?lang=zh` or `?lang=en` override, for shareable URLs;
2. saved `localStorage` value such as `cnlogic.language`;
3. document default (`zh`);
4. optional browser-language suggestion, not an involuntary override.

On change:

- set `document.documentElement.lang` to `zh-Hans` or `en`;
- update the toggle's accessible name and pressed/current state;
- update title, description, and social metadata where practical;
- update common navigation and footer;
- update only page-specific translatable roots;
- preserve the selected scholar, accordion state, proof step, symbol selection, and topology expression;
- render only changed math roots;
- save the preference and ensure every internal navigation target will honor it.

Long scholarly essays should remain semantic HTML in paired language containers where feasible, rather than being hidden inside executable dictionaries. Short interface labels can use a shared dictionary. This hybrid preserves no-JavaScript reading and makes source review/diffing easier.

### 7.3 Exact reusable KaTeX strategy

Use one pinned KaTeX source and one renderer. Either vendor the pinned distribution (best resilience for a durable scholarly site; costs repository size and deliberate updates) or retain a pinned CDN URL with Subresource Integrity and `crossorigin="anonymous"` (smaller repository; still network-dependent). Do not float to “latest.” KaTeX 0.16.8 currently loads, but a version upgrade must be a separately tested dependency change; the package has since advanced.

Conceptual shared implementation:

```js
const KATEX_OPTIONS = {
  delimiters: [
    { left: "$$", right: "$$", display: true },
    { left: "$", right: "$", display: false },
    { left: "\\(", right: "\\)", display: false },
    { left: "\\[", right: "\\]", display: true }
  ],
  throwOnError: false,
  strict: "warn"
};

export function renderMath(root = document.body) {
  if (typeof window.renderMathInElement !== "function") {
    document.documentElement.classList.add("math-fallback");
    console.warn("KaTeX auto-render is unavailable; showing source notation.");
    return false;
  }
  window.renderMathInElement(root, KATEX_OPTIONS);
  return true;
}

document.addEventListener("DOMContentLoaded", () => renderMath());
```

Rules for callers:

- Run one initial render after KaTeX and the DOM are ready; remove the current duplicate initial body renders.
- Translation functions must insert raw, reviewed TeX source and then call `renderMath(changedRoot)`.
- Interactive functions must set raw text/DOM nodes and then call `renderMath(outputRoot)`.
- Never repeatedly render a root that already contains generated `.katex` descendants unless its source was first replaced.
- In JavaScript literals, use `String.raw` or correctly doubled backslashes and test every expression.
- Set `throwOnError: false`, retain readable source on failure, add a visible non-blocking fallback notice, and log the diagnostic.
- Test with the CDN blocked, with malformed TeX, after two language changes, and after every interactive state transition.

## 8. Scholar-data and profile audit

### 8.1 Route matrix

| `id` | Current behavior | Audit result |
|---|---|---|
| `shen-yuting` | Correct inline record; two images cycle | Route works; publications include a malformed empty array slot and placeholders |
| `shen-youqian` | Correct inline record; two images cycle | Route works; “defense” and modal-frontier claims require correction |
| `tang-zaozhen` | Correct inline record; two images cycle | Route works; Chinese name/date/system claims require correction |
| `jin-yuelin` | Correct inline record; two images cycle | Route works; causal/promotional statements need qualification |
| `ladd-franklin` | Correct inline record; two images cycle | Route works; overlaps `CLF.html`; System D claim requires correction |
| missing | Defaults to Shen Yuting | Incorrect routing; should show a scholar directory or an explicit missing-ID state |
| unknown | Defaults to Shen Yuting | Materially misleading; should show a 404-style in-page state and valid profile links |

### 8.2 Data defects

- Shen Yuting's English `pubs` array contains an empty element. Iteration happens to skip it, but the source data is malformed.
- “Selected Works” entries are descriptive placeholders, not bibliographic records. Several are not exact titles, dates, venues, editions, or identifiers.
- The page cannot distinguish a verified publication, an unpublished manuscript, a later edition, an item about the scholar, or a planned research lead.
- Profiles have generic document title/metadata and do not update canonical/social information.
- Names do not follow a consistent authority scheme.
- Images lack source, date, creator, rights, caption, and person-specific alt data.
- Image controls lack keyboard operation and error handling.

### 8.3 `CLF.html` versus generic profile

They are competing implementations of the same entity. `CLF.html` has unique biography and color-vision prose, while the generic profile has portrait cycling and is the route all current links use. Maintaining both as editable canonical pages will cause factual and translation drift.

**Canonical recommendation:** `scholar.html?id=ladd-franklin`, after verified unique material from `CLF.html` is migrated. Keep `CLF.html` untouched until parity and inbound-link checks are complete. Then preserve the old URL using a short static compatibility page with canonical metadata and an accessible link/redirect. Do not delete it abruptly.

### 8.4 Data architecture comparison

| Option | Benefits | Costs / failure mode | Suitability |
|---|---|---|---|
| Shared `js/scholars-data.js` exporting a frozen object | Synchronous, no fetch, works on GitHub Pages and local file views, easy schema validation, one source for all profiles | Data remains JavaScript; long prose diffs can still be unwieldy | **Recommended now** |
| `data/scholars.json` loaded with `fetch` | Clear data/content boundary; usable by other tools | Async loading/error UI required; `file://` local preview fails; HTML cannot contain markup safely without a rendering policy | Good later if data reuse outweighs complexity |
| Separate static HTML page per scholar | Strong no-JS/SEO and individually editable prose | Repeats shell, metadata, bilingual content, and profile behavior; highest drift risk | Not recommended for the present team/size |

The simplest robust design is a shared JS data module plus a generic template. Give every record a schema: `id`, authority names/aliases, dates with uncertainty, bilingual roles/biographies, image objects, publication/reference IDs, and claim-status/source IDs. Validate IDs and image paths in a small test. If the module fails, the template should show a readable profile-directory fallback rather than blank content or the wrong scholar.

The portrait carousel should use explicit Previous/Next buttons around a `figure`; update localized alt/caption text; announce “image 2 of 2” politely; preload or declare the first image in initial HTML/data; declare width and height/aspect ratio; and show a textual error if an asset fails.

## 9. HTML, CSS, accessibility, and responsive audit

### 9.1 Markup and semantics

- `index.html` closes the publication title with `<i>` rather than `</i>`. The live DOM consequently carries italic styling into later content. This is the clearest HTML defect.
- `scholar.html` starts with `src=""` on the main image.
- No duplicate IDs were found in current source.
- Several raw ampersands should be encoded as `&amp;`.
- Buttons generally omit `type="button"`. They are not currently inside forms, but explicit type prevents future accidental submits.
- Heading levels are visually understandable but inconsistent: the site title is an `h1` in navigation, while page identity often begins at `h2` and sections at `h3`/`h4`. Each page should have one content `h1`.
- Navigation bars should be `<nav aria-label="Primary">`; current repeated bars lack a consistent current-page indicator.
- There is no skip link.
- Accordion buttons remove the focus outline and expose neither `aria-expanded` nor `aria-controls`. The panel relationship is not available to assistive technology.
- Symbol selection lacks an accessible selected state.
- A clickable image is used where buttons are required.

### 9.2 Visual accessibility

Representative contrast calculations against white or the current navy show failures for normal-sized text:

| Pair | Approximate ratio | Result |
|---|---:|---|
| `#e74c3c` on white | 3.82:1 | Fails 4.5:1 normal-text target |
| `#e74c3c` on `#2c3e50` | 2.87:1 | Fails |
| `#7f8c8d` on white | 3.48:1 | Fails |
| `#3498db` on white | 3.15:1 | Fails |
| `#16a085` on white | 3.28:1 | Fails |
| white on `#2c3e50` | 10.98:1 | Passes |

Default browser focus can remain visible on some controls, but `.accordion { outline: none; }` explicitly removes it and no `:focus-visible` replacement exists. Hover styling is not mirrored consistently for keyboard focus. Motion/transitions have no `prefers-reduced-motion` override.

### 9.3 Responsive, formula, image, and print behavior

- There is no shared media query or responsive navigation strategy.
- Long KaTeX output and proof lines need a semantic `.math-scroll`/`.proof-line` container with `overflow-x:auto`, visible focus when keyboard-scrollable, and no clipping.
- Bibliographies need wrapping, hanging indents, and overflow-safe DOI/URL handling.
- Portraits lack intrinsic dimensions and `loading`/decoding policy, increasing layout shift.
- There is no print stylesheet. Navigation/buttons should be omitted in print, accordions/proof stages expanded, URLs or DOI identifiers retained, and colors converted to legible monochrome.
- External links have no consistent cue or explicit security relation.
- Pages lack description, canonical URL, Open Graph/Twitter preview data, and profile-specific titles. These are discoverability/editorial defects, not a reason for a framework.

### 9.4 Modest academic design system

Build on the existing visual identity with:

- a restrained navy/ink, warm paper, muted red, and one accessible link blue;
- system-first bilingual typography: a readable serif stack for long-form essays and a sans-serif stack for navigation/UI, with tested CJK fallbacks;
- a content measure around 68–75 characters for English and an appropriate wider CJK measure;
- consistent spacing, border, radius, shadow, and focus tokens in `:root`;
- calm section rules, source-note panels, claim-status badges, bibliographic hanging indents, and formal figure captions;
- a responsive header that wraps at tablet widths and becomes a disclosed menu only if simple wrapping cannot keep every target reachable;
- visible `:focus-visible`, reduced-motion rules, print styles, and formula overflow utilities.

This should read as a documented digital-history project, not as a corporate card grid. Decorative gradients, excessive motion, and generic “hero” marketing language should be minimized, but that is Stage 3 design work—not a Stage 1 bug fix.

## 10. Scholarly-content and source audit

### 10.1 Classification of major claims

| Claim/topic | Classification | Audit finding and required wording |
|---|---|---|
| Ladd-Franklin's logic “amounts to” or closely anticipates System D | **Research hypothesis / unsupported in the current site** | Cook's recent reconstruction supports a modal reading “much like” later systems, but the cited public abstract does not identify System D and the site gives no translation, axiom comparison, semantics, or derivability proof. Present only as the project's testable research question unless a formal source is supplied. |
| Eugene Shen's 1927 contribution was a “rigorous defense” during a controversy | **Likely incorrect or misleading** | Shen's *Mind* paper gives a concise exposition of Ladd-Franklin's notation, eight proposition forms, transformations, and reduction of the syllogism to one formula. It does not respond to critics, establish System D, or chiefly defend geometric properties. Ladd-Franklin cited Shen in her later 1928 priority note; he did not intervene “during” that later dispute. |
| Ladd-Franklin's exclusion/inclusion notation as shown | **Likely incorrect or misleading** | The overlined wedge is the sign of exclusion; the plain/incompleted wedge is its contradictory, “incomplete exclusion,” expressing overlap in the class interpretation. It is not classical propositional disjunction. The current selector reverses/renames these relationships. |
| \(\infty\) and \(0\) equal truth and falsity | **Plausible but requires qualification** | They function as the universe of discourse and its negative/zero class in this algebraic setting. Mapping them directly to Boolean truth/falsity erases the class/universe interpretation and should be explicitly labeled a limited modern analogy. |
| Current “antilogism” string \((a\lor b)(c\lor d)(e\lor f)<0\) | **Unsupported in the current site** | This exact string was not found in the reviewed Ladd-Franklin or Shen sources and appears to combine modernized signs and variables without a source. Replace it with a facsimile/transcription and citation from a chosen primary passage; explain the inconsistent-triad form rather than inventing a normalized formula. |
| Relationship of Lewis's Systems A and B | **Plausible but requires qualification** | *Symbolic Logic* Appendix II works with postulate sets A and B. A is connected to Lewis's repaired earlier system; B is the separately axiomatized Chapter VI basis used in the modal extensions. The site should cite the edition/pages and avoid suggesting that all later S1–S5 are a simple linear sequence from one base. |
| Becker's C10, C11, C12 | **Verified at formula level; interpretation requires qualification** | Appendix II records C10 (4-like), C11 (5-like), and C12 (B-like/Brouwerian) in Lewis's notation. Modern labels 4/5/B are useful but must be marked as modern correspondences, not substituted for Becker/Lewis's historical conceptual language. |
| Shen Yuting's exact theorem | **Verified with scope correction** | Within either relevant Lewis base—especially System B in this presentation—C10+C12 derives C11. Appendix II credits Y. T. Shen for this direction. The appendix also records C11→C10 and C11→C12, but does not assign that reverse direction to Shen. |
| “S4 + B = S5” | **Plausible but requires qualification** | Acceptable as a modern mnemonic only after defining the historical base and labels: within Lewis's System B, C10+C12 ⊢ C11; C11 also yields C10 and C12. Therefore the corresponding extensions are equivalent. Do not present set-theoretic equality without the base, definitions, and two directions. |
| Strict-equivalence replacement in the displayed proof | **Verified as essential to the reconstruction** | The last move is not mere textual simplification. It depends on the historical calculus's replacement/substitution of strict equivalents inside the relevant context. Label the five-stage display a modern reconstruction from *Symbolic Logic*, not a verbatim manuscript proof by Shen. |
| Site's list of System B axioms | **Unsupported as “complete”** | The page shows B1–B7 but does not disclose that B8–B9 are omitted. If they are not needed for the proof, label the list “axioms used here” and cite the complete source. |
| Wajsberg | **Plausible but requires qualification** | Lewis records matrices transmitted by Wajsberg in 1927 and an S5-equivalent system. A 1933 completeness/formalization claim needs its exact publication and should not overwrite the earlier correspondence chronology. |
| Parry was W. H. Whitehead's student and proposed analytic implication in 1933 | **Likely incorrect or misleading** | The person is A. N. Whitehead. Parry's account places the work in his 1932 thesis after a 1931 Vienna presentation, with a brief 1933 report. His variable-sharing/proscriptive principle is important to the history of relevance logic, but “founded relevance logic” needs historical qualification. |
| Shen's syntactic result “liberated” later semantics or prevented wasted topological work | **Research hypothesis / unsupported counterfactual** | The result clarifies extension relationships. No evidence currently establishes causal transmission to McKinsey, Tarski, or later semantic research. Remove the counterfactual and separate mathematical significance from historical influence. |
| Tang supplied a rigorous topological/algebraic semantics for S2 in 1936–37 | **Likely incorrect or misleading** | The relevant paper is from 1938. Tang adds a Boolean-algebraic operation interpreted as interior and defines possibility by closure, deriving Lewis postulates/rules. Baylis's contemporary review notes that the converse was not shown; the structure validates an extra principle (C10) while rejecting C11/C12. It should not be called an exact sound-and-complete semantics for S2 without further proof. |
| Tang preceded “McKinsey and Tarski” | **Plausible but requires qualification** | Tang predates McKinsey's 1941 and McKinsey–Tarski's 1944 classic work, but Tarski also published relevant topological work in 1938. Use “an early/pioneering 1938 topological interpretation, prior to the McKinsey–Tarski 1944 treatment,” not an unqualified claim of priority over Tarski. |
| Nick Bezhanishvili “confirmed” Tang's result | **Unsupported in the current site** | A private confirmation is not documented or citable. Replace the personal appeal with published, coauthored scholarship that places Tang among the pioneers. If correspondence will be cited, obtain permission and archive date/context. |
| Tang's name and dates | **Dates verified; name requires correction** | 1898–1951 is supported. Authoritative forms use historical byline “Tang Tsao-Chen,” pinyin “Tang Zaozhen,” and Chinese 湯璪真/汤璪真. The site's 汤藻真 is likely a character error. Preserve existing URL paths for compatibility while correcting display/authority data after review. |
| Tang's Mao connection | **Plausible but requires careful sourcing** | Biographical sources support an early classmate/friend connection and later assistance to Tang's family. It is secondary to his mathematical work and should be cited, neutrally worded, and not used as the profile's chief evidence of significance. |
| Jin as founder/transmission node | **Verified in broad outline** | Jin founded Tsinghua's philosophy department, studied contemporary logic, and introduced/discussed international logic in China. His Harvard period, Lewis-related notes, and *Logic* support an evidence-based “transmission node” description. |
| Jin treated Ladd-Franklin, Eugene Shen, and Lewis | **Verified, but editions/pages are required** | The reviewed 1935 teaching text explicitly names Ladd-Franklin and 沈有乾; other work documents Jin's attention to Lewis. Distinguish the 1935 lecture/handout from later commercial editions and cite page images or stable editions. |
| Jin on Carroll's paradox and logical normativity | **Historical core verified; normativity is interpretive** | Jin's “On ‘Therefore’” responds to Carroll's regress, and a modern English translation exists. His account can ground a normativity inquiry, but the specific philosophical thesis must be argued rather than asserted. |
| Jin's realism, anti-psychologism, and constructivism | **Mixed** | An objectivist/new-realist reading of implication has textual support. “Anti-psychologism” is plausible but needs explicit textual criteria. “Constructivism” is undefined and unsupported; state which proof-theoretic, epistemic, or social sense is intended before using it. |
| Jin was “not mathematically trained,” “absolute core,” or “irreplaceable” | **Likely misleading or promotional** | His doctorate was in political science and his later logical training is documented; the negative contrast is unnecessary. “Absolute,” “irreplaceable,” “monumental,” and similar language should be replaced by sourced institutional/intellectual roles. |
| Names, dates, transliterations, affiliations | **Mixed; insufficiently controlled** | Add authority records and source dates. Preserve historical publication bylines while providing normalized pinyin and Chinese names. |
| Listed project-team descriptions | **Unsupported in the current site as project roles** | Public institutional biographies can verify affiliations/interests, not consent, membership, or a person's project responsibility. Name the role, institutional link, ORCID if available, and “last verified” date; confirm participation before publication. Avoid anonymous “PhD Researchers (CASS).” |

### 10.2 Places where hypotheses are currently stated as settled fact

At minimum:

- `scholar.html` says Roy Cook regards Ladd-Franklin as the “true pioneer” and says her framework resembles System D without the qualification visible in Theme I.
- Theme I's symbol explanations assert System D-like operator properties without a demonstrated formal mapping.
- Tang's profile says a named scholar “confirmed” a rigorous S2 semantics in 1936–37.
- Jin's profile says his activity caused modal logic to “take root” and calls his role irreplaceable.
- Theme II says Shen's syntactic cleanup liberated later semantics and offers a counterfactual about later mathematicians.
- Theme II treats a modern reconstructed proof and modern frame vocabulary as if they directly described the historical actors' reasoning.

Every such passage needs a visible status label or prose distinction among **documented fact**, **formal reconstruction**, **interpretive thesis**, **research question**, and **planned investigation**.

### 10.3 Source baseline

The following sources are sufficient to establish a safer first baseline; exact editions/pages should be recorded in the site's eventual reference data:

#### Primary sources

- Christine Ladd-Franklin, “On the Algebra of Logic,” in C. S. Peirce, ed., *Studies in Logic* (1883), pp. 17–71. [Internet Archive scan](https://archive.org/details/studiesinlogic00gilmgoog).
- Eugene Shen, “The Ladd-Franklin Formula in Logic: The Antilogism,” *Mind* 36(141), 1927, 54–60. [Oxford Academic](https://academic.oup.com/mind/article-abstract/XXXVI/141/54/948757), DOI `10.1093/mind/XXXVI.141.54`.
- Christine Ladd-Franklin, “The Antilogism,” *Mind* 37(148), 1928, 532–534. [Oxford Academic](https://academic.oup.com/mind/article-abstract/XXXVII/148/532/981332).
- C. I. Lewis and C. H. Langford, *Symbolic Logic* (1932; relevant later-edition Appendix II, pp. 492–502). A reviewed scan is available at [Hist-Analytic](https://www.hist-analytic.com/Lewisstrict.pdf); publication details should cite the edition actually quoted.
- Tang Tsao-Chen, “Algebraic Postulates and a Geometric Interpretation for the Lewis Calculus of Strict Implication,” *Bulletin of the American Mathematical Society* 44(10), 1938, 737–744. [DOI](https://doi.org/10.1090/S0002-9904-1938-06860-7).
- Tang Tsao-Chen, “A Paradox of Lewis's Strict Implication,” *Bulletin of the American Mathematical Society* 42, 1936, 707–709. [DOI](https://doi.org/10.1090/S0002-9904-1936-06406-2).
- Jin Yuelin, *Logic* / 《逻辑》, with the 1935 teaching text and later edition distinguished. A public scan is available through [Wikimedia](https://upload.wikimedia.org/wikipedia/commons/3/32/NLC511-02005891-72306_%E9%82%8F%E8%BC%AF.pdf); bibliographic catalog metadata must be checked before citation.

#### Secondary and contextual sources

- Roy T. Cook, “Understanding Christine Ladd-Franklin's Logic,” *Australasian Journal of Logic* 22(4), 2025. [Journal PDF](https://ojs.victoria.ac.nz/ajl/article/download/8246/8667/16185). The site's provisional “2024/2025” entry should be replaced by the journal's exact record.
- Roy T. Cook, UNILOG 2025 keynote abstract. [Conference page](https://sites.google.com/view/unilog2025/k-speakers/roy-cook). This supports a modal interpretation, not by itself a System D equivalence.
- Charles A. Baylis, review of Tang's 1938 paper, *Journal of Symbolic Logic* 4(1), 1939. [DOI](https://doi.org/10.2307/2266218).
- W. T. Parry, “Analytic Implication; Its History, Justification and Varieties,” in *Directions in Relevant Logic* (1989). Use for Parry's retrospective chronology, with the usual caution about recollection.
- Guram Bezhanishvili and coauthors, modern work locating Tang in the early history of topological semantics, including [*Journal of the London Mathematical Society* (2025), DOI 10.1112/jlms.70090](https://doi.org/10.1112/jlms.70090). Credit all authors of the particular claim.
- Jan Vrhovski, work on the rise of modern logic in China and Jin Yuelin, [*History and Philosophy of Logic* (2021), DOI 10.1080/01445340.2021.1904663](https://doi.org/10.1080/01445340.2021.1904663).
- Xinwen Liu and Huaxia Rong, English translation/discussion of Jin's “On ‘Therefore’,” *Acta Baltica Historiae et Philosophiae Scientiarum* 5(2), 2017; see the [CASS research notice](https://philosophy.cssn.cn/kygz/xszm/ljx/202106/t20210618_5341054.html) and cite the publication itself in the final bibliography.

The supplied audit corpus also included `Shen_Yuting.pdf`, `沈有鼎与严格蕴含扩张中的公理归约.pdf`, `tang.zip`, and `CNLGN_ModLog_Private_Archive.zip`. These were useful for page-level verification and source discovery. They are not automatically cleared for redistribution.

## 11. Information-architecture assessment

### 11.1 Homepage

The homepage does communicate the broad project topic, four themes, team names, and two publication leads. It does not adequately distinguish:

- established results from active hypotheses;
- pages readers can open now from themes not yet published;
- project personnel from external collaborators or scholars discussed;
- project publications from accepted/forthcoming/placeholder records;
- the four principal Chinese scholars from the Western interlocutors;
- historical evidence from modern formal reconstruction.

The four-theme card grid is a useful organizing device and should be preserved. Add a compact project-status statement, visible labels such as “published page,” “research in progress,” and “planned,” and a sourced one-sentence connection for each theme. Do not imply missing Theme III/IV pages exist.

### 11.2 Revised site map

1. **Home** — scope, status, four evidence-qualified themes, current outputs, team, and latest revision.
2. **Research themes** — a hub plus Theme I–IV pages; each page states claim status, primary sources, interpretation, and open questions.
3. **Scholars** — directory and generic profiles with authority-controlled names and linked works.
4. **Chronology and connections** — begin with one evidence-backed timeline; add network view only after edge evidence is curated.
5. **Publications and resources** — project outputs, presentations, primary texts, secondary literature, lawful access, and archival restrictions.
6. **Interactive logic** — only demonstrations that have an explicit learning objective, source/model statement, and text equivalent. It can initially link to repaired components embedded in Themes I/II rather than duplicate them.
7. **Project team** — verified roles, affiliations, responsibilities, and contact.
8. **Method and editorial policy** — transliteration, dating, claim-status, citation, correction, accessibility, and bilingual editorial rules.
9. **Citation and reuse** — source-code license, content license, image-specific rights, citation format, and version/date.

This can be implemented with a small number of pages. “Method and editorial policy” and “Citation and reuse” may initially be sections of one Project page. A separate page is justified only when the content is substantial.

## 12. New-page specifications

These are content/technical specifications, not finished prose or HTML. Substantive drafting must wait for verified bilingual source notes.

### 12.1 Theme III: proposed `research-3.html`

**Working title:** Tang Tsao-Chen / Tang Zaozhen and an Early Topological Interpretation of Lewis's Strict Implication.

**Research question**

What exactly does Tang's 1938 Boolean-algebraic construction prove about Lewis's calculus; how should its interior/closure interpretation be related to S2 and later topological semantics; and what priority or influence claims are warranted?

**Required sections**

1. Authority note: 湯璪真/汤璪真; Tang Tsao-Chen historical byline; Tang Zaozhen pinyin; 1898–1951.
2. Historical setting: Lewis's strict implication, Tang's 1936 strict-implication papers, and the distinct 1938 geometric paper.
3. Primary-source walkthrough: define the Boolean operations and Tang's unary operation using his notation; give a side-by-side modern transcription.
4. Exact result: state which Lewis postulates/rules Tang derives; state Baylis's observation that the converse/completeness was not shown.
5. Interior/closure interpretation: explain necessity/interior and possibility/closure without claiming arbitrary visual shrinking.
6. System identification: explain why “semantics for exactly S2” is stronger than present evidence, including the extra principles validated/rejected by the reviewed model.
7. Chronology: Tang 1938, relevant Tarski 1938 work, McKinsey 1941, and McKinsey–Tarski 1944; distinguish publication priority from conceptual genealogy.
8. Significance and uncertainty: separate “pioneering early interpretation” from unproven direct influence.
9. Sources and rights: link to legitimate journal/DOI access; do not host supplied scans without permission.

**Primary-source basis**

- Tang's 1936 paradox paper and related Boolean-algebra paper;
- Tang's 1938 *BAMS* paper, DOI above;
- Baylis's 1939 review;
- Lewis/Langford edition used for the target calculus.

**Bibliography requirements**

Record author authority forms, exact titles, journal volume/issue/pages, dates, DOI, access status, and the edition/pages of Lewis. Include modern histories by full author list. Any personal communication must have date, context, permission, and an archival locator or be omitted.

**Suitable visuals**

- a precise mapping table: Tang notation → Boolean/topological reading → modern modal notation;
- a sourced chronology, not a decorative “firsts” graphic;
- optionally, the finite-topology visualizer specified in Section 6 after mathematical review;
- a diagram showing which axioms the construction validates, refutes, or leaves unestablished.

**Uncertainties to preserve**

Exact completeness/faithfulness to S2; relation to Tarski's same-year work; evidence of direct transmission; exact submission chronology; whether later labels should be projected onto Tang's calculus.

**Bilingual plan**

Use parallel section IDs, not sentence-by-sentence machine-like substitution. Keep historical paper titles in the publication language with a bracketed translation. Store names in authority fields. Both languages must carry identical claim-status labels and citation IDs.

**Links**

Link to `scholar.html?id=tang-zaozhen`, the Resources page's Tang bibliography, and the chronology. Preserve the existing profile URL even if display spelling changes.

### 12.2 Theme IV: proposed `research-4.html`

**Working title:** Jin Yuelin as Interpreter and Transmission Node in Early Chinese Logic.

**Research question**

How did Jin document, teach, reinterpret, and connect work by Ladd-Franklin, Eugene Shen, Lewis, Russell, and Carroll; and which claims about realism, normativity, psychologism, or constructivism are historical findings versus the project's interpretive thesis?

**Required sections**

1. Biographical/institutional frame: Tsinghua, Harvard study, teaching, and the publication history of *Logic*.
2. Documented textual network: exact passages naming Ladd-Franklin and 沈有乾, Jin's engagement with Lewis, and Russell's role.
3. Carroll's regress: Jin's “On ‘Therefore’,” its argument, and the relation between implication and acts of recognition/inference.
4. Transmission mechanisms: teaching, textbooks, citations, correspondence or personal ties only where documented.
5. Interpretive theses: logical normativity, objectivism/realism, anti-psychologism, and any carefully defined sense of constructivism.
6. Counterevidence and limits: no causal language such as “made modal logic take root” without reception evidence.
7. Open questions and planned archival investigation.

**Historical-documentation versus thesis rule**

Every subsection should label evidence as:

- `Documented`: directly supported by a primary passage or archival record;
- `Reconstruction`: modern formal/philosophical restatement;
- `Interpretive thesis`: argued by the project;
- `Open question`: evidence still sought.

**Bibliography requirements**

Use exact Jin editions and page numbers; distinguish the 1935 teaching text from later publication; cite “On ‘Therefore’” in Chinese and the Liu/Rong translation; include peer-reviewed histories of Jin, Lewis reception, Russell/new realism, and Chinese logic. Record archival collection identifiers rather than uploading restricted images.

**Suitable visuals**

- an evidence-backed timeline of Jin's education, teaching, publications, and documented references;
- a network with edge types such as “studied with,” “cited,” “taught,” and “interpreted,” each opening a source note;
- no undifferentiated influence arrows.

**Bilingual plan**

Use stable citation anchors shared by both languages. Quote only short, rights-compliant excerpts, with transcription/translation status. Explain culturally specific institutions and edition history in both languages rather than shortening the English account.

**Links**

Link to `scholar.html?id=jin-yuelin`, the Shen/Ladd Theme I context, Resources, and chronology.

### 12.3 Publications and resources page

Each record needs `id`, category, authors, bilingual display title if appropriate, year/status, venue, pages, DOI/URL, language, access status, rights note, project relation, and source verification date.

Required categories:

- **Project publications:** published, accepted, forthcoming, or in preparation—never collapse these statuses.
- **Conference presentations:** event, location/date, presenter, abstract/slides/video links, and version.
- **Primary historical texts:** exact bibliographic records and lawful publisher/repository links.
- **Secondary literature:** peer-reviewed work and authoritative histories.
- **Slides and teaching materials:** version/date, creator, license, and relationship to a publication.
- **Open-access materials:** stable repository/DOI and license when known.
- **Restricted archival materials:** descriptive metadata, archive/fonds/call number, access instructions, and a clear “not redistributed here” label.

Do not publish the supplied private/unauthorized scans. A bibliographic record and link to a lawful copy are the correct public service.

### 12.4 Timeline and network

The project ultimately benefits from both, but the **timeline should come first** because dates/publications are easier to verify and it can expose uncertain chronology. The network is justified only when each edge records evidence; otherwise it becomes a decorative influence diagram.

Timeline event model:

```text
id; start; end; datePrecision; eventType; people[]; works[];
institutions[]; systems[]; labelZh; labelEn; noteZh; noteEn;
sourceIds[]; certainty; editorialStatus
```

Network model:

```text
node: id; type(person|work|institution|system); authorityLabel; aliases[]
edge: source; target; relation(cites|corresponds|teaches|studies-with|
      critiques|formalizes|later-interprets); direction; start; end;
      sourceIds[]; certainty; noteZh; noteEn
```

Explanatory value:

- chronology reveals simultaneous versus sequential work and prevents false priority claims;
- typed edges distinguish direct contact, textual citation, institutional connection, and modern comparison;
- uncertainty and source IDs let readers audit the project's inference.

Use an accessible HTML table/list as the canonical representation. A visual layer may filter it but must not be the only access path.

## 13. Recommended target architecture

### 13.1 Static structure

```text
/
  index.html
  research-1.html
  research-2.html
  research-3.html          # only in Stage 4
  research-4.html          # only in Stage 4
  scholar.html
  CLF.html                 # compatibility route after content parity
  resources.html           # Stage 4
  chronology.html          # Stage 4 if data is ready
  css/
    base.css
    components.css
    print.css
    research.css
  js/
    language.js
    math.js
    accordion.js
    scholars-data.js
    scholar-page.js
    research-1-symbols.js
    research-2-proof.js
    research-2-topology.js # only after a reviewed model
  data/
    references.json        # optional once shared citations justify it
    chronology.json        # Stage 4
    network.json           # only when evidence exists
  portraits/
    ...                    # preserve stable current paths
```

This is a target, not an instruction to create every file at once. Stage 2 should extract one shared concern at a time and keep pages working after every commit.

### 13.2 Shared shell strategy

For the current page count, retain small semantic nav/footer markup in each HTML page so navigation works without JavaScript. Centralize its style, label keys, route list, and acceptance test. JavaScript-injected navigation would remove HTML duplication but creates blank/no-JS failure and SEO/accessibility cost.

If the site grows beyond roughly ten substantive pages and nav drift remains a problem, introduce a tiny pre-render/build include step. That decision should be evidence-driven. A framework is not needed.

### 13.3 Content/data policy

- Store UI strings centrally; keep long scholarly prose as reviewable HTML or structured source data rather than monolithic executable dictionaries.
- Put scholar authority/data in `scholars-data.js` now.
- Give citations stable IDs and let both language versions refer to the same bibliographic record.
- Keep portrait filenames/paths stable; add a manifest with creator/source/date/rights/alt/caption.
- Put page-specific logic only on the page that needs it.
- Mark every substantive claim with editorial status in source notes, even if the public rendering uses prose rather than badges everywhere.

### 13.4 Dependencies and checks

No runtime framework and no backend are required.

| Dependency/check | Benefit | Cost | Recommendation |
|---|---|---|---|
| Pinned/vendored KaTeX | Stable high-quality math | Vendoring adds files; CDN adds availability risk | Keep pinned; prefer vendoring for durability or add SRI/fallback |
| HTML validation | Finds malformed tags/IDs/attributes | Dev-only setup | Add in Stage 0/1 |
| ESLint | Finds duplicate keys, dead code, unsafe globals | Small config/maintenance | Add targeted vanilla-JS config in Stage 2 |
| Broken-link checker | Verifies local routes/assets and external links | External links can be flaky/rate-limited | Run local links on every change; external links on a schedule/manual release check |
| axe or Pa11y smoke test | Catches common accessibility regressions | Headless browser dependency; not a full audit | Add a small route matrix in Stage 3 |
| Local static server | Reproduces GitHub Pages path/fetch behavior | Negligible | Document `python -m http.server` or equivalent |
| Scholar/image schema test | Prevents bad IDs, sparse arrays, missing images | Tiny custom script | Add in Stage 1/2 |
| Screenshot widths | Detects nav/formula overflow | Baseline maintenance | Record 320/375/768/1366 px in Stage 0 |

GitHub Actions can run these checks while Pages continues to publish plain static files. Do not add bundling, client routing, React/Vue, a database, or a full static-site generator merely to centralize eight pages.

## 14. Staged Codex implementation plan

### Stage 0 — Baseline and safeguards

**Objective:** Freeze a reproducible behavioral/editorial baseline before editing.

**Likely files to change:** ideally none for the baseline task; a subsequent approved task may add `docs/testing.md` or a small test checklist/config.  
**Must remain untouched:** all current HTML/CSS/JS/prose and portraits during evidence capture.  
**Dependencies:** audited commit, local static server, current Pages route, browser widths, approved claim-protection list.  
**Risks:** treating source-diagnosed mobile behavior as confirmed; failing to record language/interactive state; tests that encode current false scholarship as desired output.  
**Acceptance criteria:**

- route matrix includes all five scholar IDs, missing/unknown IDs, and `CLF.html`;
- screenshots at 320, 375, 768, and desktop;
- keyboard walkthrough for nav, accordions, symbol panel, proof area, topology controls, and images;
- raw TeX/CDN-blocked case recorded;
- protected prose/formula excerpts and known scholarly corrections recorded;
- deployment from `main` remains unchanged.

**Suggested post-stage audit:** compare live and local screenshots/routes; confirm no file change if Stage 0 is evidence-only.  
**Task sizing:** one bounded Codex task.

### Stage 1 — Functional repairs

**Objective:** Repair confirmed P1 behavior and visibly qualify/correct materially false public claims without redesign.

**Likely files to change:** `index.html`, `script.js`, `style.css`, `research-1.html`, `research-2.html`, `scholar.html`; `README.md` only for license/status corrections after a license decision; `CLF.html` only for urgent equivalent scholarly qualifications, not canonicalization.  
**Must remain untouched:** portrait binaries; route names; supplied/private source files; substantive sections not implicated by confirmed defects; missing Theme III/IV pages.  
**Dependencies:** Stage 0 checklist; approved corrected Ladd/Shen/Tang wording; exact primary citations; decision on code/content/image licenses.  
**Risks:** combining bug fixes with redesign; altering the proof; breaking hard-coded translation markup; redirecting `CLF.html` before parity; replacing speculation with a different overclaim.  
**Acceptance criteria:**

- invalid `<i>` and empty image source are fixed;
- missing/unknown scholar IDs never render a false person;
- all current interactive controls are keyboard operable with visible focus and accessible state;
- all visible UI strings on current pages switch coherently; `lang`, title, and preference update;
- dynamic math renders after every language/interaction update and degrades readably without CDN;
- the five-stage proof stepper meets Section 5 or, if scholarly review blocks it, dead code is removed and the static proof remains fully accessible;
- current topology animation is explicitly schematic or replaced by a static, mathematically accurate explanation;
- Ladd signs, Eugene Shen characterization, Tang date/system claim, Parry's name/date, and Shen theorem scope are corrected/qualified;
- all current routes and images still resolve at the Pages base path.

**Suggested post-stage audit:** rerun the complete route/language/keyboard/math matrix and line-by-line review only the changed scholarly passages.  
**Task sizing:** divide into three small tasks:

1. HTML/profile/bilingual/accessibility foundation;
2. Theme I notation and claim correction;
3. Theme II proof/KaTeX/topology and historical qualifications.

### Stage 2 — Shared architecture

**Objective:** Reduce drift by extracting shared styles, language/math/accordion behavior, scholar data, and validation without changing the public research argument.

**Likely files to change:** current HTML pages, `style.css` or new `css/*`, `script.js` or new `js/*`, `scholar.html`, and a new scholar-data module; `CLF.html` only after parity.  
**Must remain untouched:** verified scholarly prose/formulas except mechanical markup moves; portrait binaries and stable paths; public URLs.  
**Dependencies:** Stage 1 stable behavior and tests; agreed data schemas; content-parity checklist for Ladd-Franklin.  
**Risks:** a “cleanup” that silently changes HTML/TeX escaping; loading-order regressions; loss of no-JS content; broken relative paths on GitHub Pages.  
**Acceptance criteria:**

- one language state manager and one math renderer;
- one accordion behavior;
- scholar records validate with no sparse fields and every image resolves;
- no duplicate translation keys;
- generic Ladd profile contains all verified unique content;
- `CLF.html` URL is preserved and clearly canonicalizes/links only after parity;
- local and deployed route behavior matches Stage 1.

**Suggested post-stage audit:** source-diff scholarly text, run schema/link/lint tests, disable JavaScript, and test Pages subpath deployment.  
**Task sizing:** divide into shared behavior/CSS, scholar data/template, then CLF compatibility.

### Stage 3 — Visual and accessibility modernization

**Objective:** Apply the modest academic design system and responsive/accessibility improvements without revising historical claims.

**Likely files to change:** shared CSS, semantic shell markup on all pages, accessible control markup, portrait figure markup, print CSS; page scripts only for responsive/accessibility behavior.  
**Must remain untouched:** scholarly claims, formulas/derivation, reference records, URLs, portrait pixels.  
**Dependencies:** shared architecture; contrast/type/spacing tokens; responsive baseline; accessibility acceptance plan.  
**Risks:** visual redesign masking changed content; custom mobile menu keyboard/focus traps; clipped math; CJK font regressions; hiding content in print.  
**Acceptance criteria:**

- no horizontal page overflow at 320–1440 px;
- primary navigation and language control remain reachable;
- WCAG AA contrast for normal text and controls;
- visible focus, skip link, current-page indication, proper heading structure;
- reduced-motion and print behavior;
- long formulas/bibliographies remain readable;
- portrait layout has stable dimensions and accessible controls;
- automated smoke checks plus manual keyboard/screen-reader spot check pass.

**Suggested post-stage audit:** responsive visual regression, contrast scan, axe/Pa11y smoke, manual keyboard and print/PDF review.  
**Task sizing:** two tasks: design tokens/responsive shell, then content components/interactions/print.

### Stage 4 — New research and resource pages

**Objective:** Add only pages with supplied and verified bilingual scholarly content.

**Likely files to change:** new `research-3.html`, `research-4.html`, `resources.html`, optionally `chronology.html` and associated reviewed data; existing nav/home only after each page is ready.  
**Must remain untouched:** existing Theme I/II arguments and interactions except links; scholar canonical routes; private scans.  
**Dependencies:** approved specifications in Section 12; exact bibliography; rights/access review; bilingual subject-matter review; timeline/network source data.  
**Risks:** Codex inventing connective prose or priority claims; unauthorized scans; decorative evidence-free network; launching placeholder pages as complete research.  
**Acceptance criteria:**

- every substantive claim has a source/status;
- both languages express the same epistemic strength;
- no unauthorized asset is copied;
- Theme III accurately distinguishes interpretation/model from completeness and 1938 from 1936;
- Theme IV distinguishes documentation from project thesis;
- timeline/network entries expose sources and uncertainty;
- new routes pass the shared accessibility/language/link suite.

**Suggested post-stage audit:** independent subject-matter review per theme, bibliographic verification, rights check, and bilingual parity review.  
**Task sizing:** separate tasks for Theme III, Theme IV, Resources, and chronology/network. Do not generate them together.

### Stage 5 — Scholarly source integration

**Objective:** Complete citation, claim-status, editorial, authority, and reuse infrastructure across the whole project.

**Likely files to change:** all content pages, reference data, project/method/reuse page, README, image manifest, metadata.  
**Must remain untouched:** working interaction code except citation hooks; formal proof unless new peer review requires a separately scoped correction; URLs.  
**Dependencies:** stable bibliographic schema; license decision; image rights research; editorial/transliteration policy; named reviewer sign-off.  
**Risks:** citation churn, inconsistent editions, overlong public pages, applying a project license to third-party material, or deferring urgent false claims that should already have been fixed in Stage 1.  
**Acceptance criteria:**

- every major historical/logical claim has a source note or explicit research-status label;
- bibliographic records are exact and deduplicated;
- names/transliterations use authority records;
- method/correction policy and version dates are public;
- source, text, and image licenses are distinct and accurate;
- restricted items have locator metadata only;
- citation exports/links resolve.

**Suggested post-stage audit:** scholarly peer review, rights/license review, full external-link check, and citation spot-check against primary pages.  
**Task sizing:** split by theme plus one editorial/licensing integration task.

## 15. Prioritized repair register

Locations use stable file/element/function names rather than mutable line numbers and refer to the audited commit.

| ID | Severity | Category | Affected file/location | Observed behavior | Underlying cause | Scholarly or user-facing consequence | Recommended repair | Acceptance test | Stage |
|---|---|---|---|---|---|---|---|---|---|
| TECH-01 | P2 | Technical defect | `index.html`, publications list | Italics continue into later DOM/content | `<i>` is closed with another `<i>` | Visually corrupts homepage hierarchy; invalid HTML | Correct closing tag and validate document | Validator passes; only title is italic in live DOM | 1 |
| TECH-02 | P1 | Technical defect | `research-2.html`, `showNextStep()`/`resetSteps()` | No proof controls or step elements exist | Dead code never connected to DOM | Advertised stepper is absent; maintenance confusion | Implement Section 5 stepper around unchanged proof, or remove dead code if review rejects stepper | Full proof test matrix in Section 5 | 1 |
| TECH-03 | P1 | Technical defect | `research-2.html`, topology update functions | Dynamic formulas display raw `$...$` | Update path omits KaTeX render | Broken math display after normal interaction | Call one shared renderer on changed output root | Every button/state/language sequence shows rendered math; CDN-blocked fallback readable | 1 |
| TECH-04 | P2 | Technical defect | `research-2.html`, KaTeX initialization | Body is rendered more than once initially | Auto-render `onload` plus `DOMContentLoaded` render | Redundant work and brittle rerender behavior | Use one readiness path and root-scoped renders | Instrumented render count is one initially and one per replaced root | 1/2 |
| TECH-05 | P1 | Technical defect | `scholar.html`, route selection | Unknown/missing IDs display Shen Yuting | Default fallback is used for invalid input | A URL can falsely identify the wrong scholar | Validate IDs; unknown gets not-found, missing gets directory/intentional choice | All known IDs pass; unknown/missing never show a person silently | 1 |
| TECH-06 | P2 | Technical defect | `scholar.html`, Shen Yuting English `pubs` | Sparse empty array entry | Malformed inline data | Silent data loss and unstable future rendering | Remove empty slot; validate schema | Data test rejects sparse/empty publication entries | 1/2 |
| TECH-07 | P1 | Technical/accessibility defect | `scholar.html`, portrait | Image cycles only by clicking image; generic alt; initial empty source | Image used as control; source assigned late | Keyboard/screen-reader users cannot use it; layout shift/broken state | Use figure and explicit buttons; initial valid source/dimensions; localized alt/caption/error | Keyboard cycles; state announced; image failure gives text; CLS materially reduced | 1/3 |
| TECH-08 | P1 | Technical/accessibility defect | Theme I/II accordion buttons/panels | Visual toggle works but state/relationship/focus is absent; outline removed | No ARIA contract or focus design | Major repeated accessibility failure | Shared accessible accordion with `aria-expanded`, `aria-controls`, IDs, visible focus | Keyboard and screen reader expose state for every panel | 1/2 |
| TECH-09 | P1 | Technical/accessibility defect | All nav implementations and `style.css` | No narrow-screen behavior; likely overflow/obscured language control | Single no-wrap flex row; duplicated nav | Core navigation may be unreachable on mobile | Confirm at target widths; add wrapping/collapse with correct focus/order | No page overflow and all controls reachable at 320/375/768 px | 1/3 |
| TECH-10 | P1 | Technical defect | All language implementations | Partial translation, static `lang`/title, no persistence | Five independent incomplete toggles | Core bilingual promise fails and assistive language is wrong | Stage 1 fill gaps/update state; Stage 2 consolidate | Two-way toggle parity, correct `lang`/title, preference across every route | 1/2 |
| TECH-11 | P2 | Technical defect | `research-2.html`, `p_1_logic_box` | Duplicate key silently changes Chinese B2 to “析取化简” | Duplicate object keys | Incorrect logical label after language rendering | Remove duplicate; label conjunction correctly; lint duplicate keys | Dictionary test has unique keys; both languages match formula | 1 |
| TECH-12 | P2 | Technical defect | `index.html`, publication `href="#"` | Link appears actionable but goes nowhere/top | Placeholder shipped publicly | Reader cannot access or assess output | Replace with verified publication/status/URL or non-link text | No `href="#"`; status and destination accurate | 1/5 |
| TECH-13 | P2 | Technical/accessibility defect | All interactive buttons | Many buttons omit `type="button"` | Implicit default relied upon | Future form embedding can submit unexpectedly | Add explicit type to non-submit buttons | DOM test finds no unlabeled implicit button types | 1 |
| TECH-14 | P2 | Technical defect | External `_blank` links | No explicit `rel` or external cue | Repeated hand-authored links | Minor security/context issue | Add `noopener noreferrer` and accessible cue policy | Link check confirms attributes and understandable label | 1/2 |
| TECH-15 | P2 | Technical defect | All pages | Generic/missing description, canonical, OG metadata; profile title static | No metadata model | Poor discoverability/sharing and ambiguous profiles | Add page/profile metadata from trusted data | Each route has accurate title/description/canonical preview | 2/3 |
| TECH-16 | P2 | Technical/accessibility defect | Proof/formula/bibliography blocks | Long content has inconsistent overflow handling | Inline styles/no shared utilities | Mobile clipping and unreadable references | Shared overflow/wrapping/hanging-indent components | 320 px test shows no clipped formula or URL | 3 |
| TECH-17 | P2 | Technical/accessibility defect | Sitewide | No skip link, print rules, or reduced-motion behavior | Minimal shared CSS | Slower keyboard use; poor print/export; motion preference ignored | Add shared skip/focus/print/motion rules | Keyboard, print preview, reduced-motion tests pass | 3 |
| TECH-18 | P2 | Technical defect | Portrait assets/template | No intrinsic dimensions, loading policy, failure handling | Asset metadata absent | Layout shift and silent broken images | Add manifest/dimensions and `onerror` UI | Every image reserves space and failure is visible | 1/3 |
| ARCH-01 | P1 | Architectural defect | `CLF.html` and `scholar.html?id=ladd-franklin` | Two editable profiles for one scholar differ | Initial standalone page survived generic-template adoption | Facts/translations drift; unclear canonical URL | Make generic profile canonical after verified content parity; preserve old URL | Parity checklist passes; all internal links canonical; old URL remains useful | 2 |
| ARCH-02 | P1 | Architectural defect | Research pages/scholar/CLF inline blocks | Presentation, data, content, and behavior are co-located | Page-by-page growth without shared modules | Small fixes risk broad regressions; difficult review | Extract shared CSS/language/math/accordion modules incrementally | One implementation per shared concern; behavior unchanged | 2 |
| ARCH-03 | P2 | Architectural defect | All page nav/footer markup | Independently maintained bars/labels | No shell policy | Link/language drift | Retain semantic HTML but centralize style/labels/route tests | All pages expose same targets/current state | 2 |
| ARCH-04 | P1 | Architectural defect | `scholar.html`, inline `scholars` object | Data, HTML, routing, and behavior coupled | Single-file convenience | Schema errors and difficult scholarly review | Move to validated shared JS data module | Schema/ID/image tests pass; graceful module-failure state | 2 |
| ARCH-05 | P2 | Architectural defect | Repository root | No validation, lint, accessibility, or link checks | Prototype workflow | Regressions such as unclosed tag/duplicate key survive | Add lightweight dev-only checks; no runtime framework | Checks catch seeded malformed tag/key/path | 0/2/3 |
| ARCH-06 | P2 | Architectural defect | Theme II, KaTeX CDN | Old pinned version, no SRI/fallback | Direct CDN includes | Long-term availability/integrity and failure UX risk | Test upgrade separately; vendor or add SRI/fallback | Blocked-CDN and integrity/version test documented | 1/2 |
| ARCH-07 | P2 | Architectural defect | `README.md` and repository root | README promises MIT source license but `LICENSE` is absent; content/image rights unclear | Licensing statement not implemented | Reuse terms are unreliable; third-party material may be mislicensed | Obtain owner decision; add accurate code/content/image-specific notices | Live license target resolves and excludes unowned assets appropriately | 1/5 |
| ARCH-08 | P1 | Architectural/scholarly defect | All portrait assets | No creator/source/date/rights records | Images added without manifest | Attribution/reuse risk and weak scholarly provenance | Research each asset; add manifest/caption; replace only if rights demand it in a later authorized task | Every public image has a rights/source record or is removed after approval | 1/5 |
| SCH-01 | P1 | Scholarly defect | `research-1.html`, `symbolData.exclusion/inclusion` | Original signs are reversed/renamed; plain wedge treated as OR/inclusion | Historical relational notation forced into modern propositional labels | Teaches the wrong Ladd-Franklin system | Replace with primary-source facsimile/transcription and class-relation explanation | Subject reviewer matches signs/definitions to 1883/1927 pages | 1 |
| SCH-02 | P1 | Scholarly defect | `research-1.html`, `symbolData.antilogism` | Unsourced normalized formula shown as “the famous Antilogism” | Invented/unsupported synthesis | False primary notation | Remove until exact sourced formula and transcription are supplied | Every displayed historical formula has source/page and faithful notation | 1 |
| SCH-03 | P1 | Scholarly defect | Theme I and Ladd/Eugene profiles | System D relation appears as result or endorsed modern correspondence | Conference hypothesis amplified across pages | Speculation presented as established logic history | Label research hypothesis; state evidence needed; remove D from selector absent proof | Search finds no unqualified D-equivalence/anticipation claim | 1 |
| SCH-04 | P1 | Scholarly defect | Theme I and Eugene profile | 1927 paper called a defense during 1928 plagiarism dispute/geometric proof | Paper and later note conflated | Misstates Shen's contribution and chronology | Describe exposition/reduction accurately; say Ladd later cited Shen; use “priority/unacknowledged use,” not plagiarism unless quoting | Wording aligns with 1927/1928 primary texts and dates | 1 |
| SCH-05 | P2 | Scholarly defect | Theme I panel | \(\infty\)/0 equated directly with true/false | Boolean analogy replaces universe/class semantics | Conceptual distortion | Explain universe of discourse/zero class and mark any modern analogy limited | Definitions include domain dependence and source | 1/5 |
| SCH-06 | P1 | Scholarly defect | Theme II/profile, theorem summary | “S4+B=S5” lacks historical base and direction attribution | Modern slogan replaces Appendix II statement | Overcredits Shen and obscures theorem | State System B+C10+C12⊢C11; distinguish converse and attribution | Both directions/base/credit explicit in both languages | 1 |
| SCH-07 | P2 | Scholarly defect | `research-2.html`, System B list/history | B1–B7 appear complete; A/B narrative under-cited | Axioms selected for proof without omission note | Readers mistake a partial reconstruction for source system | Label subset used; cite full B1–B9 and exact Appendix/Chapter context | List visibly says what is omitted and why | 1/5 |
| SCH-08 | P2 | Scholarly defect | Theme II proof | Modern reconstruction can read as Shen's verbatim proof; strict-equivalence replacement underexplained | Interface/history layers not separated | Misrepresents provenance and key inference rule | Label reconstruction and explain replacement rule/source | Caption/status and step 5 rule are explicit | 1 |
| SCH-09 | P1 | Scholarly defect | Theme II Parry paragraph | “W.H. Whitehead”; work dated/proposed in 1933; strong founder claim | Name/date/history compressed incorrectly | Public factual errors | Correct to A. N. Whitehead; distinguish 1931/1932/1933; qualify relevance-logic role | Exact source citation and corrected names/dates in both languages | 1 |
| SCH-10 | P2 | Scholarly defect | Theme II Wajsberg paragraph | 1933 formal-foundation claim lacks exact record and obscures 1927 correspondence | Multiple milestones collapsed | Weak chronology/credit | Cite exact publication and Lewis's 1927 matrix correspondence separately | Every date maps to a named source/event | 1/5 |
| SCH-11 | P1 | Scholarly defect | Theme II significance/topology prose | Claims Shen liberated semantics and prevented hypothetical wasted work | Teleological counterfactual without reception evidence | Overstates causal historical significance | Replace with bounded mathematical significance; mark influence question open | No unsupported causal/counterfactual wording remains | 1 |
| SCH-12 | P1 | Scholarly defect | Tang profile/README | 1938 topology paper dated 1936–37; “pre-Tarskian” | Tang's 1936 and 1938 papers conflated | Material priority error | Correct chronology; say prior to McKinsey–Tarski 1944 and contemporaneous context with Tarski 1938 | Timeline/bibliography dates and claims agree | 1 |
| SCH-13 | P1 | Scholarly defect | Tang profile | “Rigorous semantics for S2” stated as settled | Model/interpretation, exact system, and completeness conflated | Overstates Tang's formal result | State exact construction and Baylis limitation; leave exact-S2 question open | Reviewer can trace each assertion to Tang/Baylis | 1/4 |
| SCH-14 | P1 | Scholarly defect | Tang profile | “Nick Bezhanishvili confirmed” without citable record | Informal authority appeal | Unverifiable attribution | Cite published work with full authors or documented permitted correspondence | Claim links to public exact source/quotation context | 1 |
| SCH-15 | P1 | Scholarly defect | Tang profile/name data | Displays 汤藻真 | Authority-character error likely propagated | Misidentifies scholar in Chinese | Review and adopt 湯璪真/汤璪真 while preserving URL alias | Authority record and source approve all display forms | 1/2 |
| SCH-16 | P2 | Scholarly defect | Jin profile | Promotional/causal terms and negative training contrast | Publicity prose substitutes for evidence | Weakens scholarly credibility | Use documented roles; mark transmission thesis; remove absolutes | Each evaluative phrase has evidence or is recast | 1/5 |
| SCH-17 | P2 | Scholarly defect | Planned Jin claims/home context | Normativity, anti-psychologism, constructivism not distinguished | Research agenda presented without definitions | Readers cannot tell evidence from thesis | Apply four-status editorial labels and define terms | Theme IV spec/review maps every claim to a status/source | 4/5 |
| SCH-18 | P2 | Scholarly defect | `scholar.html`, all `pubs`; homepage publications | Descriptions/placeholders instead of exact bibliography/status | No reference model | Readers cannot verify works; accepted/forthcoming conflated | Create structured records and accurate statuses | DOI/title/venue/date/status verified for every record | 1/5 |
| SCH-19 | P2 | Scholarly defect | Homepage team list | Roles, affiliations, and participation lack provenance/date; anonymous group | Static promotional list | May misrepresent people or responsibility | Confirm consent/role; link institution/ORCID; date verification; name contributors | Each public team entry has confirmed role and current affiliation | 5 |
| OPP-01 | P3 | Development opportunity | Missing Theme III | Homepage promises Tang theme but no essay | Planned work not implemented | Readers lack access to research basis | Implement Section 12.1 only after verified content | Theme III acceptance criteria in Stage 4 | 4 |
| OPP-02 | P3 | Development opportunity | Missing Theme IV | Homepage promises Jin theme but no essay | Planned work not implemented | Readers lack access to research basis | Implement Section 12.2 only after verified content | Theme IV acceptance criteria in Stage 4 | 4 |
| OPP-03 | P3 | Development opportunity | No resources page | Primary/secondary/project/restricted items are mixed or absent | No bibliographic IA | Research cannot be audited or lawfully accessed easily | Build structured Resources page without scans | Category/schema/rights checks pass | 4/5 |
| OPP-04 | P3 | Development opportunity | No chronology/network | Connections are asserted only in prose | No evidence data model | Priority and influence claims are hard to inspect | Build timeline first; network only with sourced typed edges | Every event/edge has certainty and source IDs; table fallback | 4 |
| OPP-05 | P3 | Development opportunity | No method/editorial/reuse page | Status/transliteration/correction rules invisible | Editorial policy not formalized | Readers cannot evaluate interpretive boundaries | Publish concise method, correction, citation, and reuse policy | Policy covers five claim states, names, versions, and rights | 5 |

## 16. Suggested first Codex task

### Stage 1A: current-route integrity and accessible bilingual foundation

This should be the first implementation task. It is deliberately bounded and should **not** rewrite the research pages, implement Theme III/IV, redesign the site, canonicalize `CLF.html`, or alter portrait binaries.

**Authorized scope**

1. Fix the homepage's unclosed `<i>` and remove/replace the `href="#"` publication control only if an exact target/status is supplied.
2. In `scholar.html`, validate the five supported IDs; show a scholar directory for missing ID and a clear not-found panel for unknown ID; remove the sparse publication entry; provide a valid initial portrait source and explicit keyboard-operable image controls with meaningful localized alt/caption text and error handling.
3. Add accessible accordion state and visible focus to the existing Theme I/II accordions without changing their scholarly prose.
4. Make the existing language toggles update `html.lang`, page title, accessible toggle label/state, and a shared persisted preference; fill only clearly mechanical missing UI translations. Do not translate or rewrite contested historical prose in this subtask.
5. Add a reusable root-scoped KaTeX render function and call it after current language and topology-log updates; remove duplicate initial body rendering; provide readable fallback when KaTeX is unavailable.
6. Add the smallest responsive navigation/formula-overflow fixes needed to pass the Stage 0 widths; do not introduce a new visual theme.
7. Add or run lightweight checks for HTML validity, known/unknown scholar routes, image paths, duplicate translation keys, bilingual state persistence, keyboard controls, and dynamic TeX.

**Explicitly out of scope**

- correcting the Ladd-Franklin notation and System D argument (Stage 1B, after approved scholarly wording);
- changing Shen Yuting's proof or building its stepper (Stage 1C);
- building a finite topology visualizer;
- moving files into the target architecture;
- redirecting/deleting `CLF.html`;
- adding new research, resources, timeline, or network pages;
- licensing decisions or publishing supplied scans.

**Completion test**

All current routes must still work at the GitHub Pages subpath; known scholar IDs must show the correct profile; missing/unknown IDs must not show a false scholar; all current controls must be keyboard usable with visible focus; the language preference must carry across current pages and set the document language/title; current dynamic formulas must render immediately or degrade readably; the homepage must validate without the italicization defect; and no substantive historical/formal claim may change in this task.
