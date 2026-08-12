// Theme I shell: reviewed prose translations plus bounded explorer initialization.
(function (global) {
    'use strict';

const translations = {
    zh: {
        nav_home: "首页", nav_about: "项目简介", nav_research: "研究计划", nav_theme_3: "版块 III", nav_theme_4: "版块 IV", nav_team: "研究团队", nav_publications: "成果与资料", nav_forum: "讨论区",
        page_title: "研究版块 I：沈有乾与 Ladd-Franklin", page_subtitle: "Ladd-Franklin 的类代数、沈有乾1927年的阐释与现代重构问题",
        acc_1: "1. 研究背景：历史材料与现代重构",
        p_1_1: "现代模态逻辑的常见历史叙述会讨论 <strong>C.I. Lewis</strong>、<strong>Hugh MacColl</strong> 等人。Roy Cook 对 Ladd-Franklin 逻辑的近期研究支持一种现代模态解读，但这并不等于已经确定了她的体系与某一现代系统的形式对应。",
        p_1_2: "<strong>研究假设</strong>：Cook 在<a href='https://www.youtube.com/live/yDtQc8s-ARc?si=kCrOsdSbpiOI63l-'  target='_blank' rel='noopener noreferrer' class='ref-link'>Taller Feminist Approaches to Logic 2024 的演讲</a>, <a href='https://sites.google.com/view/unilog2025/k-speakers/roy-cook' target='_blank' rel='noopener noreferrer' class='ref-link'>Unilog 2025 演讲</a>和 Cook 的<a href='#ref-cook-ajl' class='ref-link'>论文</a>为重新考察 <a href='scholar.html?id=ladd-franklin' class='scholar-link'>Christine Ladd-Franklin (CLF)</a> 的关系性、类代数系统提供了依据。它是否可重构为接近系统 D 的现代体系仍是待检验问题；要建立这种关系，必须给出明确的形式翻译并逐项比较原则。",
        acc_2: "2. CLF 的逻辑：从 19 世纪符号到现代语言",
        p_2_1: "以下面板给出保守的类代数解释。原体系是关系性的类代数，不应把面板中的有限现代类比当作完整的命题逻辑翻译。",
        acc_3: "3. 沈有乾1927年的阐释与发展",
        p_3_1: "1927年，<a href='scholar.html?id=shen-youqian' class='scholar-link'>沈有乾 (Eugene Shen)</a> 发表<a href='#ref-shen-1927' class='ref-link'>论文</a>，阐释并发展 Ladd-Franklin 的记号、八种命题形式、变换方法，以及把三段论推理归约到反三段论框架的做法。该文不是系统 D 的证明，也不以捍卫几何性质为主旨。",
        p_3_2: "时间顺序是：沈有乾的论文发表于1927年；Ladd-Franklin 的<a href='#ref-lf-1928' class='ref-link'>优先权说明</a>发表于1928年，并对 W. E. Johnson 涉及“Antilogism”一词的未注明使用提出指称；Ladd-Franklin 后来引用了沈有乾。",
        acc_4: "4. C.I. Lewis 对 CLF 的评价与体系演变",
        p_4_1: "本项目将比较 C.I. Lewis 的<a href='#ref-lewis-1918' class='ref-link'>著作</a>对 Ladd-Franklin 的引用与两套体系的不同形式背景。现阶段不能据此断言一条从反三段论直接通向严格蕴涵或系统 D 的线性演化路径；这种关系需要文献证据和明确的形式比较。",
        acc_5: "5. 参考资料", footer_text: "© 2026 早期中国逻辑学家与模态逻辑项目。"
    },
    en: {
        nav_home: "Home", nav_about: "About", nav_research: "Research Plan", nav_theme_3: "Theme III", nav_theme_4: "Theme IV", nav_team: "Team", nav_publications: "Publications", nav_forum: "Forum",
        page_title: "Theme I: Eugene Shen & Ladd-Franklin", page_subtitle: "Ladd-Franklin's class algebra, Eugene Shen's 1927 exposition, and a modern reconstruction question",
        acc_1: "1. Background: Historical Evidence and Modern Reconstruction",
        p_1_1: "Standard histories of modern modal logic discuss figures including <strong>C.I. Lewis</strong> and <strong>Hugh MacColl</strong>. Roy Cook's recent work on Ladd-Franklin supports a modern modal reading, but it does not by itself establish a formal correspondence between her system and any particular modern system.",
        p_1_2: "<strong>Research hypothesis:</strong> Cook's <a href='https://www.youtube.com/live/yDtQc8s-ARc?si=kCrOsdSbpiOI63l-'  target='_blank' rel='noopener noreferrer' class='ref-link'>talk</a> and <a href='https://sites.google.com/view/unilog2025/k-speakers/roy-cook' target='_blank' rel='noopener noreferrer' class='ref-link'>Unilog 2025 abstract</a> and <a href='#ref-cook-ajl' class='ref-link'>article</a> motivate renewed study of <a href='scholar.html?id=ladd-franklin' class='scholar-link'>Christine Ladd-Franklin's</a> relational, class-algebraic system. Whether it can be reconstructed as close to System D remains an open testable question; establishing that relation requires an explicit formal translation and a principle-by-principle comparison.",
        acc_2: "2. CLF's Logic: From 19th Century Symbols to Modern Language",
        p_2_1: "The panel gives conservative class-algebraic explanations. The original system is relational and class-algebraic; its limited modern analogies should not be read as a complete propositional translation.",
        acc_3: "3. Eugene Shen's 1927 Exposition and Development",
        p_3_1: "In 1927, <a href='scholar.html?id=shen-youqian' class='scholar-link'>Eugene Shen</a> published a <a href='#ref-shen-1927' class='ref-link'>paper</a> explaining and developing Ladd-Franklin's notation, eight proposition forms, transformations, and reduction of syllogistic reasoning to the antilogism framework. The paper does not prove System D and is not chiefly a defense of geometric properties.",
        p_3_2: "The chronology is: Shen's paper appeared in 1927; Ladd-Franklin's <a href='#ref-lf-1928' class='ref-link'>priority note</a> appeared in 1928 and alleged W. E. Johnson's unacknowledged use of the term “Antilogism”; Ladd-Franklin later cited Shen. ",
        acc_4: "4. C.I. Lewis's Evaluation of CLF and System Evolution",
        p_4_1: "The project will compare C.I. Lewis's references to Ladd-Franklin in <a href='#ref-lewis-1918' class='ref-link'>A Survey of Symbolic Logic</a> with the different formal settings of the two systems. The current evidence does not establish a linear development from the antilogism directly to strict implication or System D; that relation requires documentary evidence and explicit formal comparison.",
        acc_5: "5. References", footer_text: "© 2026 Project on Early Chinese Logicians & Modal Logic."
    }
};

function initializeResearchOnePage() {
    const body = document.body;
    const content = document.getElementById('theme1-content');
    const languageControl = document.getElementById('lang-toggle');
    const explorerRoot = document.getElementById('franklin-explorer');
    const toolRoot = document.getElementById('franklin-tool');
    const shared = global.CNLogic;
    const franklin = global.FranklinExplorer;

    if (
        !body
        || !body.classList.contains('research-1-page')
        || !content
        || !languageControl
        || !explorerRoot
        || !toolRoot
        || !shared
        || !franklin
        || typeof shared.initializeAccordions !== 'function'
        || typeof shared.initializeLanguage !== 'function'
        || typeof shared.revealEnhancement !== 'function'
        || typeof franklin.createExplorer !== 'function'
    ) {
        return;
    }

    try {
        const explorer = franklin.createExplorer(toolRoot);
        shared.initializeLanguage({
            translations,
            htmlKeys: ['p_1_1', 'p_1_2', 'p_3_1', 'p_3_2', 'p_4_1'],
            titles: {
                zh: '沈有乾与 Ladd-Franklin | 研究详情',
                en: 'Eugene Shen and Ladd-Franklin | Research Detail'
            },
            onLanguageChange(language) {
                explorer.setLanguage(language);
            }
        });

        if (!shared.initializeAccordions(content)) {
            return;
        }

        if (!shared.revealEnhancement(explorerRoot)
            || !shared.revealEnhancement(languageControl)) {
            return;
        }
    } catch (error) {
        // The static tool explanation and open research panels remain readable.
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeResearchOnePage, { once: true });
} else {
    initializeResearchOnePage();
}
}(window));
