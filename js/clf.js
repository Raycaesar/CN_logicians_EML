(function (global) {
    'use strict';

const translations = {
    zh: {
        nav_back: "← 返回主页", hero_name: "克里斯蒂娜·拉德-弗兰克林", hero_title: "逻辑学家、数学家、心理学家",
        sec_bio_title: "生平简介",
        sec_bio_content: "拉德-弗兰克林毕业于瓦萨学院（Vassar College），随后在约翰斯·霍普金斯大学师从查尔斯·桑德斯·皮尔士（Charles S. Peirce）。她在1882年以逻辑代数研究完成博士学位要求，但因当时对女性的制度性排斥未获学位；约翰斯·霍普金斯大学于1926年正式授予她博士学位。",
        sec_logic_title: "核心逻辑学贡献：反三段论 (Antilogism)",
        sec_logic_content1: "拉德-弗兰克林提出了一套关系性的类代数系统，并以反三段论（不一致三元组）处理传统三段论：有效三段论可以变换为不一致三元组或相应的类代数形式。本页不以未经来源确认的现代化公式替代她的历史记号。",
        sec_logic_content2: "沈有乾（Eugene Shen）1927年的论文阐释并发展了 Ladd-Franklin 的记号、命题形式、变换与反三段论归约；它早于 Ladd-Franklin 1928年的优先权说明，不能描述为对那场后来争议的回应。本项目把该类代数与系统 D 的可能关系标为现代重构的研究假设；建立这种关系仍需明确的形式翻译与原则比较。",
        sec_other_title: "跨学科研究：色彩视觉理论",
        sec_other_content: "除了逻辑学，拉德-弗兰克林还研究心理学和视觉科学。她提出基于进化论的色彩视觉理论（Evolutionary Theory of Color Vision），试图处理亥姆霍兹（Helmholtz）与黑林（Hering）理论之间的问题。",
        sec_pub_title: "主要发表情况",
        pub_1: "<strong><a href='https://archive.org/details/studiesinlogic00gilmgoog' target='_blank' rel='noopener noreferrer'>《论逻辑代数》 (On the Algebra of Logic, 1883)</a></strong> — 收录于皮尔士主编的《逻辑研究》 (Studies in Logic)，第17–71页。",
        pub_2: "<strong>《色彩与色彩理论》 (Colour and Colour Theories, 1929)</strong> - 汇集了她在视觉心理学领域的长期研究成果。",
        pub_3: "另有关于逻辑基础与认识论的文章发表于 <em>Mind</em> 和 <em>The Journal of Philosophy, Psychology and Scientific Methods</em> 等期刊。",
        footer_text: "© 2026 早期中国逻辑学家与模态逻辑项目。"
    },
    en: {
        nav_back: "← Back to Home", hero_name: "Christine Ladd-Franklin", hero_title: "Logician, Mathematician, Psychologist",
        sec_bio_title: "Biography",
        sec_bio_content: "Ladd-Franklin graduated from Vassar College and then studied with Charles S. Peirce at Johns Hopkins University. She completed the Ph.D. requirements in 1882 with work on the algebra of logic but did not receive the degree because of the institution's exclusion of women; Johns Hopkins formally awarded it in 1926.",
        sec_logic_title: "Core Logical Contribution: The Antilogism",
        sec_logic_content1: "Ladd-Franklin developed a relational class-algebraic system and used the antilogism, or inconsistent triad, to treat traditional syllogisms: a valid syllogism can be transformed into an inconsistent triad or corresponding class-algebraic form. This page does not substitute an unsourced modernized formula for her historical notation.",
        sec_logic_content2: "Eugene Shen's 1927 paper explains and develops Ladd-Franklin's notation, proposition forms, transformations, and reductions to the antilogism framework. It predates Ladd-Franklin's 1928 priority note and cannot be described as a response to that later dispute. This project treats a possible relation between the class algebra and System D as a modern reconstruction hypothesis requiring an explicit formal translation and comparison of principles.",
        sec_other_title: "Interdisciplinary Work: Color Vision Theory",
        sec_other_content: "Beyond logic, Ladd-Franklin worked in psychology and vision science. She proposed an Evolutionary Theory of Color Vision that sought to address questions raised by the Helmholtz and Hering theories.",
        sec_pub_title: "Key Publications",
        pub_1: "<strong><a href='https://archive.org/details/studiesinlogic00gilmgoog' target='_blank' rel='noopener noreferrer'>'On the Algebra of Logic' (1883)</a></strong> — Published in <em>Studies in Logic</em>, edited by C. S. Peirce, pp. 17–71.",
        pub_2: "<strong><em>Colour and Colour Theories</em> (1929)</strong> - A compilation of her long-term research in visual psychology.",
        pub_3: "Other articles on the foundations of logic and epistemology appeared in journals including <em>Mind</em> and <em>The Journal of Philosophy, Psychology and Scientific Methods</em>.",
        footer_text: "© 2026 Project on Early Chinese Logicians & Modal Logic."
    }
};

function initializeClfPage() {
    const body = document.body;
    const control = document.getElementById('lang-toggle');
    const main = document.getElementById('main-content');
    const shared = global.CNLogic;

    if (
        !body
        || !body.classList.contains('clf-page')
        || !main
        || !control
        || !shared
        || typeof shared.initializeLanguage !== 'function'
        || typeof shared.revealEnhancement !== 'function'
    ) {
        return;
    }

    try {
        shared.initializeLanguage({
            translations,
            htmlKeys: ['pub_1', 'pub_2', 'pub_3'],
            titles: {
                zh: 'Christine Ladd-Franklin | 逻辑学家介绍',
                en: 'Christine Ladd-Franklin | Logician Profile'
            }
        });
        shared.revealEnhancement(control);
    } catch (error) {
        // The static page remains readable when an enhancement dependency fails.
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeClfPage, { once: true });
} else {
    initializeClfPage();
}
}(window));
