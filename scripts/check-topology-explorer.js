#!/usr/bin/env node
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const repositoryRoot = path.resolve(__dirname, '..');
const engine = require(path.join(repositoryRoot, 'js/topology-explorer.js'));
const S = engine.STATUS;

function model(points, topology, valuation = {}, selectedPoint = null) {
  return {
    id: 'TEST',
    points,
    topology,
    valuation: {
      p: valuation.p || [],
      q: valuation.q || [],
      r: valuation.r || []
    },
    selectedPoint
  };
}

function validationSummary(result) {
  return {
    status: result.status,
    error: result.error ? result.error.code : null,
    witness: result.error && result.error.witness ? result.error.witness : null
  };
}

function evaluationSummary(result) {
  return {
    status: result.status,
    modelStatus: result.modelStatus || null,
    error: result.error ? result.error.code : null,
    errorOffset: result.error && Number.isInteger(result.error.offset) ? result.error.offset : null,
    witness: result.error && result.error.witness ? result.error.witness : null,
    normalized: result.normalized || null,
    astText: result.astText || null,
    truthSet: result.truthSet,
    rows: result.rows
      ? result.rows.map((row) => ({
        nodeType: row.nodeType,
        formula: row.formula,
        operandSet: row.operandSet || null,
        resultSet: row.resultSet
      }))
      : null
  };
}

const formal = {};

const d2 = engine.getPreset('DISCRETE-2');
const i2 = engine.getPreset('INDISCRETE-2');
const sp2 = engine.getPreset('SIERPINSKI-2');
const n3 = engine.getPreset('NONTRIVIAL-3');

formal['TS-01'] = validationSummary(engine.validateTopology(d2));
formal['TS-01'].setResults = { interior: ['a'], closure: ['a'] };
assert.equal(formal['TS-01'].status, S.TOPOLOGY_VALID);
assert.deepEqual(engine.interior(d2, ['a']).result, ['a']);
assert.deepEqual(engine.closure(d2, ['a']).result, ['a']);

formal['TS-02'] = validationSummary(engine.validateTopology(i2));
formal['TS-02'].setResults = { interior: [], closure: ['a', 'b'] };
assert.equal(formal['TS-02'].status, S.TOPOLOGY_VALID);
assert.deepEqual(engine.interior(i2, ['a']).result, []);
assert.deepEqual(engine.closure(i2, ['a']).result, ['a', 'b']);

formal['TS-03'] = validationSummary(engine.validateTopology(sp2));
formal['TS-03'].setResults = {
  interiorP: ['b'], closureP: ['a', 'b'], interiorQ: [], closureQ: ['a']
};
assert.equal(formal['TS-03'].status, S.TOPOLOGY_VALID);
assert.deepEqual(engine.interior(sp2, ['b']).result, ['b']);
assert.deepEqual(engine.closure(sp2, ['b']).result, ['a', 'b']);
assert.deepEqual(engine.interior(sp2, ['a']).result, []);
assert.deepEqual(engine.closure(sp2, ['a']).result, ['a']);

formal['TS-04'] = validationSummary(engine.validateTopology(n3));
formal['TS-04'].setResults = { interior: ['a'], closure: ['a', 'c'] };
assert.equal(formal['TS-04'].status, S.TOPOLOGY_VALID);
assert.deepEqual(engine.interior(n3, ['a', 'c']).result, ['a']);
assert.deepEqual(engine.closure(n3, ['a', 'c']).result, ['a', 'c']);

formal['TS-05'] = validationSummary(engine.validateTopology(model([], [[]])));
assert.equal(formal['TS-05'].status, S.INPUT_ERROR);
assert.equal(formal['TS-05'].error, 'EMPTY_POINT_SET');

formal['TS-06'] = validationSummary(engine.validateTopology(model(['a'], [['a']])));
assert.equal(formal['TS-06'].status, S.TOPOLOGY_INVALID);
assert.equal(formal['TS-06'].error, 'MISSING_EMPTY_SET');

formal['TS-07'] = validationSummary(engine.validateTopology(model(
  ['a', 'b'], [[], ['a']]
)));
assert.equal(formal['TS-07'].status, S.TOPOLOGY_INVALID);
assert.equal(formal['TS-07'].error, 'MISSING_WHOLE_SET');

