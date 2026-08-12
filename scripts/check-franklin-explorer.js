#!/usr/bin/env node
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const repositoryRoot = path.resolve(__dirname, '..');
const engine = require(path.join(repositoryRoot, 'js/franklin-explorer.js'));

const E = engine.statement;
const R = engine.RULES;

function parseFixture(source) {
    const match = /^(E|O)\((~?[SPM]),(~?[SPM])\)$/.exec(source);
    assert(match, `Malformed test fixture: ${source}`);
    const relation = match[1] === 'E' ? 'EXCL' : 'OVERLAP';
    const literal = (token) => ({ term: token.at(-1), negated: token.startsWith('~') });
    return { relation, left: literal(match[2]), right: literal(match[3]) };
}

function argument(premiseOne, premiseTwo, conclusion) {
    return {
        mode: 'argument',
        premises: [parseFixture(premiseOne), parseFixture(premiseTwo)],
        conclusion: parseFixture(conclusion)
    };
}

function triad(...values) {
    return { mode: 'triad', statements: values.map(parseFixture), targetIndex: 2 };
}

function engineSummary(result, normalized) {
    let witness = null;
    if (result.audit) {
        witness = result.audit.countermodel || result.audit.model || null;
    }
    return { status: result.status, normalized, witness };
}

const formal = {};

formal['LF-01'] = engine.normalizeGuided('SOME_A_B', 'S', 'P');
assert.equal(formal['LF-01'].normalized, 'O(S,P)');
assert.equal(formal['LF-01'].set, 'S ∩ P ≠ ∅');
assert.deepEqual(formal['LF-01'].ruleTrace, [R.R1, R.R3]);

formal['LF-02'] = engine.normalizeGuided('NO_A_B', 'S', 'P');
assert.equal(formal['LF-02'].normalized, 'E(S,P)');
assert.equal(formal['LF-02'].set, 'S ∩ P = ∅');
assert.deepEqual(formal['LF-02'].ruleTrace, [R.R1, R.R3]);

formal['LF-03'] = engine.normalizeGuided('ALL_A_B', 'S', 'P', { renderHistorical: true });
assert.equal(formal['LF-03'].normalized, 'E(S,~P)');
assert.equal(formal['LF-03'].set, 'S ⊆ P');
assert.notEqual(formal['LF-03'].normalized, 'E(P,~S)');
assert.deepEqual(formal['LF-03'].ruleTrace, [R.R1, R.R2, R.R3]);

formal['LF-04'] = engine.normalizeGuided('SOME_A_NOT_B', 'S', 'P', { renderHistorical: true });
assert.equal(formal['LF-04'].normalized, 'O(S,~P)');
assert.equal(formal['LF-04'].set, 'S \\ P ≠ ∅');
assert.deepEqual(formal['LF-04'].ruleTrace, [R.R1, R.R2, R.R3]);

const beforeContradiction = parseFixture('E(S,~P)');
const firstContradiction = engine.contradict(beforeContradiction);
const secondContradiction = engine.contradict(firstContradiction.statement);
formal['LF-05'] = {
    status: 'NORMALIZED',
    normalized: engine.normalizedText(secondContradiction.statement),
    ruleTrace: [...firstContradiction.ruleTrace, ...secondContradiction.ruleTrace]
};
assert.deepEqual(firstContradiction.statement.left, beforeContradiction.left);
assert.deepEqual(firstContradiction.statement.right, beforeContradiction.right);
assert.deepEqual(secondContradiction.statement, beforeContradiction);
assert.deepEqual(formal['LF-05'].ruleTrace, [R.R4, R.R4]);

formal['LF-06'] = engine.analyzeTriad(triad('E(S,P)', 'E(M,~P)', 'O(S,M)'));
assert.equal(formal['LF-06'].status, 'LF_ANTILOGISM');
assert.deepEqual(formal['LF-06'].ruleTrace, [R.R8, R.R10]);
assert.equal(formal['LF-06'].match.commonExclusionTerm, 'P');
assert.deepEqual(formal['LF-06'].match.commonPolarities, [false, true]);
assert.equal(formal['LF-06'].audit.jointlySatisfiable, false);

formal['LF-07'] = engine.analyzeArgument(argument('E(S,P)', 'E(M,~P)', 'E(S,M)'));
formal['LF-08'] = engine.analyzeArgument(argument('E(S,P)', 'O(S,M)', 'O(M,~P)'));
formal['LF-09'] = engine.analyzeArgument(argument('E(M,~P)', 'O(S,M)', 'O(S,P)'));
for (const id of ['LF-07', 'LF-08', 'LF-09']) {
    assert.equal(formal[id].status, 'LF_VALID_ARGUMENT');
    assert.deepEqual(formal[id].ruleTrace, [R.R5, R.R8, R.R9, R.R10]);
    assert.equal(formal[id].audit.countermodel, null);
}

