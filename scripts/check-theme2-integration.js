#!/usr/bin/env node
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const repositoryRoot = path.resolve(__dirname, '..');
const pageSource = fs.readFileSync(path.join(repositoryRoot, 'js/research-2.js'), 'utf8');
const html = fs.readFileSync(path.join(repositoryRoot, 'research-2.html'), 'utf8');

class ClassList {
  constructor(...values) { this.values = new Set(values); }
  contains(value) { return this.values.has(value); }
  add(...values) { values.forEach((value) => this.values.add(value)); }
  remove(...values) { values.forEach((value) => this.values.delete(value)); }
  toggle(value, force) {
    if (force === true) this.values.add(value);
    else if (force === false) this.values.delete(value);
    else if (this.values.has(value)) this.values.delete(value);
    else this.values.add(value);
    return this.values.has(value);
  }
}

function element(id, classes = []) {
  const attributes = new Map();
  const listeners = new Map();
  return {
    id,
    hidden: false,
    disabled: false,
    textContent: '',
    dataset: {},
    classList: new ClassList(...classes),
    focused: false,
    setAttribute(name, value) { attributes.set(name, String(value)); },
    getAttribute(name) { return attributes.has(name) ? attributes.get(name) : null; },
    removeAttribute(name) { attributes.delete(name); },
    addEventListener(name, callback) { listeners.set(name, callback); },
    activate(name = 'click') {
      const callback = listeners.get(name);
      assert(callback, `${id} has no ${name} listener`);
      callback({ target: this });
    },
    focus() { this.focused = true; }
  };
}

function makeEnvironment(options = {}) {
  const ids = new Map();
  const content = element('theme2-content');
  const languageControl = element('lang-toggle');
  languageControl.hidden = true;
  languageControl.disabled = true;
  const topologyRoot = element('topology-explorer');
  topologyRoot.hidden = true;
  const shape = element('topo-shape');
  const mathFallback = element('math-fallback');
  mathFallback.hidden = true;
  const navigation = element('proof-stepper-navigation');
  navigation.hidden = true;
  const notice = element('proof-stepper-notice');
  notice.hidden = true;
  const status = element('proof-step-status');
  const previous = element('proof-previous');
  const next = element('proof-next');
  const reset = element('proof-reset');
  const showAll = element('proof-show-all');
  const steps = Array.from({ length: 5 }, (_value, index) => {
    const step = element(`proof-step-${index + 1}`, ['proof-step']);
    step.dataset.proofStep = String(index + 1);
    return step;
  });
  [
    content, languageControl, topologyRoot, shape, mathFallback,
    navigation, notice, status, previous, next, reset, showAll,
    ...steps
  ].forEach((value) => ids.set(value.id, value));

  const document = {
    readyState: 'complete',
    body: { classList: new ClassList('research-page', 'research-2-page') },
    getElementById(id) { return ids.get(id) || null; },
    querySelectorAll(selector) {
      return selector === '#proof-steps .proof-step' ? steps : [];
    },
    addEventListener() {}
  };

  let languageCallback = null;
  let translationDictionary = null;
  let explorerLanguage = null;
  const mathCalls = [];
  let pendingAtInitialContentRender = null;
  let accordionCalls = 0;
  const shared = {
    initializeLanguage(settings) {
      if (options.languageFailure) throw new Error('simulated language failure');
      translationDictionary = settings.translations;
      languageCallback = settings.onLanguageChange;
      settings.onLanguageChange('zh', []);
    },
    initializeAccordions() {
      accordionCalls += 1;
      return options.accordionFailure ? false : true;
    },
    revealEnhancement(root) {
      if (options.revealFailure && root === topologyRoot) return false;
      root.hidden = false;
      root.disabled = false;
      return true;
    },
    renderMath(root) {
      mathCalls.push(root.id);
      if (root === content) {
        pendingAtInitialContentRender = steps.map((step) => step.classList.contains('math-pending'));
      }
      root.dataset.mathRendered = 'true';
      return true;
    },
    replaceTrustedHTML(root, value) { root.textContent = value; }
  };
  if (options.missingRenderMath) delete shared.renderMath;

  const windowValue = options.missingShared ? {} : { CNLogic: shared };
  if (!options.missingEngine) {
    windowValue.TopologyExplorer = {
      createExplorer() {
        if (options.engineFailure) throw new Error('simulated topology engine failure');
        return {
          setLanguage(language) { explorerLanguage = language; },
          getSnapshot() { return { language: explorerLanguage }; }
        };
      }
    };
  }

  const quietConsole = { log: console.log, error: console.error, warn() {} };
  vm.runInNewContext(
    pageSource,
    { window: windowValue, document, console: quietConsole },
    { filename: 'js/research-2.js' }
  );
  return {
    content, languageControl, topologyRoot, navigation, notice, status,
    previous, next, reset, showAll, steps, mathCalls,
    get pendingAtInitialContentRender() { return pendingAtInitialContentRender; },
    get languageCallback() { return languageCallback; },
    get explorerLanguage() { return explorerLanguage; },
    get translations() { return translationDictionary; },
    get accordionCalls() { return accordionCalls; }
  };
}