const unionInvalid = model(
  ['a', 'b', 'c'],
  [[], ['a'], ['b'], ['a', 'b', 'c']],
  {},
  'a'
);
formal['TS-08'] = validationSummary(engine.validateTopology(unionInvalid));
assert.equal(formal['TS-08'].status, S.TOPOLOGY_INVALID);
assert.equal(formal['TS-08'].error, 'NOT_CLOSED_UNDER_UNIONS');
assert.deepEqual(formal['TS-08'].witness, { left: ['a'], right: ['b'], result: ['a', 'b'] });

const intersectionInvalid = model(
  ['a', 'b', 'c'],
  [[], ['a', 'b'], ['b', 'c'], ['a', 'b', 'c']],
  {},
  'a'
);
formal['TS-09'] = validationSummary(engine.validateTopology(intersectionInvalid));
assert.equal(formal['TS-09'].status, S.TOPOLOGY_INVALID);
assert.equal(formal['TS-09'].error, 'NOT_CLOSED_UNDER_INTERSECTIONS');
assert.deepEqual(formal['TS-09'].witness, {
  left: ['a', 'b'], right: ['b', 'c'], result: ['b']
});

formal['TS-10'] = validationSummary(engine.validateTopology(model(
  ['a', 'b'], [[], ['a'], ['b'], ['a', 'b']], { p: ['c'] }, 'a'
)));
assert.equal(formal['TS-10'].status, S.INPUT_ERROR);
assert.equal(formal['TS-10'].error, 'VALUATION_POINT_OUTSIDE_X:c');

formal['TS-11'] = evaluationSummary(engine.evaluateFormula(d2, '□p'));
assert.equal(formal['TS-11'].astText, 'BOX(p)');
assert.deepEqual(formal['TS-11'].truthSet, ['a']);
assert.equal(formal['TS-11'].status, S.TRUE_AT_SELECTED_POINT);
assert.equal(formal['TS-11'].modelStatus, S.NOT_TRUE_THROUGHOUT_CURRENT_MODEL);
assert.deepEqual(formal['TS-11'].rows.at(-1).operandSet, ['a']);

formal['TS-12'] = evaluationSummary(engine.evaluateFormula(i2, '□p'));
assert.deepEqual(formal['TS-12'].truthSet, []);
assert.equal(formal['TS-12'].status, S.FALSE_AT_SELECTED_POINT);
assert.equal(formal['TS-12'].modelStatus, S.NOT_TRUE_THROUGHOUT_CURRENT_MODEL);

formal['TS-13'] = evaluationSummary(engine.evaluateFormula(i2, '◇p'));
assert.deepEqual(formal['TS-13'].truthSet, ['a', 'b']);
assert.equal(formal['TS-13'].status, S.TRUE_AT_SELECTED_POINT);
assert.equal(formal['TS-13'].modelStatus, S.TRUE_THROUGHOUT_CURRENT_MODEL);

formal['TS-14'] = evaluationSummary(engine.evaluateFormula(sp2, '□p'));
assert.deepEqual(formal['TS-14'].truthSet, ['b']);
assert.equal(formal['TS-14'].status, S.TRUE_AT_SELECTED_POINT);
assert.equal(formal['TS-14'].modelStatus, S.NOT_TRUE_THROUGHOUT_CURRENT_MODEL);

formal['TS-15'] = evaluationSummary(engine.evaluateFormula(sp2, '◇p'));
assert.deepEqual(formal['TS-15'].truthSet, ['a', 'b']);
assert.equal(formal['TS-15'].status, S.TRUE_AT_SELECTED_POINT);
assert.equal(formal['TS-15'].modelStatus, S.TRUE_THROUGHOUT_CURRENT_MODEL);

formal['TS-16'] = evaluationSummary(engine.evaluateFormula(sp2, '□q∨◇q'));
assert.deepEqual(formal['TS-16'].truthSet, ['a']);
assert.equal(formal['TS-16'].status, S.FALSE_AT_SELECTED_POINT);
assert.deepEqual(
  formal['TS-16'].rows.filter((row) => ['BOX', 'DIAMOND'].includes(row.nodeType)).map((row) => row.resultSet),
  [[], ['a']]
);