formal['LF-10'] = engine.analyzeArgument(
    argument('E(M,~P)', 'E(S,~M)', 'E(S,~P)'),
    { guided: true, deriveTarget: false }
);
formal['LF-11'] = engine.analyzeArgument(
    argument('E(P,~M)', 'O(S,~M)', 'O(S,~P)'),
    { guided: true, deriveTarget: false }
);
formal['LF-12'] = engine.analyzeArgument(
    argument('O(M,~P)', 'E(M,~S)', 'O(S,~P)'),
    { guided: true, deriveTarget: false }
);
for (const id of ['LF-10', 'LF-11', 'LF-12']) {
    assert.equal(formal[id].status, 'LF_VALID_ARGUMENT');
    assert.deepEqual(formal[id].ruleTrace, [R.R1, R.R5, R.R8, R.R10]);
    assert.equal(formal[id].audit.countermodel, null);
}

formal['LF-13'] = engine.analyzeArgument(argument('E(P,~M)', 'E(S,~M)', 'E(S,~P)'));
assert.equal(formal['LF-13'].status, 'COUNTERMODEL_FOUND');
assert.deepEqual(formal['LF-13'].audit.countermodel, ['101']);
assert.deepEqual(formal['LF-13'].ruleTrace, [R.R5, R.R8, R.R10]);

formal['LF-14'] = engine.analyzeTriad(triad('E(S,P)', 'E(M,~P)', 'O(S,~M)'));
assert.equal(formal['LF-14'].status, 'NOT_LF_ANTILOGISM');
assert.deepEqual(formal['LF-14'].audit.model, ['100']);
assert.deepEqual(formal['LF-14'].ruleTrace, [R.R8, R.R10]);

formal['LF-15'] = engine.analyzeArgument(argument('E(M,~P)', 'E(S,~M)', 'O(S,P)'));
assert.equal(formal['LF-15'].status, 'COUNTERMODEL_FOUND');
assert.deepEqual(formal['LF-15'].audit.countermodel, ['000']);
assert.deepEqual(formal['LF-15'].ruleTrace, [R.R5, R.R8, R.R10]);

formal['LF-16'] = engine.normalizeStatement(E('EXCL', 'S', false, 'T', false));
assert.equal(formal['LF-16'].status, 'INPUT_ERROR');
assert(formal['LF-16'].errors.some((error) => error.code === 'UNKNOWN_TERM'));

formal['LF-17'] = engine.normalizeStatement(E('OR', 'S', false, 'P', false));
assert.equal(formal['LF-17'].status, 'INPUT_ERROR');
assert(formal['LF-17'].errors.some((error) => error.code === 'UNKNOWN_RELATION'));

formal['LF-18'] = engine.analyzeArgument(argument('E(S,P)', 'O(M,~P)', 'E(S,~S)'));
assert.equal(formal['LF-18'].status, 'OUTSIDE_LF_SCOPE');
assert.equal(formal['LF-18'].audit.entailed, true);
assert.equal(formal['LF-18'].match.passed, false);
assert.deepEqual(formal['LF-18'].ruleTrace, [R.R5, R.R8, R.R10]);

assert.equal(Object.keys(formal).length, 18);

const eightFormExpectations = {
    NO_A_B: ['E(S,P)', 'S ∩ P = ∅'],
    SOME_A_B: ['O(S,P)', 'S ∩ P ≠ ∅'],
    ALL_A_B: ['E(S,~P)', 'S ⊆ P'],
    SOME_A_NOT_B: ['O(S,~P)', 'S \\ P ≠ ∅'],
    A_INCLUDES_ALL_B: ['E(~S,P)', 'P ⊆ S'],
    A_NOT_INCLUDE_ALL_B: ['O(~S,P)', 'P \\ S ≠ ∅'],
    NOTHING_BESIDES_A_B: ['E(~S,~P)', 'U ⊆ S ∪ P'],
    SOMETHING_BESIDES_A_B: ['O(~S,~P)', 'U \\ (S ∪ P) ≠ ∅']
};
for (const [form, [normalized, setCondition]] of Object.entries(eightFormExpectations)) {
    const result = engine.encodeCategorical(form, 'S', 'P');
    assert.equal(engine.normalizedText(result.statement), normalized);
    assert.equal(engine.setNormalization(result.statement), setCondition);
    assert(!engine.historicalText(result.statement).includes('~'));
}
assert(engine.historicalAccessibleText(parseFixture('E(S,~P)'), 'en').includes('P complement'));
assert(engine.historicalAccessibleText(parseFixture('E(S,~P)'), 'zh').includes('P 的补集'));

const reorderedSource = engine.reorderTriad(formal['LF-06'].triad, [2, 0, 1]);
assert.equal(reorderedSource.ok, true);
assert.deepEqual(reorderedSource.sourceIndices, [2, 0, 1]);
assert.deepEqual(reorderedSource.statements, [
    formal['LF-06'].triad[2], formal['LF-06'].triad[0], formal['LF-06'].triad[1]
]);
assert.deepEqual(reorderedSource.ruleTrace, [R.R7]);

const browserSummary = {};
for (let number = 1; number <= 18; number += 1) {
    const id = `LF-${String(number).padStart(2, '0')}`;
    const result = formal[id];
    let normalized = null;
    if (number <= 5) {
        normalized = result.normalized;
    } else if (![16, 17].includes(number)) {
        normalized = result.triad.map(engine.normalizedText);
    }
    browserSummary[id] = engineSummary(result, normalized);
}