const success = makeEnvironment();
assert.equal(success.topologyRoot.hidden, false);
assert.equal(success.languageControl.hidden, false);
assert.equal(success.navigation.hidden, false);
assert.equal(success.accordionCalls, 1);
assert.deepEqual(success.steps.map((step) => step.hidden), [false, true, true, true, true]);
assert.deepEqual(success.pendingAtInitialContentRender, [false, true, true, true, true]);
assert.equal(success.status.textContent, '第 1 步，共 5 步');

success.next.activate();
assert.deepEqual(success.steps.map((step) => step.hidden), [false, false, true, true, true]);
assert.equal(success.steps[1].focused, true);
assert(success.mathCalls.includes('proof-step-2'), 'the newly revealed proof step must be typeset');
success.next.activate();
success.next.activate();
success.next.activate();
assert.equal(success.status.textContent, '第 5 步，共 5 步 — 已完成');
assert.equal(success.next.disabled, true);
success.previous.activate();
assert.equal(success.status.textContent, '第 4 步，共 5 步');
success.reset.activate();
assert.deepEqual(success.steps.map((step) => step.hidden), [false, true, true, true, true]);
assert.equal(success.status.textContent, '第 1 步，共 5 步');
success.showAll.activate();
assert(success.steps.every((step) => !step.hidden));
assert.equal(success.showAll.disabled, true);
assert.equal(success.status.textContent, '已显示全部 5 个步骤 — 已完成');

success.languageCallback('en', []);
assert.equal(success.explorerLanguage, 'en');
assert.equal(success.status.textContent, 'All 5 steps shown — Complete');
assert(success.steps.every((step) => !step.hidden), 'language switching must preserve proof state');
success.languageCallback('zh', []);
assert.equal(success.explorerLanguage, 'zh');
assert.deepEqual(
  Object.keys(success.translations.zh).sort(),
  Object.keys(success.translations.en).sort(),
  'Theme II translation dictionaries must remain in parity'
);
for (const key of [...html.matchAll(/data-i18n="([^"]+)"/g)].map((match) => match[1])) {
  assert(Object.hasOwn(success.translations.zh, key), `unresolved Theme II Chinese key: ${key}`);
  assert(Object.hasOwn(success.translations.en, key), `unresolved Theme II English key: ${key}`);
}

for (const failureOptions of [
  { missingShared: true },
  { missingEngine: true },
  { missingRenderMath: true },
  { engineFailure: true },
  { languageFailure: true },
  { accordionFailure: true },
  { revealFailure: true }
]) {
  const fallback = makeEnvironment(failureOptions);
  assert.equal(fallback.topologyRoot.hidden, true);
  assert.equal(fallback.languageControl.hidden, true);
  assert(fallback.steps.every((step) => !step.hidden), 'complete proof must remain visible on failure');
}

for (const id of [1, 2, 3, 4, 5]) {
  assert(html.includes(`id="proof-step-${id}"`), `missing proof step ${id}`);
}
for (const formula of [
  '\\Diamond\\Diamond p \\prec \\Diamond p',
  '\\Diamond p \\prec \\Diamond\\Diamond p',
  '\\Diamond\\Diamond p = \\Diamond p',
  '\\Diamond p \\prec \\Box\\Diamond\\Diamond p',
  '\\Diamond p \\prec \\Box\\Diamond p'
]) {
  assert(html.includes(formula), `protected proof formula missing: ${formula}`);
}
assert(/id="topology-explorer"\s+hidden/.test(html));
assert(!/<section id="topology-explorer"[^>]*>[\s\S]*?<button/.test(html));

console.log('PASS: Theme II topology enhancement gating and seven failure paths');
console.log('PASS: five-step proof Previous/Next/Reset/Show all and bilingual state preservation');
console.log('PASS: proof formulas and first-reveal KaTeX pending-state contract');
console.log('PASS: Theme II Chinese/English dictionary parity and HTML key resolution');