formal['TS-17'] = evaluationSummary(engine.evaluateFormula(sp2, '□◇p'));
assert.deepEqual(formal['TS-17'].rows.map((row) => row.resultSet), [
  ['b'], ['a', 'b'], ['a', 'b']
]);
assert.equal(formal['TS-17'].modelStatus, S.TRUE_THROUGHOUT_CURRENT_MODEL);

formal['TS-18'] = evaluationSummary(engine.evaluateFormula(sp2, 'p→q'));
assert.equal(formal['TS-18'].astText, 'IMPLIES(p,q)');
assert.deepEqual(formal['TS-18'].truthSet, ['a']);
assert.equal(formal['TS-18'].status, S.FALSE_AT_SELECTED_POINT);

formal['TS-19'] = evaluationSummary(engine.evaluateFormula(sp2, '¬p∧q∨p'));
assert.equal(formal['TS-19'].normalized, '((¬p∧q)∨p)');
assert.deepEqual(formal['TS-19'].truthSet, ['a', 'b']);
assert.equal(formal['TS-19'].modelStatus, S.TRUE_THROUGHOUT_CURRENT_MODEL);

formal['TS-20'] = engine.checkAllValuations(sp2, '□p→p');
assert.equal(formal['TS-20'].status, S.ALL_VALUATIONS_TRUE_IN_CURRENT_TOPOLOGY);
assert.equal(formal['TS-20'].assignmentCount, 4);

formal['TS-21'] = engine.checkAllValuations(sp2, '□p→□□p');
assert.equal(formal['TS-21'].status, S.ALL_VALUATIONS_TRUE_IN_CURRENT_TOPOLOGY);
assert.equal(formal['TS-21'].assignmentCount, 4);

formal['TS-22'] = engine.checkAllValuations(sp2, 'p→□◇p');
assert.equal(formal['TS-22'].status, S.COUNTERVALUATION_IN_CURRENT_TOPOLOGY);
assert.deepEqual(formal['TS-22'].countervaluation, { p: ['a'] });
assert.deepEqual(formal['TS-22'].truthSet, ['b']);

formal['TS-23'] = evaluationSummary(engine.evaluateFormula(sp2, '□(p∨'));
assert.equal(formal['TS-23'].status, S.FORMULA_ERROR);
assert.equal(formal['TS-23'].error, 'MISSING_OPERAND');
assert.equal(formal['TS-23'].truthSet, null);

formal['TS-24'] = evaluationSummary(engine.evaluateFormula(unionInvalid, 'p'));
assert.equal(formal['TS-24'].status, S.TOPOLOGY_INVALID);
assert.equal(formal['TS-24'].error, 'NOT_CLOSED_UNDER_UNIONS');
assert.equal(formal['TS-24'].truthSet, null);

formal['TS-25'] = evaluationSummary(engine.evaluateFormula(sp2, '□p'));
assert.deepEqual(formal['TS-25'].truthSet, ['b']);
assert.equal(formal['TS-25'].status, S.TRUE_AT_SELECTED_POINT);
assert.equal(formal['TS-25'].modelStatus, S.NOT_TRUE_THROUGHOUT_CURRENT_MODEL);

assert.equal(Object.keys(formal).length, 25);

const oracleComparable = {};
for (let number = 1; number <= 25; number += 1) {
  const id = `TS-${String(number).padStart(2, '0')}`;
  const item = formal[id];
  oracleComparable[id] = {
    status: item.status,
    modelStatus: item.modelStatus || null,
    error: item.error || null,
    errorOffset: Number.isInteger(item.errorOffset) ? item.errorOffset : null,
    witness: item.witness || null,
    setResults: item.setResults || null,
    normalized: item.normalized || null,
    astText: item.astText || null,
    truthSet: Object.prototype.hasOwnProperty.call(item, 'truthSet') ? item.truthSet : null,
    countervaluation: item.countervaluation || null,
    trace: item.rows
      ? item.rows.map((row) => ({
        nodeType: row.nodeType,
        operandSet: row.operandSet || null,
        resultSet: row.resultSet
      }))
      : null
  };
}