const compareOracle = process.argv.includes('--oracle-stdin');
if (compareOracle) {
    const oracleSummary = JSON.parse(fs.readFileSync(0, 'utf8'));
    for (const id of Object.keys(browserSummary)) {
        assert.deepEqual(browserSummary[id], oracleSummary[id], `${id}: browser/oracle mismatch`);
    }
}

// Independent bit-level truth evaluator used only by this checker.
const termBit = Object.freeze({ S: 4, P: 2, M: 1 });
function independentLiteralHolds(value, type) {
    const membership = (Number.parseInt(type, 2) & termBit[value.term]) !== 0;
    return value.negated ? !membership : membership;
}
function independentStatementHolds(value, model) {
    const witness = model.some((type) => (
        independentLiteralHolds(value.left, type) && independentLiteralHolds(value.right, type)
    ));
    return value.relation === 'EXCL' ? !witness : witness;
}

const allModels = engine.enumerateModels();
assert.equal(allModels.length, 255);
const allStatements = [];
for (const relation of engine.RELATIONS) {
    for (const leftTerm of engine.TERMS) {
        for (const rightTerm of engine.TERMS) {
            for (const leftNegated of [false, true]) {
                for (const rightNegated of [false, true]) {
                    const value = E(relation, leftTerm, leftNegated, rightTerm, rightNegated);
                    allStatements.push(value);
                    const twice = engine.contradict(engine.contradict(value).statement).statement;
                    assert.deepEqual(twice, value, 'LF-R4 must be involutive');
                    const swapped = engine.swapRelation(value).statement;
                    for (const model of allModels) {
                        assert.equal(
                            engine.statementTruth(value, model),
                            independentStatementHolds(value, model),
                            'browser truth evaluation disagrees with independent bit checker'
                        );
                        assert.equal(
                            engine.statementTruth(value, model),
                            engine.statementTruth(swapped, model),
                            'relation symmetry changed truth'
                        );
                    }
                }
            }
        }
    }
}
assert.equal(allStatements.length, 72);

const canonicalStatements = [];
for (const relation of engine.RELATIONS) {
    for (let leftIndex = 0; leftIndex < engine.TERMS.length; leftIndex += 1) {
        for (let rightIndex = leftIndex + 1; rightIndex < engine.TERMS.length; rightIndex += 1) {
            for (const leftNegated of [false, true]) {
                for (const rightNegated of [false, true]) {
                    canonicalStatements.push(E(
                        relation,
                        engine.TERMS[leftIndex],
                        leftNegated,
                        engine.TERMS[rightIndex],
                        rightNegated
                    ));
                }
            }
        }
    }
}
assert.equal(canonicalStatements.length, 24);

let certifiedTemplates = 0;
for (let first = 0; first < canonicalStatements.length; first += 1) {
    for (let second = first + 1; second < canonicalStatements.length; second += 1) {
        for (let third = second + 1; third < canonicalStatements.length; third += 1) {
            const values = [canonicalStatements[first], canonicalStatements[second], canonicalStatements[third]];
            const match = engine.matchAntilogism(values);
            if (match.passed) {
                certifiedTemplates += 1;
                assert.equal(engine.auditTriad(values).jointlySatisfiable, false);
                for (const targetIndex of [0, 1, 2]) {
                    const derivation = engine.deriveTarget(values, targetIndex, match);
                    assert.equal(derivation.ok, true);
                    assert.deepEqual(
                        derivation.conclusion,
                        engine.contradict(values[targetIndex]).statement
                    );
                }
            }
        }
    }
}
assert.equal(certifiedTemplates, 24, 'unexpected number of canonical LF-R8 templates');

for (const id of ['LF-13', 'LF-15']) {
    const result = formal[id];
    assert(result.audit.countermodel);
    assert(result.input.premises.every((value) => (
        independentStatementHolds(value, result.audit.countermodel)
    )));
    assert.equal(independentStatementHolds(result.input.conclusion, result.audit.countermodel), false);
}

