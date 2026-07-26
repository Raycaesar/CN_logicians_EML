/* Shared language, accordion, and root-scoped mathematics utilities. */
(function (global) {
    'use strict';

    const LANGUAGE_STORAGE_KEY = 'cnlogic.language';
    const MATH_OPTIONS = Object.freeze({
        delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\(', right: '\\)', display: false },
            { left: '\\[', right: '\\]', display: true }
        ],
        throwOnError: false,
        strict: 'warn',
        ignoredClasses: ['no-auto-render', 'math-pending']
    });

    function normaliseLanguage(value) {
        return value === 'en' || value === 'zh' ? value : null;
    }

    function readStoredLanguage() {
        try {
            return normaliseLanguage(global.localStorage.getItem(LANGUAGE_STORAGE_KEY));
        } catch (error) {
            return null;
        }
    }

    function saveLanguage(language) {
        try {
            global.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
        } catch (error) {
            // Local storage can be disabled; the current page still remains usable.
        }
    }

    function getRequestedLanguage() {
        try {
            return normaliseLanguage(new URLSearchParams(global.location.search).get('lang'));
        } catch (error) {
            return null;
        }
    }

    function resolveLanguage() {
        return getRequestedLanguage() || readStoredLanguage() || 'zh';
    }

    function setDocumentLanguage(language) {
        document.documentElement.lang = language === 'en' ? 'en' : 'zh-Hans';
    }

    function updateLanguageControl(control, language) {
        if (!control) {
            return;
        }

        const isEnglish = language === 'en';
        control.textContent = isEnglish ? '中文' : 'EN';
        control.setAttribute('aria-pressed', String(isEnglish));
        control.setAttribute(
            'aria-label',
            isEnglish
                ? 'Current language: English. Switch to Chinese.'
                : '当前语言：中文。切换为 English。'
        );
        control.dataset.language = language;
    }

    function setDocumentTitle(title) {
        if (title) {
            document.title = title;
        }
    }

    /* Only use with reviewed, static source strings defined in this repository. */
    function replaceTrustedHTML(root, html) {
        if (!root) {
            return;
        }
        root.innerHTML = html;
        delete root.dataset.mathRendered;
    }

    function showMathFallbackNotice() {
        const notice = document.getElementById('math-fallback');
        if (notice) {
            notice.hidden = false;
        }
    }

    function renderMath(root) {
        const target = root || document.body;
        if (!target || target.dataset.mathRendered === 'true') {
            return true;
        }

        if (typeof global.renderMathInElement !== 'function') {
            showMathFallbackNotice();
            return false;
        }

        try {
            global.renderMathInElement(target, MATH_OPTIONS);
            target.dataset.mathRendered = 'true';
            return true;
        } catch (error) {
            console.warn('KaTeX rendering failed; raw TeX remains available.', error);
            showMathFallbackNotice();
            return false;
        }
    }

    function applyTranslations(translations, language, options) {
        const root = options && options.root ? options.root : document;
        const htmlKeys = new Set((options && options.htmlKeys) || []);
        const values = translations && translations[language] ? translations[language] : {};
        const changed = [];

        root.querySelectorAll('[data-i18n]').forEach((element) => {
            const key = element.dataset.i18n;
            if (!Object.prototype.hasOwnProperty.call(values, key)) {
                return;
            }

            if (htmlKeys.has(key)) {
                replaceTrustedHTML(element, values[key]);
            } else {
                element.textContent = values[key];
                delete element.dataset.mathRendered;
            }
            changed.push(element);
        });

        return changed;
    }

    function initializeAccordions(root, options) {
        const scope = root || document;
        const prefix = (options && options.idPrefix) || 'accordion';

        scope.querySelectorAll('.accordion').forEach((button, index) => {
            const panel = button.nextElementSibling;
            if (!panel || !panel.classList.contains('panel')) {
                return;
            }

            const itemNumber = index + 1;
            const panelId = panel.id || `${prefix}-panel-${itemNumber}`;
            const buttonId = button.id || `${prefix}-button-${itemNumber}`;
            panel.id = panelId;
            button.id = buttonId;
            button.type = 'button';
            button.setAttribute('aria-controls', panelId);
            panel.setAttribute('role', 'region');
            panel.setAttribute('aria-labelledby', buttonId);

            const setExpanded = (expanded) => {
                button.setAttribute('aria-expanded', String(expanded));
                button.classList.toggle('active', expanded);
                panel.hidden = !expanded;
            };

            setExpanded(false);
            button.addEventListener('click', () => {
                setExpanded(button.getAttribute('aria-expanded') !== 'true');
            });
        });
    }

    function initializeLanguage(options) {
        const settings = options || {};
        const control = settings.control || document.getElementById('lang-toggle');
        let language = resolveLanguage();

        const apply = (nextLanguage) => {
            language = normaliseLanguage(nextLanguage) || 'zh';
            setDocumentLanguage(language);
            const changed = applyTranslations(settings.translations || {}, language, {
                root: settings.root || document,
                htmlKeys: settings.htmlKeys || []
            });

            if (typeof settings.onLanguageChange === 'function') {
                settings.onLanguageChange(language, changed);
            }

            const title = typeof settings.titles === 'function'
                ? settings.titles(language)
                : settings.titles && settings.titles[language];
            setDocumentTitle(title);
            updateLanguageControl(control, language);
            saveLanguage(language);
            return language;
        };

        if (control) {
            control.type = 'button';
            control.addEventListener('click', () => {
                apply(language === 'zh' ? 'en' : 'zh');
            });
        }

        apply(language);

        return Object.freeze({
            getLanguage: () => language,
            setLanguage: apply,
            toggle: () => apply(language === 'zh' ? 'en' : 'zh')
        });
    }

    const api = Object.freeze({
        applyTranslations,
        initializeAccordions,
        initializeLanguage,
        renderMath,
        replaceTrustedHTML,
        setDocumentTitle
    });
    global.CNLogic = api;

}(window));