let exhaustiveCases = 0;
for (const id of Object.keys(engine.PRESETS)) {
  const preset = engine.getPreset(id);
  const validation = engine.validateTopology(preset);
  assert.equal(validation.status, S.TOPOLOGY_VALID);
  const points = validation.model.points;
  const subsets = engine.powerSet(points);
  for (const left of subsets) {
    const interior = engine.interiorPrepared(validation.model, left);
    const closure = engine.closurePrepared(validation.model, left);
    assert(engine.isSubset(points, interior, left));
    assert(engine.isSubset(points, left, closure));
    assert(engine.sameSubset(points, engine.interiorPrepared(validation.model, interior), interior));
    assert(engine.sameSubset(points, engine.closurePrepared(validation.model, closure), closure));
    assert(engine.sameSubset(
      points,
      closure,
      engine.complementOf(points, engine.interiorPrepared(validation.model, engine.complementOf(points, left)))
    ));
    assert(engine.sameSubset(
      points,
      closure,
      engine.closureByClosedSupersetsPrepared(validation.model, left)
    ));
    for (const right of subsets) {
      assert(engine.sameSubset(
        points,
        engine.interiorPrepared(validation.model, engine.intersection(points, left, right)),
        engine.intersection(
          points,
          engine.interiorPrepared(validation.model, left),
          engine.interiorPrepared(validation.model, right)
        )
      ));
      assert(engine.sameSubset(
        points,
        engine.closurePrepared(validation.model, engine.union(points, left, right)),
        engine.union(
          points,
          engine.closurePrepared(validation.model, left),
          engine.closurePrepared(validation.model, right)
        )
      ));
      exhaustiveCases += 1;
    }
  }
}

const aliases = engine.parseFormula('[]p -> (!q | <>r)');
assert.equal(aliases.ok, true);
assert.equal(aliases.normalized, '(□p→(¬q∨◇r))');
assert.equal(engine.parseFormula('p→q→r').normalized, '(p→(q→r))');
assert.equal(engine.parseFormula('p∧q∧r').normalized, '((p∧q)∧r)');
assert.equal(engine.parseFormula('p∨q∨r').normalized, '((p∨q)∨r)');
assert.equal(engine.parseFormula('p q').error.code, 'ADJACENT_FORMULAS');
assert.equal(engine.parseFormula('()').error.code, 'EMPTY_PARENTHESES');
assert.equal(engine.parseFormula('P').error.code, 'UNKNOWN_TOKEN');
assert.equal(engine.parseFormula('(p').error.code, 'UNMATCHED_LEFT_PARENTHESIS');
assert.equal(engine.parseFormula('p)').error.code, 'UNEXPECTED_TOKEN');
assert.equal(engine.parseFormula('□'.repeat(33) + 'p').error.code, 'NESTING_LIMIT_EXCEEDED');
assert.equal(engine.parseFormula(Array.from({ length: 65 }, () => 'p').join('∨')).error.code, 'TOKEN_LIMIT_EXCEEDED');
assert.equal(engine.evaluateFormula({ ...sp2, selectedPoint: null }, 'p').error.code, 'MISSING_SELECTED_POINT');
assert.equal(engine.validateTopology(model(['a', 'a'], [[], ['a']])).error.code, 'DUPLICATE_POINT_IDENTIFIER:a');
assert.equal(engine.validateTopology(model(['a'], [[], [], ['a']])).error.code, 'DUPLICATE_OPEN_SET');
assert.equal(engine.validateTopology(model(['a', 'b', 'c', 'd', 'e', 'f'], [[]])).error.code, 'POINT_SET_TOO_LARGE');
assert.equal(engine.validateTopology(model(['z'], [[], ['z']])).error.code, 'UNSAFE_POINT_IDENTIFIER:z');
assert.equal(engine.validateTopology(model(['a'], [[], ['a', 'b']])).error.code, 'SUBSET_POINT_OUTSIDE_X:b');
assert.equal(engine.inspectModel({
  points: ['a'], topology: [[], ['a']], valuation: { p: [], q: [] }, selectedPoint: 'a'
}).error.code, 'MISSING_VALUATION:r');
assert.equal(engine.validateTopology({ ...sp2, selectedPoint: 'c' }).error.code, 'SELECTED_POINT_OUTSIDE_X:c');
const threeAtomCheck = engine.checkAllValuations(
  sp2,
  '(p∨¬p)∧(q∨¬q)∧(r∨¬r)'
);
assert.equal(threeAtomCheck.status, S.ALL_VALUATIONS_TRUE_IN_CURRENT_TOPOLOGY);
assert.equal(threeAtomCheck.assignmentCount, 64);
const declaredOrderModel = model(
  ['b', 'a'], [[], ['b'], ['a'], ['b', 'a']], { p: ['a'] }, 'a'
);
assert.deepEqual(engine.validateTopology(declaredOrderModel).model.points, ['b', 'a']);
assert.deepEqual(engine.evaluateFormula(declaredOrderModel, 'p').truthSet, ['a']);