const negativeTests = [
    () => {
        const result = engine.normalizeStatement(E('OR', 'S', false, 'P', false));
        assert.equal(result.status, 'INPUT_ERROR');
    },
    () => {
        const encoded = engine.encodeCategorical('ALL_A_B', 'S', 'P').statement;
        const reversed = parseFixture('E(P,~S)');
        assert.notDeepEqual(encoded, reversed);
        assert.equal(engine.statementTruth(encoded, ['010']), true);
        assert.equal(engine.statementTruth(reversed, ['010']), false);
    },
    () => {
        const malformed = { relation: 'EXCL', left: { term: 'S', negated: false } };
        const result = engine.validateStatement(malformed);
        assert.equal(result.ok, false);
        assert(result.errors.some((error) => error.code === 'MISSING_LITERAL'));
        assert.equal(engine.applyRule(R.R2, { statement: malformed }).status, 'INPUT_ERROR');
        assert.equal(engine.reorderTriad([malformed, malformed, malformed], [2, 1, 0]).status, 'INPUT_ERROR');
    },
    () => {
        const result = engine.normalizeStatement(E('EXCL', 'S', false, 'T', false));
        assert.equal(result.status, 'INPUT_ERROR');
    },
    () => {
        const result = engine.applyRule('LF-R11', {});
        assert.equal(result.status, 'UNAVAILABLE');
        assert(result.errors.some((error) => error.code === 'UNSUPPORTED_TRANSFORMATION'));
    },
    () => {
        const result = engine.analyzeArgument(argument('E(P,~M)', 'E(S,~M)', 'E(S,~P)'));
        assert.notEqual(result.status, 'LF_VALID_ARGUMENT');
        assert.deepEqual(result.audit.countermodel, ['101']);
    },
    () => {
        const result = engine.analyzeTriad({
            mode: 'triad',
            statements: [parseFixture('E(S,~S)'), parseFixture('E(M,~P)'), parseFixture('O(S,M)')],
            targetIndex: 2
        });
        assert.equal(result.status, 'INPUT_ERROR');
    },
    () => {
        const validation = engine.validateInput({
            mode: 'triad',
            statements: [parseFixture('E(S,P)'), parseFixture('E(M,~P)'), parseFixture('O(S,M)')],
            targetIndex: 4
        });
        assert.equal(validation.ok, false);
        assert(validation.errors.some((error) => error.code === 'IMPOSSIBLE_TARGET'));
    }
];
negativeTests.forEach((test) => test());
assert.equal(negativeTests.length, 8);

const state = new engine.ExplorerState('baroco');
state.run();
state.next();
const stateBeforeLanguageRoundTrip = state.serializeMathematics();
assert(engine.TEXT.en.status_LF_VALID_ARGUMENT);
assert(engine.TEXT.zh.status_LF_VALID_ARGUMENT);
const stateAfterEnglish = state.serializeMathematics();
assert.equal(stateAfterEnglish, stateBeforeLanguageRoundTrip);
assert(engine.TEXT.zh.status_LF_VALID_ARGUMENT);
const stateAfterChinese = state.serializeMathematics();
assert.equal(stateAfterChinese, stateBeforeLanguageRoundTrip);

assert.deepEqual(Object.keys(engine.TEXT.zh).sort(), Object.keys(engine.TEXT.en).sort());
const html = fs.readFileSync(path.join(repositoryRoot, 'research-1.html'), 'utf8');
const css = fs.readFileSync(path.join(repositoryRoot, 'css/franklin-explorer.css'), 'utf8');
const pageScript = fs.readFileSync(path.join(repositoryRoot, 'js/research-1.js'), 'utf8');
const explorerScript = fs.readFileSync(path.join(repositoryRoot, 'js/franklin-explorer.js'), 'utf8');

const translationKeys = [...html.matchAll(/data-franklin-i18n="([^"]+)"/g)].map((match) => match[1]);
assert(translationKeys.length > 0);
for (const key of translationKeys) {
    assert(Object.hasOwn(engine.TEXT.zh, key), `missing Chinese Franklin key: ${key}`);
    assert(Object.hasOwn(engine.TEXT.en, key), `missing English Franklin key: ${key}`);
}

const explorerStart = html.indexOf('<section id="franklin-explorer"');
assert(explorerStart > 0);
assert(/<section id="franklin-explorer"[^>]*\shidden(?:\s|>)/.test(html));
const staticTool = html.slice(html.indexOf('<div id="franklin-tool">'), explorerStart);
assert(!/<(?:button|select|input)\b/.test(staticTool), 'static fallback contains an inert control');
assert(staticTool.includes('A ∨̅ B'));
assert(staticTool.includes('A ∨ B'));
assert(staticTool.includes('S ∨̅ P；M ∨̅ P̅；S ∨ M'));
assert(staticTool.includes('E(S,P)'));
assert(staticTool.includes('JavaScript'));
assert(staticTool.includes('data-source-ids="A-P1 A-P2 A-P3 A-P4"'));

assert(/<button id="lang-toggle"[^>]*\shidden\s/.test(html));
assert.equal((html.match(/class="accordion"[^>]*\sdisabled\s/g) || []).length, 4);
assert(!/tabindex="[1-9][0-9]*"/.test(html));
assert(!/<button(?![^>]*\stype="button")[^>]*id="franklin-/g.test(html));
assert.equal((html.match(/aria-live="polite"/g) || []).length, 1);
assert(html.includes('id="franklin-form-error" class="franklin-error" role="alert" hidden'));

const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
for (const match of html.matchAll(/<label[^>]*\sfor="([^"]+)"/g)) {
    assert(ids.has(match[1]), `label target does not exist: ${match[1]}`);
}
for (const match of html.matchAll(/<(?:select|input)[^>]*\sid="(franklin-[^"]+)"/g)) {
    assert(html.includes(`for="${match[1]}"`), `control is not explicitly labelled: ${match[1]}`);
}

