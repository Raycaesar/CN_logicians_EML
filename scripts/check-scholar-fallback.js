#!/usr/bin/env node
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'scholar.html'), 'utf8');
const sharedSource = fs.readFileSync(path.join(root, 'script.js'), 'utf8');
const renderer = fs.readFileSync(path.join(root, 'js', 'scholar-page.js'), 'utf8');
const recordsSource = fs.readFileSync(path.join(root, 'js', 'scholars-data.js'), 'utf8');
const supportedIds = [
    'shen-yuting',
    'shen-youqian',
    'tang-zaozhen',
    'jin-yuelin',
    'ladd-franklin'
];

function staticContract() {
    const toggle = html.match(/<button\b[^>]*\bid=["']lang-toggle["'][^>]*>/i);
    assert(toggle, 'scholar.html must include #lang-toggle');
    assert(/\bhidden\b/i.test(toggle[0]), '#lang-toggle must be hidden in static HTML');
    assert(/\bdisabled\b/i.test(toggle[0]), '#lang-toggle must be disabled in static HTML');
    assert(/\baria-disabled=["']true["']/i.test(toggle[0]), '#lang-toggle must announce its static disabled state');

    const directory = html.match(/<section\b[^>]*\bid=["']scholar-fallback["'][\s\S]*?<\/section>/i);
    assert(directory, 'scholar fallback section must exist');
    const fallbackOpeningTag = directory[0].match(/^<section\b[^>]*>/i);
    assert(fallbackOpeningTag, 'scholar fallback opening tag must exist');
    assert(!/\bhidden\b/i.test(fallbackOpeningTag[0]), 'static fallback must remain visible without JavaScript');
    for (const id of supportedIds) {
        assert(
            directory[0].includes(`scholar.html?id=${id}`),
            `static fallback must retain the ${id} link`
        );
    }
    assert(/<section\b[^>]*\bid=["']profile-content["'][^>]*\bhidden\b/i.test(html), 'profile must start hidden');
    assert(/<section\b[^>]*\bid=["']route-message["'][^>]*\bhidden\b/i.test(html), 'route message must start hidden');
}

class FakeElement {
    constructor({ hidden = false, disabled = false } = {}) {
        this.hidden = hidden;
        this.disabled = disabled;
        this.attributes = new Map();
        this.children = [];
        this.listeners = new Map();
        this.textContent = '';
        this.dataset = {};
    }

    setAttribute(name, value) {
        this.attributes.set(name, String(value));
    }

    getAttribute(name) {
        return this.attributes.has(name) ? this.attributes.get(name) : null;
    }

    removeAttribute(name) {
        this.attributes.delete(name);
    }

    addEventListener(name, callback) {
        this.listeners.set(name, callback);
    }

    replaceChildren(...children) {
        this.children = children;
    }

    appendChild(child) {
        this.children.push(child);
        return child;
    }
}

function makeDocument() {
    const ids = [
        'scholar-fallback', 'profile-content', 'route-message', 'route-message-title',
        'route-message-text', 'scholar-directory-list', 'nav_back', 'footer-text',
        'hero_name', 'hero_dates', 'hero_title', 'scholar_photo', 'photo-controls',
        'photo-position', 'photo-error', 'previous-photo', 'next-photo', 'sec_bio_title',
        'sec_bio_content', 'sec_logic_title', 'sec_logic_content', 'sec_pub_title',
        'pub_list', 'lang-toggle'
    ];
    const elements = new Map(ids.map((id) => [id, new FakeElement()]));
    elements.get('profile-content').hidden = true;
    elements.get('route-message').hidden = true;
    elements.get('lang-toggle').hidden = true;
    elements.get('lang-toggle').disabled = true;
    elements.get('lang-toggle').setAttribute('aria-disabled', 'true');
    return {
        elements,
        documentElement: { lang: 'zh-Hans' },
        title: '',
        getElementById(id) {
            return elements.get(id) || null;
        },
        createElement() {
            return new FakeElement();
        },
        querySelectorAll() {
            return [];
        }
    };
}

function assertFallback(document, scenario) {
    const get = (id) => document.getElementById(id);
    assert.strictEqual(get('scholar-fallback').hidden, false, `${scenario}: fallback must remain visible`);
    assert.strictEqual(get('profile-content').hidden, true, `${scenario}: no profile may render`);
    assert.strictEqual(get('route-message').hidden, true, `${scenario}: no route message may replace fallback`);
    assert.strictEqual(get('lang-toggle').hidden, true, `${scenario}: language control must stay hidden`);
    assert.strictEqual(get('lang-toggle').disabled, true, `${scenario}: language control must stay disabled`);
    assert.strictEqual(get('lang-toggle').getAttribute('aria-disabled'), 'true', `${scenario}: disabled state must be exposed`);
}

function runMissingDependencyScenario(name, windowValue) {
    const document = makeDocument();
    vm.runInNewContext(renderer, { document, window: windowValue, URLSearchParams, console }, { filename: 'scholar-page.js' });
    assertFallback(document, name);
}

function loadScholarsData() {
    const context = { window: {} };
    vm.runInNewContext(recordsSource, context, { filename: 'scholars-data.js' });
    return context.window.CNLogicScholars;
}

function makeWorkingRuntime(language = 'zh') {
    let options;
    return {
        initializeLanguage(nextOptions) {
            options = nextOptions;
            options.onLanguageChange(language);
        },
        revealEnhancement(control) {
            control.hidden = false;
            control.disabled = false;
            control.setAttribute('aria-disabled', 'false');
            return true;
        },
        setLanguage(nextLanguage) {
            options.onLanguageChange(nextLanguage);
        }
    };
}

function runRoute(search) {
    const document = makeDocument();
    const runtime = makeWorkingRuntime();
    const windowValue = {
        CNLogic: runtime,
        CNLogicScholars: loadScholarsData(),
        location: { search }
    };
    vm.runInNewContext(renderer, {
        document,
        window: windowValue,
        URLSearchParams,
        console
    }, { filename: 'scholar-page.js' });
    return { document, runtime, scholars: windowValue.CNLogicScholars };
}

function assertEnabledLanguageControl(document, scenario) {
    const control = document.getElementById('lang-toggle');
    assert.strictEqual(control.hidden, false, `${scenario}: language control should be revealed after successful initialization`);
    assert.strictEqual(control.disabled, false, `${scenario}: language control should be enabled after successful initialization`);
    assert.strictEqual(control.getAttribute('aria-disabled'), 'false', `${scenario}: enabled state must be exposed`);
}

function assertRouteMatrix() {
    for (const id of supportedIds) {
        const valid = runRoute(`?id=${id}`);
        assert.strictEqual(valid.document.getElementById('scholar-fallback').hidden, true, `${id}: static fallback should be replaced after success`);
        assert.strictEqual(valid.document.getElementById('profile-content').hidden, false, `${id}: requested profile should render`);
        assert.strictEqual(valid.document.getElementById('route-message').hidden, true, `${id}: no not-found message should render`);
        assert.strictEqual(valid.document.getElementById('hero_name').textContent, valid.scholars[id].zh.name, `${id}: correct Chinese profile should render`);
        assertEnabledLanguageControl(valid.document, id);

        if (id === 'jin-yuelin') {
            valid.runtime.setLanguage('en');
            assert.strictEqual(valid.document.getElementById('hero_name').textContent, valid.scholars[id].en.name, 'valid scholar: profile language change should render the English record');
        }
    }

    const directory = runRoute('');
    assert.strictEqual(directory.document.getElementById('profile-content').hidden, true, 'missing ID: no profile may render');
    assert.strictEqual(directory.document.getElementById('route-message').hidden, false, 'missing ID: directory message should render');
    assert.strictEqual(directory.document.getElementById('scholar-directory-list').children.length, supportedIds.length, 'missing ID: directory must render five profiles');
    assertEnabledLanguageControl(directory.document, 'missing ID');

    for (const [scenario, search] of [
        ['unknown ID', '?id=unknown'],
        ['encoded unknown ID', '?id=%3Cscript%3E']
    ]) {
        const result = runRoute(search);
        assert.strictEqual(result.document.getElementById('profile-content').hidden, true, `${scenario}: no profile may render`);
        assert.strictEqual(result.document.getElementById('route-message').hidden, false, `${scenario}: not-found message should render`);
        assert.strictEqual(result.document.getElementById('scholar-directory-list').children.length, supportedIds.length, `${scenario}: directory must render five profiles`);
        assert.notStrictEqual(result.document.getElementById('hero_name').textContent, result.scholars['jin-yuelin'].zh.name, `${scenario}: no wrong scholar may render`);
        assertEnabledLanguageControl(result.document, scenario);
    }
}

function assertSharedLanguageIntegration() {
    const document = makeDocument();
    const stored = new Map();
    const windowValue = {
        location: { search: '?id=jin-yuelin' },
        localStorage: {
            getItem(key) { return stored.get(key) || null; },
            setItem(key, value) { stored.set(key, value); }
        }
    };
    const context = { document, window: windowValue, URLSearchParams, console };
    vm.runInNewContext(sharedSource, context, { filename: 'script.js' });
    vm.runInNewContext(recordsSource, context, { filename: 'scholars-data.js' });
    vm.runInNewContext(renderer, context, { filename: 'scholar-page.js' });

    const control = document.getElementById('lang-toggle');
    const scholar = windowValue.CNLogicScholars['jin-yuelin'];
    assert.strictEqual(document.getElementById('hero_name').textContent, scholar.zh.name, 'shared runtime: Chinese profile should render first');
    assertEnabledLanguageControl(document, 'shared runtime');
    const activate = control.listeners.get('click');
    assert(activate, 'shared runtime: language control must receive a click listener');
    activate();
    assert.strictEqual(document.getElementById('hero_name').textContent, scholar.en.name, 'shared runtime: keyboard/click activation should switch the profile language');
    assert.strictEqual(document.documentElement.lang, 'en', 'shared runtime: document language should switch to English');
    assert.strictEqual(stored.get('cnlogic.language'), 'en', 'shared runtime: language preference should persist');
}

staticContract();
assert(renderer.includes('CNLogic.initializeLanguage({'), 'scholar page must retain shared language initialization');
assert(renderer.indexOf('CNLogic.revealEnhancement(languageControl)') > renderer.indexOf('if (!initialRouteRendered)'), 'language control must be revealed only after route initialization succeeds');

runMissingDependencyScenario('missing script.js', {});
runMissingDependencyScenario('missing js/scholars-data.js', {
    CNLogic: {
        initializeLanguage() {},
        revealEnhancement() { return true; }
    }
});

runMissingDependencyScenario('failed shared language runtime', {
    CNLogic: {
        initializeLanguage() {
            throw new Error('simulated language runtime failure');
        },
        revealEnhancement() { return true; }
    },
    CNLogicScholars: loadScholarsData(),
    location: { search: '?id=jin-yuelin' }
});

const staticDocument = makeDocument();
assertFallback(staticDocument, 'missing js/scholar-page.js');

assertRouteMatrix();
assertSharedLanguageIntegration();

console.log('PASS: scholar routes, static fallback, dependency failures, and language-control gating meet the Stage 4 closure contract.');