const state = new engine.TopologyExplorerState('SIERPINSKI-2');
state.setFormula('□◇p');
assert.equal(state.evaluate().modelStatus, S.TRUE_THROUGHOUT_CURRENT_MODEL);
const mathematicalStateBeforeLanguage = JSON.stringify({
  model: state.model,
  formula: state.formula,
  evaluation: state.evaluation,
  principle: state.principle,
  validatedSignature: state.validatedSignature
});
state.setLanguage('en');
state.setLanguage('zh');
assert.equal(JSON.stringify({
  model: state.model,
  formula: state.formula,
  evaluation: state.evaluation,
  principle: state.principle,
  validatedSignature: state.validatedSignature
}), mathematicalStateBeforeLanguage);
state.changePoints(['a']);
assert.deepEqual(state.model.points, ['a']);
assert.deepEqual(state.model.topology, [[], ['a']]);
assert.deepEqual(state.model.valuation, { p: [], q: ['a'], r: [] });
assert.equal(state.model.selectedPoint, null, 'removing b must not silently choose a replacement point');
assert.equal(state.isValidated(), false);
assert.equal(state.validate().status, S.TOPOLOGY_VALID);
assert.equal(state.evaluate().error.code, 'MISSING_SELECTED_POINT');
state.reset();
assert.deepEqual(state.model, engine.getPreset('SIERPINSKI-2') && (() => {
  const restored = engine.getPreset('SIERPINSKI-2');
  delete restored.formula;
  return restored;
})());

const themeTwoHtml = fs.readFileSync(path.join(repositoryRoot, 'research-2.html'), 'utf8');
const topologyCss = fs.readFileSync(path.join(repositoryRoot, 'css/topology-explorer.css'), 'utf8');
const themeTwoScript = fs.readFileSync(path.join(repositoryRoot, 'js/research-2.js'), 'utf8');
assert(/id="topology-explorer"\s+hidden/.test(themeTwoHtml));
assert(!/data-topo-action|id="topology-controls"|id="topo-log"/.test(themeTwoHtml));
assert(themeTwoHtml.indexOf('js/topology-explorer.js') < themeTwoHtml.indexOf('js/research-2.js'));
for (const layer of ['TANG 1938', 'MODERN FINITE MODEL', 'MODERN NOTATION', 'LATER THEOREM/CONTEXT']) {
  assert(themeTwoHtml.includes(layer), `missing scholarly layer label: ${layer}`);
}
const knownTopologySourceIds = new Set(['B-P1', 'B-P2', 'B-P3', 'B-S1', 'B-S2', 'B-S3']);
const sourcedBlocks = [...themeTwoHtml.matchAll(/<section class="topology-context-card[^>]+>/g)];
assert.equal(sourcedBlocks.length, 3);
for (const match of sourcedBlocks) {
  const tag = match[0];
  const ids = /data-source-ids="([^"]+)"/.exec(tag);
  const locations = /data-source-locations="([^"]+)"/.exec(tag);
  assert(ids && ids[1].trim(), 'topology source block lacks stable source IDs');
  assert(locations && locations[1].trim(), 'topology source block lacks source location');
  ids[1].split(/\s+/).forEach((id) => assert(knownTopologySourceIds.has(id), `unknown source ID: ${id}`));
}
assert(themeTwoHtml.includes('Int(V(p))={b}'));
assert(themeTwoHtml.includes('Cl(V(p))={a,b}'));
assert(themeTwoHtml.includes('The finite-model editor requires JavaScript'));
assert(themeTwoScript.includes('topologyExplorer.setLanguage(language)'));
assert(themeTwoScript.includes('const accordionsReady = shared.initializeAccordions'));
assert(themeTwoScript.indexOf('shared.initializeAccordions') < themeTwoScript.indexOf('shared.revealEnhancement(topologyRoot)'));
assert(topologyCss.includes('@media (max-width: 30rem)'));
assert(topologyCss.includes('overflow-x: auto'));
assert(topologyCss.includes(':focus-visible'));
assert(topologyCss.includes('[aria-invalid="true"]'));
assert(topologyCss.includes('@media print'));
assert(/\.topology-workspace,[\s\S]*display: none !important/.test(topologyCss));
assert(!/width:\s*[4-9][0-9]{2,}px/.test(topologyCss), 'large fixed pixel width risks whole-page overflow');