const sharedIndex = html.indexOf('<script src="script.js"></script>');
const explorerIndex = html.indexOf('<script src="js/franklin-explorer.js"></script>');
const pageIndex = html.indexOf('<script src="js/research-1.js"></script>');
assert(sharedIndex < explorerIndex && explorerIndex < pageIndex);
assert(pageScript.includes("if (!shared.initializeAccordions(content))"));
assert(pageScript.includes('shared.revealEnhancement(explorerRoot)'));
assert(pageScript.includes('shared.revealEnhancement(languageControl)'));
assert(pageScript.includes('explorer.setLanguage(language)'));
assert(!/setLanguage\([^)]*\)\s*\{[^}]*\.run\(/s.test(explorerScript));

assert(css.includes('.franklin-explorer[hidden]'));
assert(css.includes('overflow-x: auto'));
assert(css.includes('@media (max-width: 40rem)'));
assert(css.includes('@media print'));
assert(css.includes('.franklin-controls,'));
assert(css.includes('display: none !important'));
assert(css.includes('.franklin-print-summary'));
assert(css.includes('.franklin-step[hidden]'));
assert(css.includes('display: list-item !important'));
assert(!explorerScript.includes('beforeprint'));
assert(!explorerScript.includes('afterprint'));

const knownSources = new Set(Object.keys(engine.SOURCE_DETAILS));
for (const match of html.matchAll(/data-source-ids="([^"]+)"/g)) {
    for (const source of match[1].split(/\s+/)) {
        assert(knownSources.has(source), `unknown Franklin source ID: ${source}`);
    }
}
for (const preset of Object.keys(engine.PRESETS)) {
    const value = engine.getPreset(preset);
    const analysis = engine.analyze(value.input, { guided: value.guided });
    for (const step of analysis.steps) {
        assert(!step.sources.includes('A-P3'), 'an inaccessible Shen passage licenses a step');
        assert(!step.sources.includes('A-P4'), 'an inaccessible 1928 passage licenses a step');
    }
}

class FakeElement {
    constructor(documentRef, tagName, options = {}) {
        this.ownerDocument = documentRef;
        this.tagName = tagName.toUpperCase();
        this.id = options.id || '';
        this.className = options.className || '';
        this.hidden = Boolean(options.hidden);
        this.disabled = Boolean(options.disabled);
        this.checked = Boolean(options.checked);
        this.value = options.value === undefined ? '' : String(options.value);
        this.textContent = options.textContent || '';
        this.dataset = {};
        this.attributes = new Map();
        this.children = [];
        this.listeners = new Map();
        this.focused = false;
    }

    setAttribute(name, value) {
        this.attributes.set(name, String(value));
        if (name === 'id') {
            this.id = String(value);
        } else if (name === 'class') {
            this.className = String(value);
        } else if (name === 'hidden') {
            this.hidden = true;
        } else if (name.startsWith('data-')) {
            const key = name.slice(5).replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
            this.dataset[key] = String(value);
        }
    }

    getAttribute(name) {
        if (name === 'id') {
            return this.id || null;
        }
        if (name === 'class') {
            return this.className || null;
        }
        return this.attributes.has(name) ? this.attributes.get(name) : null;
    }

    removeAttribute(name) {
        this.attributes.delete(name);
        if (name === 'hidden') {
            this.hidden = false;
        }
    }

    appendChild(child) {
        this.children.push(child);
        return child;
    }

    replaceChildren(...children) {
        this.children = children;
    }

    get lastChild() {
        return this.children.at(-1) || null;
    }

    addEventListener(name, callback) {
        if (!this.listeners.has(name)) {
            this.listeners.set(name, []);
        }
        this.listeners.get(name).push(callback);
    }

    dispatch(name) {
        for (const callback of this.listeners.get(name) || []) {
            callback({ target: this, type: name });
        }
    }

    focus() {
        this.focused = true;
    }

    matches(selector) {
        const value = selector.trim();
        if (value.startsWith('#')) {
            return this.id === value.slice(1);
        }
        if (value.startsWith('.')) {
            return this.className.split(/\s+/).includes(value.slice(1));
        }
        const attribute = /^\[([^=\]]+)(?:="([^"]*)")?\]$/.exec(value);
        if (attribute) {
            const actual = this.getAttribute(attribute[1]);
            return attribute[2] === undefined ? actual !== null : actual === attribute[2];
        }
        return this.tagName === value.toUpperCase();
    }

    querySelectorAll(selector) {
        const selectors = selector.split(',').map((value) => value.trim());
        const results = [];
        const visit = (node) => {
            for (const child of node.children) {
                if (selectors.some((value) => child.matches(value))) {
                    results.push(child);
                }
                visit(child);
            }
        };
        visit(this);
        return results;
    }

    querySelector(selector) {
        return this.querySelectorAll(selector)[0] || null;
    }
}

class FakeDocument {
    createElement(tagName) {
        return new FakeElement(this, tagName);
    }
}

