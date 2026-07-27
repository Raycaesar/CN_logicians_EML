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

    function revealEnhancement(root) {
        if (!root) {
            return false;
        }

        try {
            root.hidden = false;
            if (typeof root.removeAttribute === 'function') {
                root.removeAttribute('hidden');
            }
            if (typeof root.disabled === 'boolean') {
                root.disabled = false;
                if (typeof root.removeAttribute === 'function') {
                    root.removeAttribute('disabled');
                }
            }
            if (
                typeof root.getAttribute === 'function'
                && root.getAttribute('aria-disabled') !== null
            ) {
                root.setAttribute('aria-disabled', 'false');
            }
            return true;
        } catch (error) {
            return false;
        }
    }

    function restoreAccordionFallback(scope) {
        if (!scope || typeof scope.querySelectorAll !== 'function') {
            return;
        }

        scope.querySelectorAll('.accordion').forEach((button) => {
            if (typeof button.disabled === 'boolean') {
                button.disabled = true;
            }
            button.setAttribute('aria-disabled', 'true');
            button.setAttribute('aria-expanded', 'true');
            button.classList.remove('active');

            const panel = button.nextElementSibling;
            if (panel && panel.classList.contains('panel')) {
                panel.hidden = false;
            }
        });
    }

    function initializeAccordions(root) {
        const scope = root || document;
        if (!scope || typeof scope.querySelectorAll !== 'function') {
            return false;
        }

        const buttons = Array.from(scope.querySelectorAll('.accordion'));
        if (buttons.length === 0) {
            restoreAccordionFallback(scope);
            return false;
        }

        const items = buttons.map((button) => {
            const panel = button.nextElementSibling;
            return { button, panel };
        });

        const hasRequiredRelationships = items.every(({ button, panel }) => (
            button.tagName === 'BUTTON'
            && panel
            && panel.classList.contains('panel')
            && button.id
            && panel.id
            && button.getAttribute('aria-controls') === panel.id
        ));

        if (!hasRequiredRelationships) {
            restoreAccordionFallback(scope);
            return false;
        }

        try {
            items.forEach(({ button, panel }) => {
                button.type = 'button';
                panel.setAttribute('role', 'region');
                panel.setAttribute('aria-labelledby', button.id);
            });

            items.forEach(({ button, panel }) => {
                const setExpanded = (expanded) => {
                    button.setAttribute('aria-expanded', String(expanded));
                    button.classList.toggle('active', expanded);
                    panel.hidden = !expanded;
                };

                button.addEventListener('click', () => {
                    setExpanded(button.getAttribute('aria-expanded') !== 'true');
                });
            });

            items.forEach(({ button, panel }) => {
                button.setAttribute('aria-expanded', 'false');
                button.classList.remove('active');
                panel.hidden = true;
                if (!revealEnhancement(button)) {
                    throw new Error('Unable to enable an accordion control.');
                }
            });
            return true;
        } catch (error) {
            restoreAccordionFallback(scope);
            return false;
        }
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
        revealEnhancement,
        renderMath,
        replaceTrustedHTML,
        setDocumentTitle
    });
    global.CNLogic = api;

}(window));