const zhUiKeys = Object.keys(engine.UI_TEXT.zh).sort();
const enUiKeys = Object.keys(engine.UI_TEXT.en).sort();
assert.deepEqual(zhUiKeys, enUiKeys);
assert.deepEqual(
  Object.keys(engine.UI_TEXT.zh.operationNames).sort(),
  Object.keys(engine.UI_TEXT.en.operationNames).sort()
);

class MiniClassList {
  constructor() { this.values = new Set(); }
  add(...values) { values.forEach((value) => this.values.add(value)); }
  remove(...values) { values.forEach((value) => this.values.delete(value)); }
  contains(value) { return this.values.has(value); }
  toggle(value, force) {
    if (force === true) this.values.add(value);
    else if (force === false) this.values.delete(value);
    else if (this.values.has(value)) this.values.delete(value);
    else this.values.add(value);
    return this.values.has(value);
  }
}

class MiniText {
  constructor(text, documentRef) {
    this.ownerDocument = documentRef;
    this.textContent = String(text);
    this.parentNode = null;
  }
}

class MiniElement {
  constructor(tag, documentRef) {
    this.tagName = tag.toUpperCase();
    this.ownerDocument = documentRef;
    this.childNodes = [];
    this.parentNode = null;
    this.classList = new MiniClassList();
    this.dataset = {};
    this.attributes = new Map();
    this.listeners = new Map();
    this.hidden = false;
    this.disabled = false;
    this.checked = false;
    this.value = '';
    this.id = '';
    this.type = '';
    this.selectionStart = 0;
    this.selectionEnd = 0;
  }
  set className(value) {
    this.classList = new MiniClassList();
    String(value).split(/\s+/).filter(Boolean).forEach((item) => this.classList.add(item));
  }
  get className() { return [...this.classList.values].join(' '); }
  set textContent(value) {
    this.childNodes = value === '' ? [] : [new MiniText(value, this.ownerDocument)];
    this.childNodes.forEach((child) => { child.parentNode = this; });
  }
  get textContent() { return this.childNodes.map((child) => child.textContent).join(''); }
  get children() { return this.childNodes.filter((child) => child instanceof MiniElement); }
  get firstChild() { return this.childNodes[0] || null; }
  get options() { return this.children.filter((child) => child.tagName === 'OPTION'); }
  append(...values) {
    values.forEach((value) => {
      const node = typeof value === 'string' ? new MiniText(value, this.ownerDocument) : value;
      node.parentNode = this;
      this.childNodes.push(node);
    });
  }
  replaceChildren(...values) {
    this.childNodes = [];
    this.append(...values);
  }
  setAttribute(name, value) {
    this.attributes.set(name, String(value));
  }
  getAttribute(name) { return this.attributes.has(name) ? this.attributes.get(name) : null; }
  removeAttribute(name) { this.attributes.delete(name); }
  addEventListener(type, callback) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(callback);
  }
  dispatch(type) {
    (this.listeners.get(type) || []).forEach((callback) => callback({ target: this }));
  }
  focus() { this.ownerDocument.activeElement = this; }
  setSelectionRange(start, end) { this.selectionStart = start; this.selectionEnd = end; }
  querySelectorAll(selector) {
    const results = [];
    const visit = (node) => {
      if (!(node instanceof MiniElement)) return;
      const matches = selector === 'input:checked'
        ? node.tagName === 'INPUT' && node.checked
        : false;
      if (matches) results.push(node);
      node.childNodes.forEach(visit);
    };
    this.childNodes.forEach(visit);
    return results;
  }
}

