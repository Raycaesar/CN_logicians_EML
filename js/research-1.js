// Existing scholarly strings remain static, reviewed source content.
(function (global) {
    'use strict';

const symbolData = {
    zh: {
        exclusion: { title: "排除号：(a ∨̄ b)", modern: "类代数关系：a 与 b 相互排除，在所取论域中没有共同成员", desc: "上划楔号是 Ladd-Franklin 的排除号。它陈述类之间的关系；任何现代命题或模态类比都只是有限助记，不能代替形式翻译。" },
        overlap: { title: "不完全排除号：(a ∨ b)", modern: "类代数关系：排除不完全，因而在类解释中有重叠", desc: "普通或不完整的楔号是排除号的矛盾式，表达“不完全排除”。它不是普通经典命题逻辑中的析取号。" },
        universe: { title: "论域与零类：∞ 和 0", modern: "∞ 表示所取论域；0 表示零类或空类", desc: "二者在这一历史体系中首先具有类代数含义。把它们类比为现代布尔代数的顶与底，进而联想到真与假，只能作为有限的现代类比，不能概括其完整历史含义。" },
        antilogism: { title: "反三段论（现代说明）", modern: "把有效三段论改写为不一致三元组或相应的类代数形式", desc: "这里给出的是保守的现代说明，不是某一历史公式的精确转录。沈有乾1927年的论文阐释了 Ladd-Franklin 的命题形式、变换及其向反三段论框架的归约。" }
    },
    en: {
        exclusion: { title: "Exclusion sign: (a ∨̄ b)", modern: "Class-algebraic relation: a and b exclude one another and have no common member in the chosen universe", desc: "The overlined wedge is Ladd-Franklin's exclusion sign. It states a relation between classes; any modern propositional or modal analogy is only a limited mnemonic, not a formal translation." },
        overlap: { title: "Incomplete exclusion sign: (a ∨ b)", modern: "Class-algebraic relation: exclusion is incomplete, so the classes overlap", desc: "The plain or incomplete wedge is the contradictory of the exclusion sign and expresses incomplete exclusion. It is not ordinary classical propositional disjunction." },
        universe: { title: "Universe and zero class: ∞ and 0", modern: "∞ denotes the chosen universe of discourse; 0 denotes the zero or empty class", desc: "These signs primarily have a class-algebraic meaning in the historical system. Comparing them to the top and bottom of a modern Boolean algebra, and then to truth and falsity, is only a limited modern analogy, not their complete historical meaning." },
        antilogism: { title: "Antilogism (modern explanation)", modern: "A valid syllogism is transformed into an inconsistent triad or corresponding class-algebraic form", desc: "This is a conservative modern explanation, not an exact transcription of a historical formula. Eugene Shen's 1927 paper explains Ladd-Franklin's proposition forms, transformations, and their reduction to the antilogism framework." }
    }
};

let currentLang = 'zh';
let currentSymbol = 'exclusion';

function showSymbol(symbolKey) {
    currentSymbol = symbolKey;
    document.querySelectorAll('.symbol-btn').forEach((button) => {
        const isSelected = button.dataset.symbol === symbolKey;
        button.classList.toggle('selected', isSelected);
        button.setAttribute('aria-pressed', String(isSelected));
    });
    document.getElementById('detail-title').textContent = symbolData[currentLang][symbolKey].title;
    document.getElementById('detail-modern').textContent = symbolData[currentLang][symbolKey].modern;
    document.getElementById('detail-desc').textContent = symbolData[currentLang][symbolKey].desc;
}

const translations = {
    zh: {
        nav_home: "首页", nav_about: "项目简介", nav_research: "研究计划", nav_theme_3: "版块 III", nav_theme_4: "版块 IV", nav_team: "研究团队", nav_publications: "成果与资料", nav_forum: "讨论区",
        page_title: "研究版块 I：沈有乾与 Ladd-Franklin", page_subtitle: "Ladd-Franklin 的类代数、沈有乾1927年的阐释与现代重构问题",
        acc_1: "1. 研究背景：历史材料与现代重构",
        p_1_1: "现代模态逻辑的常见历史叙述会讨论 <strong>C.I. Lewis</strong>、<strong>Hugh MacColl</strong> 等人。Roy Cook 对 Ladd-Franklin 逻辑的近期研究支持一种现代模态解读，但这并不等于已经确定了她的体系与某一现代系统的形式对应。",
        p_1_2: "<strong>研究假设：</strong><a href='https://sites.google.com/view/unilog2025/k-speakers/roy-cook' target='_blank' rel='noopener noreferrer' class='ref-link'>Unilog 2025 摘要</a>和 Cook 的<a href='#ref-cook-ajl' class='ref-link'>论文</a>为重新考察 <a href='scholar.html?id=ladd-franklin' class='scholar-link'>Christine Ladd-Franklin (CLF)</a> 的关系性、类代数系统提供了依据。它是否可重构为接近系统 D 的现代体系仍是待检验问题；要建立这种关系，必须给出明确的形式翻译并逐项比较原则。",
        acc_2: "2. CLF 的逻辑：从 19 世纪符号到现代语言",
        p_2_1: "以下面板给出保守的类代数解释。原体系是关系性的类代数，不应把面板中的有限现代类比当作完整的命题逻辑翻译。",
        acc_3: "3. 沈有乾1927年的阐释与发展",
        p_3_1: "1927年，<a href='scholar.html?id=shen-youqian' class='scholar-link'>沈有乾 (Eugene Shen)</a> 发表<a href='#ref-shen-1927' class='ref-link'>论文</a>，阐释并发展 Ladd-Franklin 的记号、八种命题形式、变换方法，以及把三段论推理归约到反三段论框架的做法。该文不是系统 D 的证明，也不以捍卫几何性质为主旨。",
        p_3_2: "时间顺序是：沈有乾的论文发表于1927年；Ladd-Franklin 的<a href='#ref-lf-1928' class='ref-link'>优先权说明</a>发表于1928年，并对 W. E. Johnson 涉及“Antilogism”一词的未注明使用提出指称；Ladd-Franklin 后来引用了沈有乾。因此，沈有乾不可能是在回应尚未发生的1928年优先权争议。",
        acc_4: "4. C.I. Lewis 对 CLF 的评价与体系演变",
        p_4_1: "本项目将比较 C.I. Lewis 的<a href='#ref-lewis-1918' class='ref-link'>著作</a>对 Ladd-Franklin 的引用与两套体系的不同形式背景。现阶段不能据此断言一条从反三段论直接通向严格蕴涵或系统 D 的线性演化路径；这种关系需要文献证据和明确的形式比较。",
        acc_5: "5. 参考资料",
        symbol_exclusion: "(a ∨̄ b) [排除]", symbol_overlap: "(a ∨ b) [不完全排除/重叠]", symbol_universe: "∞ 与 0 [论域/零类]", symbol_antilogism: "反三段论",
        symbol_modern_label: "类代数解释:", symbol_desc_label: "学术解析:", footer_text: "© 2026 早期中国逻辑学家与模态逻辑项目。"
    },
    en: {
        nav_home: "Home", nav_about: "About", nav_research: "Research Plan", nav_theme_3: "Theme III", nav_theme_4: "Theme IV", nav_team: "Team", nav_publications: "Publications", nav_forum: "Forum",
        page_title: "Theme I: Eugene Shen & Ladd-Franklin", page_subtitle: "Ladd-Franklin's class algebra, Eugene Shen's 1927 exposition, and a modern reconstruction question",
        acc_1: "1. Background: Historical Evidence and Modern Reconstruction",
        p_1_1: "Standard histories of modern modal logic discuss figures including <strong>C.I. Lewis</strong> and <strong>Hugh MacColl</strong>. Roy Cook's recent work on Ladd-Franklin supports a modern modal reading, but it does not by itself establish a formal correspondence between her system and any particular modern system.",
        p_1_2: "<strong>Research hypothesis:</strong> Cook's <a href='https://sites.google.com/view/unilog2025/k-speakers/roy-cook' target='_blank' rel='noopener noreferrer' class='ref-link'>Unilog 2025 abstract</a> and <a href='#ref-cook-ajl' class='ref-link'>article</a> motivate renewed study of <a href='scholar.html?id=ladd-franklin' class='scholar-link'>Christine Ladd-Franklin's</a> relational, class-algebraic system. Whether it can be reconstructed as close to System D remains an open testable question; establishing that relation requires an explicit formal translation and a principle-by-principle comparison.",
        acc_2: "2. CLF's Logic: From 19th Century Symbols to Modern Language",
        p_2_1: "The panel gives conservative class-algebraic explanations. The original system is relational and class-algebraic; its limited modern analogies should not be read as a complete propositional translation.",
        acc_3: "3. Eugene Shen's 1927 Exposition and Development",
        p_3_1: "In 1927, <a href='scholar.html?id=shen-youqian' class='scholar-link'>Eugene Shen</a> published a <a href='#ref-shen-1927' class='ref-link'>paper</a> explaining and developing Ladd-Franklin's notation, eight proposition forms, transformations, and reduction of syllogistic reasoning to the antilogism framework. The paper does not prove System D and is not chiefly a defense of geometric properties.",
        p_3_2: "The chronology is: Shen's paper appeared in 1927; Ladd-Franklin's <a href='#ref-lf-1928' class='ref-link'>priority note</a> appeared in 1928 and alleged W. E. Johnson's unacknowledged use of the term “Antilogism”; Ladd-Franklin later cited Shen. Shen therefore was not responding to the later 1928 priority dispute.",
        acc_4: "4. C.I. Lewis's Evaluation of CLF and System Evolution",
        p_4_1: "The project will compare C.I. Lewis's references to Ladd-Franklin in <a href='#ref-lewis-1918' class='ref-link'>A Survey of Symbolic Logic</a> with the different formal settings of the two systems. The current evidence does not establish a linear development from the antilogism directly to strict implication or System D; that relation requires documentary evidence and explicit formal comparison.",
        acc_5: "5. References",
        symbol_exclusion: "(a ∨̄ b) [Exclusion]", symbol_overlap: "(a ∨ b) [Incomplete exclusion/overlap]", symbol_universe: "∞ & 0 [Universe/zero class]", symbol_antilogism: "Antilogism",
        symbol_modern_label: "Class-algebraic reading:", symbol_desc_label: "Scholarly note:", footer_text: "© 2026 Project on Early Chinese Logicians & Modal Logic."
    }
};

function initializeResearchOnePage() {
    const body = document.body;
    const content = document.getElementById('theme1-content');
    const languageControl = document.getElementById('lang-toggle');
    const symbolControls = document.getElementById('symbol-buttons');
    const detailTitle = document.getElementById('detail-title');
    const detailModern = document.getElementById('detail-modern');
    const detailDescription = document.getElementById('detail-desc');
    const symbolButtons = Array.from(document.querySelectorAll('.symbol-btn'));
    const shared = global.CNLogic;
    const hasSymbols = symbolButtons.length === 4
        && symbolButtons.every((button) => (
            button.dataset.symbol
            && symbolData.zh[button.dataset.symbol]
            && symbolData.en[button.dataset.symbol]
        ));

    if (
        !body
        || !body.classList.contains('research-1-page')
        || !content
        || !languageControl
        || !symbolControls
        || !detailTitle
        || !detailModern
        || !detailDescription
        || !hasSymbols
        || !shared
        || typeof shared.initializeAccordions !== 'function'
        || typeof shared.initializeLanguage !== 'function'
        || typeof shared.revealEnhancement !== 'function'
    ) {
        return;
    }

    try {
        symbolButtons.forEach((button) => {
            button.addEventListener('click', () => showSymbol(button.dataset.symbol));
        });

        shared.initializeLanguage({
            translations,
            htmlKeys: ['p_1_1', 'p_1_2', 'p_3_1', 'p_3_2', 'p_4_1'],
            titles: {
                zh: '沈有乾与 Ladd-Franklin | 研究详情',
                en: 'Eugene Shen and Ladd-Franklin | Research Detail'
            },
            onLanguageChange(language) {
                currentLang = language;
                symbolControls.setAttribute(
                    'aria-label',
                    language === 'zh' ? '逻辑符号' : 'Logical symbols'
                );
                showSymbol(currentSymbol);
            }
        });

        if (!shared.revealEnhancement(symbolControls)
            || !shared.revealEnhancement(languageControl)) {
            return;
        }

        shared.initializeAccordions(content, { idPrefix: 'theme1' });
    } catch (error) {
        // Static panels and the initial explanatory detail remain readable on failure.
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeResearchOnePage, { once: true });
} else {
    initializeResearchOnePage();
}
}(window));