function makeControlTree() {
    const documentRef = new FakeDocument();
    const root = new FakeElement(documentRef, 'div', { id: 'franklin-tool' });
    const add = (tagName, id, parent = root, options = {}) => {
        const node = new FakeElement(documentRef, tagName, { id, ...options });
        parent.appendChild(node);
        return node;
    };
    const explorer = add('section', 'franklin-explorer', root, { hidden: true });
    const nodes = { explorer };
    const definitions = [
        ['select', 'franklin-preset', 'source-triad'],
        ['select', 'franklin-mode', 'triad'],
        ['select', 'franklin-helper-form', 'ALL_A_B'],
        ['select', 'franklin-helper-target', '0'],
        ['select', 'franklin-helper-left', 'S'],
        ['select', 'franklin-helper-right', 'P'],
        ['button', 'franklin-helper-apply', ''],
        ['select', 'franklin-target', '2'],
        ['div', 'franklin-target-wrap', ''],
        ['button', 'franklin-analyze', ''],
        ['button', 'franklin-reset', ''],
        ['tbody', 'franklin-preview-body', ''],
        ['ol', 'franklin-step-list', ''],
        ['button', 'franklin-previous', ''],
        ['button', 'franklin-next', ''],
        ['button', 'franklin-show-all', ''],
        ['strong', 'franklin-result-code', ''],
        ['p', 'franklin-result-text', ''],
        ['p', 'franklin-result-detail', ''],
        ['p', 'franklin-status', ''],
        ['p', 'franklin-form-error', '']
    ];
    for (const [tagName, id, value] of definitions) {
        nodes[id] = add(tagName, id, explorer, { value });
    }

    for (const value of ['0', '1', '2']) {
        nodes['franklin-helper-target'].appendChild(new FakeElement(documentRef, 'option', { value }));
    }

    for (let index = 0; index < 3; index += 1) {
        const editor = add('fieldset', '', explorer, { className: 'franklin-statement-editor' });
        const legend = add('legend', '', editor, { className: 'franklin-editor-legend' });
        legend.textContent = `Statement ${index + 1}`;
        const fields = [
            ['select', 'relation', index === 2 ? 'OVERLAP' : 'EXCL', false],
            ['select', 'left-term', index === 1 ? 'M' : 'S', false],
            ['input', 'left-negated', '', false],
            ['select', 'right-term', index === 0 ? 'P' : index === 1 ? 'P' : 'M', false],
            ['input', 'right-negated', '', index === 1]
        ];
        for (const [tagName, field, value, checked] of fields) {
            const control = add(tagName, '', editor, { value, checked });
            control.setAttribute('data-field', field);
        }
    }
    return { root, nodes };
}

const fakeUi = makeControlTree();
const controller = engine.createExplorer(fakeUi.root);
assert.equal(controller.state.analysis.status, 'LF_ANTILOGISM');
assert.equal(fakeUi.nodes['franklin-preview-body'].children.length, 3);
assert.equal(fakeUi.nodes['franklin-step-list'].children.length, controller.state.stepCount());
assert.equal(fakeUi.nodes['franklin-step-list'].children.filter((item) => !item.hidden).length, 1);

function flattenedText(node) {
    return [node.textContent, ...node.children.map(flattenedText)].join(' ');
}

function assertPrintState(ui, instance, expectedStatus, expectedVisibleSteps) {
    const before = instance.serializeMathematics();
    const allSteps = ui.nodes['franklin-step-list'].children;
    assert.equal(allSteps.length, instance.state.analysis.steps.length);
    assert.equal(allSteps.filter((item) => !item.hidden).length, expectedVisibleSteps);
    const printNode = ui.root.querySelector('.franklin-print-summary');
    assert(printNode, 'print-only final summary is absent');
    const printText = flattenedText(printNode);
    assert(printText.includes(expectedStatus), `print summary omits ${expectedStatus}`);
    assert(!printText.includes(engine.TEXT.en.result_pending));
    assert(!printText.includes(engine.TEXT.zh.result_pending));
    const inputValues = instance.state.input.mode === 'argument'
        ? [...instance.state.input.premises, instance.state.input.conclusion]
        : instance.state.input.statements;
    inputValues.forEach((value) => {
        assert(printText.includes(engine.normalizedText(value)), 'print summary omits normalized input');
    });
    instance.state.analysis.steps.forEach((step, index) => {
        const rendered = allSteps[index];
        assert.equal(rendered.dataset.stepId, step.id);
        if (step.sources.length) {
            assert(rendered.querySelector('.franklin-source-line'), `${step.id}: print step lacks rule/source line`);
        }
    });
    assert.equal(instance.serializeMathematics(), before, 'examining the stable print DOM changed screen state');
    return printText;
}

let printStateCases = 0;
for (const presetId of Object.keys(engine.PRESETS)) {
    const ui = makeControlTree();
    const instance = engine.createExplorer(ui.root);
    instance.setLanguage('en');
    ui.nodes['franklin-preset'].value = presetId;
    ui.nodes['franklin-preset'].dispatch('change');
    const count = instance.state.stepCount();
    const initialPrint = assertPrintState(ui, instance, instance.state.analysis.status, 1);
    printStateCases += 1;

    const middleStep = Math.floor((count - 1) / 2);
    for (let index = 0; index < middleStep; index += 1) {
        ui.nodes['franklin-next'].dispatch('click');
    }
    assert.equal(
        assertPrintState(ui, instance, instance.state.analysis.status, middleStep + 1),
        initialPrint,
        `${presetId}: print result changed with progressive screen step`
    );
    printStateCases += 1;

    ui.nodes['franklin-show-all'].dispatch('click');
    assert.equal(
        assertPrintState(ui, instance, instance.state.analysis.status, count),
        initialPrint,
        `${presetId}: final-screen print differs from initial-screen print`
    );
    printStateCases += 1;
}