class MiniDocument {
  constructor() { this.activeElement = null; }
  createElement(tag) { return new MiniElement(tag, this); }
  createTextNode(text) { return new MiniText(text, this); }
}

const miniDocument = new MiniDocument();
const explorerRoot = miniDocument.createElement('section');
explorerRoot.hidden = true;
const controller = engine.createExplorer(explorerRoot, { language: 'zh', presetId: 'SIERPINSKI-2' });
assert.equal(explorerRoot.hidden, true, 'the page shell, not the engine, must reveal the enhancement');
assert.equal(controller.refs.evaluateButton.type, 'button');
assert.equal(controller.refs.allValuationsButton.type, 'button');
assert.equal(controller.refs.evaluateButton.disabled, false);
controller.refs.evaluateButton.dispatch('click');
assert.equal(controller.state.evaluation.modelStatus, S.TRUE_THROUGHOUT_CURRENT_MODEL);
const controllerMathBeforeLanguage = JSON.stringify({
  model: controller.state.model,
  formula: controller.state.formula,
  evaluation: controller.state.evaluation
});
controller.setLanguage('en');
controller.setLanguage('zh');
assert.equal(JSON.stringify({
  model: controller.state.model,
  formula: controller.state.formula,
  evaluation: controller.state.evaluation
}), controllerMathBeforeLanguage);
controller.refs.formulaInput.value = '□(p∨';
controller.refs.formulaInput.dispatch('input');
controller.refs.evaluateButton.dispatch('click');
assert.equal(controller.state.evaluation.status, S.FORMULA_ERROR);
assert.equal(controller.refs.error.hidden, false);
controller.refs.resetButton.dispatch('click');
controller.refs.pointControls.get('b').checked = false;
controller.refs.pointControls.get('b').dispatch('change');
assert.equal(controller.state.model.selectedPoint, null);
assert.equal(controller.refs.evaluateButton.disabled, true);
controller.refs.resetButton.dispatch('click');
controller.refs.formulaInput.value = '□p→p';
controller.refs.formulaInput.dispatch('input');
controller.refs.allValuationsButton.dispatch('click');
assert.equal(controller.state.principle.status, S.ALL_VALUATIONS_TRUE_IN_CURRENT_TOPOLOGY);

const ariaDocument = new MiniDocument();
const ariaRoot = ariaDocument.createElement('section');
const ariaController = engine.createExplorer(ariaRoot, { language: 'en', presetId: 'SIERPINSKI-2' });
const ariaTargets = {
  points: ariaController.refs.pointsFieldset,
  topology: ariaController.refs.opensFieldset,
  valuation: ariaController.refs.valuationFieldset,
  selected: ariaController.refs.selectedPoint,
  formula: ariaController.refs.formulaInput
};
const describedByTokens = (control) => new Set(
  (control.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean)
);
const validAriaModel = engine.getPreset('SIERPINSKI-2');
delete validAriaModel.formula;
const validAriaValidation = engine.validateTopology(validAriaModel);
assert.equal(validAriaValidation.ok, true);

function assertOnlyErrorTarget(expectedName) {
  for (const [name, control] of Object.entries(ariaTargets)) {
    assert.equal(
      control.getAttribute('aria-invalid'),
      name === expectedName ? 'true' : null,
      `${name}: wrong aria-invalid state for ${expectedName} error`
    );
    assert.equal(
      describedByTokens(control).has('topology-error'),
      name === expectedName,
      `${name}: wrong topology-error association for ${expectedName} error`
    );
  }
}

function clearAriaErrorState() {
  ariaController.state.validation = validAriaValidation;
  ariaController.state.evaluation = null;
  ariaController.state.principle = null;
  ariaController.renderStatusAndOutput();
  assertOnlyErrorTarget(null);
  const formulaDescriptions = describedByTokens(ariaTargets.formula);
  assert(formulaDescriptions.has('topology-grammar'));
  assert(formulaDescriptions.has('topology-parse-preview'));
}

