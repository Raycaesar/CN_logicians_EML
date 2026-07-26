/* Shared Stage 1A utilities. Content dictionaries remain in their source pages. */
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
        document.documentElement.classList.add('math-fallback');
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

    const homeTranslations = {
        zh: {
            nav_about: '项目简介', nav_research: '研究计划', nav_team: '相关作者与研究者', nav_publications: '成果与资料', nav_forum: '讨论区 (GitHub)',
            hero_title: '中国学者在现代模态逻辑形成期的贡献', hero_subtitle: '沈有乾、沈有鼎、汤璪真与金岳霖的跨国学术联系与逻辑学研究',
            about_title: '关于本项目', about_content: '本项目考察20世纪上半叶中国逻辑学家与现代模态逻辑形成期的关系，并区分有文献记录的历史事实、现代形式重构、解释性论题与仍待研究的问题。',
            research_title: '四大研究版块',
            theme_1_title: '1. <a href="scholar.html?id=shen-youqian">沈有乾</a> 对 <a href="scholar.html?id=ladd-franklin">Ladd-Franklin</a> 逻辑的1927年阐释',
            theme_2_title: '2. <a href="scholar.html?id=shen-yuting">沈有鼎</a> 与 C10、C12、C11 的可推导关系',
            theme_3_title: '3. <a href="scholar.html?id=tang-zaozhen">汤璪真</a>（Tang Zaozhen；历史署名 Tang Tsao-Chen）的1938年解释',
            theme_4_title: '4. <a href="scholar.html?id=jin-yuelin">金岳霖</a> 作为学术传播节点',
            research_1: '考察沈有乾1927年对 Ladd-Franklin 记号、命题形式、变换及反三段论归约的阐释；其与现代模态系统的关系仅作为待检验的重构问题。',
            research_2: '在 Lewis 系统 B 的范围内考察 C10 与 C12 推出 C11 的结果，并区分附录二对正向与反向可推导关系的不同署名。',
            research_3: '区分汤璪真1936年的严格蕴涵悖论研究与1938年的布尔代数/拓扑解释；现有材料不足以证明该解释恰好对 S2 完备。',
            research_4: '依据现有文献考察金岳霖的制度性与知识传播作用；关于逻辑规范性、实在论和反心理主义的进一步判断标为解释性论题或研究问题。',
            team_title: '相关作者与研究者',
            team_zhu: '祝瑞 — 本站所列已接收论文与 AWPL 报告的作者。',
            team_liu: '刘新文 — 本站引用的金岳霖研究及《论“所以”》英译与讨论的作者之一。',
            pub_title: '学术成果与文献资料',
            pub_desc: '公开发表、已接收、会议报告与在研成果将按其实际状态分别标示。',
            pub_status_accepted: '[AWPL 已接收]',
            link_button_1: '了解详细研究计划', footer_text: '© 2026 早期中国逻辑学家与模态逻辑项目。托管于 GitHub Pages。'
        },
        en: {
            nav_about: 'About', nav_research: 'Research Plan', nav_team: 'Authors & Researchers', nav_publications: 'Publications & Docs', nav_forum: 'Forum (GitHub)',
            hero_title: 'Chinese Scholars and the Early Stages of Modern Modal Logic', hero_subtitle: 'Transnational scholarly connections involving Eugene Shen, Shen Yuting, Tang Zaozhen, and Jin Yuelin',
            about_title: 'About the Project', about_content: 'This project examines Chinese logicians in relation to the formative period of modern modal logic, distinguishing documented historical facts, modern formal reconstructions, interpretive theses, and open research questions.',
            research_title: 'Four Research Themes',
            theme_1_title: '1. <a href="scholar.html?id=shen-youqian">Eugene Shen</a>’s 1927 exposition of <a href="scholar.html?id=ladd-franklin">Ladd-Franklin</a>’s logic',
            theme_2_title: '2. <a href="scholar.html?id=shen-yuting">Shen Yuting</a> and the derivability relations among C10, C12, and C11',
            theme_3_title: '3. <a href="scholar.html?id=tang-zaozhen">Tang Zaozhen</a> (historical byline: Tang Tsao-Chen) and the 1938 interpretation',
            theme_4_title: '4. <a href="scholar.html?id=jin-yuelin">Jin Yuelin</a> as a node of scholarly transmission',
            research_1: "Examining Eugene Shen's 1927 exposition of Ladd-Franklin's notation, proposition forms, transformations, and reduction to the antilogism; links to modern modal systems remain a reconstruction question to be tested.",
            research_2: "Examining, within Lewis's System B, the derivation of C11 from C10 and C12 while distinguishing Appendix II's attribution of the forward direction from its record of the reverse derivability.",
            research_3: "Distinguishing Tang's 1936 work on a paradox of strict implication from his 1938 Boolean-algebraic/topological interpretation; the reviewed evidence does not establish exact completeness for S2.",
            research_4: "Examining Jin Yuelin's documented institutional and intellectual role in scholarly transmission; further claims about logical normativity, realism, and anti-psychologism are marked as interpretive theses or research questions.",
            team_title: 'Authors & Researchers Cited Here',
            team_zhu: 'Zhu Rui — author of the accepted paper and AWPL presentation listed on this site.',
            team_liu: "Liu Xinwen — coauthor of research cited here on Jin Yuelin and of an English translation and discussion of Jin's “On ‘Therefore’.”",
            pub_title: 'Publications & Resources',
            pub_desc: 'Published, accepted, presented, and in-preparation work will be identified by its actual status.',
            pub_status_accepted: '[Accepted by AWPL]',
            link_button_1: 'Research plan in details', footer_text: '© 2026 Project on Early Chinese Logicians & Modal Logic. Hosted on GitHub Pages.'
        }
    };

    function initializeHomePage() {
        if (!document.body || !document.body.classList.contains('home-page')) {
            return;
        }

        initializeLanguage({
            translations: homeTranslations,
            htmlKeys: ['theme_1_title', 'theme_2_title', 'theme_3_title', 'theme_4_title'],
            titles: {
                zh: '早期中国逻辑学家与模态逻辑 | Early Chinese Logicians & Modal Logic',
                en: 'Early Chinese Logicians & Modal Logic | 早期中国逻辑学家与模态逻辑'
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeHomePage, { once: true });
    } else {
        initializeHomePage();
    }
}(window));