const controllerStateBeforeLanguage = controller.serializeMathematics();
controller.setLanguage('en');
assert.equal(controller.getLanguage(), 'en');
assert.equal(controller.serializeMathematics(), controllerStateBeforeLanguage);
controller.setLanguage('zh');
assert.equal(controller.getLanguage(), 'zh');
assert.equal(controller.serializeMathematics(), controllerStateBeforeLanguage);

fakeUi.nodes['franklin-preset'].value = 'invalid-middle';
fakeUi.nodes['franklin-preset'].dispatch('change');
assert.equal(controller.state.analysis.status, 'COUNTERMODEL_FOUND');
fakeUi.nodes['franklin-show-all'].dispatch('click');
assert.equal(fakeUi.nodes['franklin-result-code'].textContent, 'COUNTERMODEL_FOUND');
assert(fakeUi.nodes['franklin-result-detail'].textContent.includes('101'));
const failedTemplateStep = fakeUi.nodes['franklin-step-list'].children.find(
    (item) => item.dataset.stepId === 'template-match'
);
const failedConditions = failedTemplateStep.querySelector('.franklin-condition-list');
assert.equal(failedConditions.children.length, 6);
assert(failedConditions.children.every((item) => item.textContent.includes('—')));

fakeUi.nodes['franklin-reset'].dispatch('click');
assert.equal(controller.state.analysis.status, 'LF_ANTILOGISM');
assert.equal(fakeUi.nodes['franklin-preset'].focused, true);
fakeUi.nodes['franklin-target'].value = '0';
fakeUi.nodes['franklin-target'].dispatch('change');
assert.equal(controller.state.input.targetIndex, 0);
assert.equal(engine.normalizedText(controller.state.analysis.derivation.conclusion), 'O(S,P)');
fakeUi.nodes['franklin-show-all'].dispatch('click');
const targetStep = fakeUi.nodes['franklin-step-list'].children.find(
    (item) => item.dataset.stepId === 'target-derive'
);
assert(targetStep.children.some((item) => item.textContent.includes('⇒ O(S,P)')));

fakeUi.nodes['franklin-helper-form'].value = 'ALL_A_B';
fakeUi.nodes['franklin-helper-target'].value = '0';
fakeUi.nodes['franklin-helper-left'].value = 'S';
fakeUi.nodes['franklin-helper-right'].value = 'P';
fakeUi.nodes['franklin-helper-apply'].dispatch('click');
assert.equal(engine.normalizedText(controller.state.input.statements[0]), 'E(S,~P)');
assert.equal(controller.state.presetId, 'custom');
fakeUi.nodes['franklin-analyze'].dispatch('click');
assert(controller.state.analysis);
const customPrint = assertPrintState(
    fakeUi,
    controller,
    controller.state.analysis.status,
    1
);
printStateCases += 1;
const customMiddleStep = Math.floor((controller.state.stepCount() - 1) / 2);
for (let index = 0; index < customMiddleStep; index += 1) {
    fakeUi.nodes['franklin-next'].dispatch('click');
}
assert.equal(
    assertPrintState(fakeUi, controller, controller.state.analysis.status, customMiddleStep + 1),
    customPrint
);
printStateCases += 1;
fakeUi.nodes['franklin-show-all'].dispatch('click');
assert.equal(
    assertPrintState(fakeUi, controller, controller.state.analysis.status, controller.state.stepCount()),
    customPrint
);
printStateCases += 1;
const fakeEditors = fakeUi.root.querySelectorAll('.franklin-statement-editor');
fakeEditors[0].querySelector('[data-field="right-term"]').value = 'S';
fakeEditors[0].dispatch('change');
fakeUi.nodes['franklin-analyze'].dispatch('click');
assert.equal(controller.state.analysis.status, 'INPUT_ERROR');
assert.notEqual(fakeUi.nodes['franklin-step-list'].children[0].children[0].textContent, 'step_input_error');
assert(fakeUi.nodes['franklin-form-error'].textContent.length > 0);
const invalidPrintText = assertPrintState(
    fakeUi,
    controller,
    'INPUT_ERROR',
    controller.state.stepCount()
);
assert(invalidPrintText.includes('REPEATED_BASE_TERM'));
printStateCases += 1;

function runPageFailureScenario(windowValue) {
    const languageControl = { hidden: true, disabled: false, setAttribute() {}, removeAttribute() {} };
    const explorerRoot = { hidden: true, setAttribute() {}, removeAttribute() {} };
    const toolRoot = {};
    const documentRef = {
        readyState: 'complete',
        body: { classList: { contains: (value) => value === 'research-1-page' } },
        getElementById(id) {
            return {
                'theme1-content': {},
                'lang-toggle': languageControl,
                'franklin-explorer': explorerRoot,
                'franklin-tool': toolRoot
            }[id] || null;
        }
    };
    vm.runInNewContext(pageScript, { window: windowValue, document: documentRef }, { filename: 'research-1.js' });
    return { languageControl, explorerRoot };
}