function assertModelErrorAssociation(result, expectedCode, expectedName) {
  assert.equal(result.ok, false);
  assert.equal(result.error.code, expectedCode);
  const errorBefore = JSON.stringify(result.error);
  ariaController.state.validation = result;
  ariaController.state.evaluation = null;
  ariaController.state.principle = null;
  ariaController.renderStatusAndOutput();
  assert.equal(ariaController.refs.error.hidden, false);
  assert(ariaController.refs.error.textContent.includes(expectedCode));
  assertOnlyErrorTarget(expectedName);
  assert.equal(JSON.stringify(result.error), errorBefore, `${expectedCode}: error code/witness changed during rendering`);
  clearAriaErrorState();
}

const ariaCases = [
  [engine.validateTopology(model([], [[]])), 'EMPTY_POINT_SET', 'points'],
  [engine.validateTopology(model(['a', 'b', 'c', 'd', 'e', 'f'], [[]])), 'POINT_SET_TOO_LARGE', 'points'],
  [engine.validateTopology(model(['a'], [['a']])), 'MISSING_EMPTY_SET', 'topology'],
  [engine.validateTopology(model(['a', 'b'], [[], ['a']])), 'MISSING_WHOLE_SET', 'topology'],
  [engine.validateTopology(unionInvalid), 'NOT_CLOSED_UNDER_UNIONS', 'topology'],
  [engine.validateTopology(intersectionInvalid), 'NOT_CLOSED_UNDER_INTERSECTIONS', 'topology'],
  [engine.validateTopology({ ...validAriaModel, valuation: null }), 'VALUATION_NOT_OBJECT', 'valuation'],
  [engine.validateTopology({
    ...validAriaModel,
    valuation: { ...validAriaModel.valuation, p: ['c'] }
  }), 'VALUATION_POINT_OUTSIDE_X:c', 'valuation'],
  [engine.validateTopology({ ...validAriaModel, selectedPoint: 'c' }), 'SELECTED_POINT_OUTSIDE_X:c', 'selected']
];
ariaCases.forEach(([result, code, target]) => assertModelErrorAssociation(result, code, target));

const noSelectedPoint = engine.copyModel(validAriaModel);
noSelectedPoint.selectedPoint = null;
const missingPointResult = engine.evaluateFormula(noSelectedPoint, 'p');
ariaController.state.validation = engine.validateTopology(noSelectedPoint);
ariaController.state.evaluation = missingPointResult;
ariaController.state.principle = null;
ariaController.renderStatusAndOutput();
assert.equal(missingPointResult.error.code, 'MISSING_SELECTED_POINT');
assertOnlyErrorTarget('selected');
clearAriaErrorState();

const formulaErrorResult = engine.evaluateFormula(validAriaModel, '□(p∨');
ariaController.state.validation = validAriaValidation;
ariaController.state.evaluation = formulaErrorResult;
ariaController.state.principle = null;
ariaController.renderStatusAndOutput();
assert.equal(formulaErrorResult.status, S.FORMULA_ERROR);
assertOnlyErrorTarget('formula');
assert(describedByTokens(ariaTargets.formula).has('topology-grammar'));
assert(describedByTokens(ariaTargets.formula).has('topology-parse-preview'));
clearAriaErrorState();

function readOracleFromStdin() {
  if (process.stdin.isTTY) {
    return null;
  }
  const text = fs.readFileSync(0, 'utf8').trim();
  return text ? JSON.parse(text) : null;
}

let oracle = process.argv.includes('--oracle-stdin') ? readOracleFromStdin() : null;
const oracleArgument = process.argv.indexOf('--oracle-json');
if (oracleArgument !== -1) {
  assert(process.argv[oracleArgument + 1], '--oracle-json requires a JSON argument');
  oracle = JSON.parse(process.argv[oracleArgument + 1]);
}
if (oracle) {
  assert.deepEqual(oracle.vectors, oracleComparable, 'Python oracle disagrees with browser engine');
  assert.equal(oracle.formalVectorCount, 25);
  assert.equal(oracle.invariantFailures, 0);
  console.log('PASS: independent Python oracle agrees on 25/25 topology vectors');
}

console.log('PASS: 25/25 Stage 5A topology formal vectors');
console.log(`PASS: ${exhaustiveCases} exhaustive preset subset-pair invariant cases`);
console.log('PASS: parser aliases, bounds, malformed input, and structural negative cases');
console.log(`PASS: ${ariaCases.length + 1}/${ariaCases.length + 1} structured model-error ARIA cases plus formula-error association and correction clearing`);