for (const windowValue of [
    {},
    { CNLogic: {} },
    {
        CNLogic: {
            initializeAccordions() { return true; },
            initializeLanguage() { throw new Error('simulated language runtime failure'); },
            revealEnhancement() { return true; }
        },
        FranklinExplorer: { createExplorer() { return { setLanguage() {} }; } }
    },
    {
        CNLogic: {
            initializeAccordions() { return true; },
            initializeLanguage() {},
            revealEnhancement() { return true; }
        },
        FranklinExplorer: { createExplorer() { throw new Error('simulated page engine failure'); } }
    },
    {
        CNLogic: {
            initializeAccordions() { return false; },
            initializeLanguage(options) { options.onLanguageChange('en'); },
            revealEnhancement() { throw new Error('must not reveal after accordion failure'); }
        },
        FranklinExplorer: { createExplorer() { return { setLanguage() {} }; } }
    }
]) {
    const fallback = runPageFailureScenario(windowValue);
    assert.equal(fallback.languageControl.hidden, true);
    assert.equal(fallback.explorerRoot.hidden, true);
}

let pageTranslationDictionary;
const successfulPage = runPageFailureScenario({
    CNLogic: {
        initializeAccordions() { return true; },
        initializeLanguage(options) {
            pageTranslationDictionary = options.translations;
            options.onLanguageChange('zh');
        },
        revealEnhancement(node) { node.hidden = false; return true; }
    },
    FranklinExplorer: { createExplorer() { return { setLanguage() {} }; } }
});
assert.equal(successfulPage.languageControl.hidden, false);
assert.equal(successfulPage.explorerRoot.hidden, false);
assert(pageTranslationDictionary);
assert.deepEqual(
    Object.keys(pageTranslationDictionary.zh).sort(),
    Object.keys(pageTranslationDictionary.en).sort()
);
for (const key of [...html.matchAll(/data-i18n="([^"]+)"/g)].map((match) => match[1])) {
    assert(Object.hasOwn(pageTranslationDictionary.zh, key), `unresolved Theme I Chinese key: ${key}`);
    assert(Object.hasOwn(pageTranslationDictionary.en, key), `unresolved Theme I English key: ${key}`);
}

class FakeClassList {
    constructor(...values) {
        this.values = new Set(values);
    }
    contains(value) { return this.values.has(value); }
    remove(value) { this.values.delete(value); }
    toggle(value, force) {
        if (force === true) this.values.add(value);
        else if (force === false) this.values.delete(value);
        else if (this.values.has(value)) this.values.delete(value);
        else this.values.add(value);
    }
}

function makeAccordion(index) {
    const attributes = new Map([
        ['aria-controls', `theme1-panel-${index}`],
        ['aria-expanded', 'true'],
        ['aria-disabled', 'true']
    ]);
    const panel = {
        id: `theme1-panel-${index}`,
        hidden: false,
        classList: new FakeClassList('panel'),
        attributes: new Map(),
        setAttribute(name, value) { this.attributes.set(name, String(value)); }
    };
    const listeners = new Map();
    const button = {
        id: `theme1-accordion-${index}`,
        tagName: 'BUTTON',
        disabled: true,
        classList: new FakeClassList('accordion'),
        nextElementSibling: panel,
        getAttribute(name) { return attributes.has(name) ? attributes.get(name) : null; },
        setAttribute(name, value) { attributes.set(name, String(value)); },
        removeAttribute(name) { attributes.delete(name); },
        addEventListener(name, callback) { listeners.set(name, callback); },
        activate() { listeners.get('click')(); }
    };
    return { button, panel };
}

const sharedWindow = {};
vm.runInNewContext(
    fs.readFileSync(path.join(repositoryRoot, 'script.js'), 'utf8'),
    { window: sharedWindow, document: {}, console },
    { filename: 'script.js' }
);
const accordionPairs = [1, 2, 3, 4].map(makeAccordion);
const accordionScope = {
    querySelectorAll(selector) {
        return selector === '.accordion' ? accordionPairs.map((pair) => pair.button) : [];
    }
};
assert.equal(sharedWindow.CNLogic.initializeAccordions(accordionScope), true);
assert(accordionPairs.every(({ button, panel }) => !button.disabled && panel.hidden));
accordionPairs[1].button.activate();
assert.equal(accordionPairs[1].button.getAttribute('aria-expanded'), 'true');
assert.equal(accordionPairs[1].panel.hidden, false);
assert.equal(accordionPairs[0].panel.hidden, true);

console.log('Franklin browser module: 18/18 formal vectors passed');
console.log(compareOracle
    ? 'Franklin independent oracle: 18/18 vector results matched'
    : 'Franklin independent oracle comparison: run with --oracle-stdin');
console.log('Franklin negative tests: 8/8 passed');
console.log(`Franklin invariants: 255-model domain; ${certifiedTemplates} canonical templates certified`);
console.log(`Franklin print closure: ${printStateCases}/${printStateCases} stable initial/intermediate/final/error DOM cases passed`);
console.log('Franklin UI contracts: bilingual state, keyboard-native controls, no-JS/missing-script, 320px CSS, print, and source traceability passed');
