/* Reviewed Stage 1 scholar records; keep content changes separately scoped. */
(function (global) {
    'use strict';

    const scholarsData = {
        "shen-yuting": {
            images: [
    "portraits/shen-yuting/shen1.jpg",
    "portraits/shen-yuting/shen2.png"
        ],
            zh: {
                name: "沈有鼎 (Shen Yuting)", dates: "1908 – 1989", title: "逻辑学家、哲学家",
                bio_title: "生平简介", bio_content: "沈有鼎是中国现代逻辑学家、哲学家，1929–1931年间曾在哈佛大学学习，后来又在德国接触现象学。本档案在现阶段只陈述与已审定来源记录相关的经历和逻辑工作。",
                logic_title: "Lewis 系统中的公理可推导关系", logic_content: "在相关的 Lewis 基础系统中，尤其按本项目采用的系统 B 重构，C10 与 C12 可以推出 C11；C11 也分别推出 C10 与 C12。《Symbolic Logic》附录二把 C10 + C12 → C11 这一方向归功于 Y. T. Shen，但没有把反向可推导关系归功于他。现代的“4、B、5”称呼只能在明确历史编号 C10、C12、C11 与基础系统之后作为助记。",
                pub_title: "书目线索（状态待核）", pubs: ["《论表达式》（准确版本与书目信息待核）。", "“沈有鼎悖论”（对应出版记录待核）。", "初基演算系统（对应出版记录待核）。", "晚年模态逻辑手稿（未刊；馆藏与使用权限待核）。"]
            },
            en: {
                name: "Shen Yuting", dates: "1908 – 1989", title: "Logician, Philosopher",
                bio_title: "Biography", bio_content: "Shen Yuting was a modern Chinese logician and philosopher who studied at Harvard from 1929 to 1931 and later encountered phenomenology in Germany. At this stage, the profile limits itself to biographical and logical claims supported by the reviewed source record.",
                logic_title: "Derivability Relations in Lewis's Systems", logic_content: "Over the relevant Lewis base—especially System B in the reconstruction used here—C10 and C12 derive C11, while C11 separately yields C10 and C12. Appendix II of Symbolic Logic credits Y. T. Shen with the C10 + C12 → C11 direction, but does not attribute the reverse derivability to him. The modern labels “4,” “B,” and “5” are only mnemonics after the historical C10, C12, and C11 designations and the base system have been made explicit.",
                pub_title: "Bibliographic Leads (Status Unverified)", pubs: ["On Expressions (exact edition and bibliographic record to be verified).", "“Shen Yuting's paradox” (corresponding publication record to be verified).", "Elementary calculus system (corresponding publication record to be verified).", "Late modal-logic manuscripts (unpublished; holding and access status to be verified)."]
            }
        },
        "shen-youqian": {
            images: [
    "portraits/shen-youqian/eugene1.jpg",
    "portraits/shen-youqian/eugene2.jpg",

        ],
            zh: {
                name: "沈有乾 (Eugene Shen)", dates: "1900 – 1996", title: "逻辑学家、心理学家",
                bio_title: "生平简介", bio_content: "沈有乾（Eugene Shen）从事心理学与逻辑学研究；其1927年的英文论文是本档案讨论早期代数逻辑国际交流的主要文献依据。",
                logic_title: "1927年对 Ladd-Franklin 逻辑的阐释", logic_content: "沈有乾1927年的论文阐释并发展了 Ladd-Franklin 的记号、八种命题形式、变换，以及把三段论推理归约到反三段论框架的方式。该文早于 Ladd-Franklin 1928年的优先权说明；Ladd-Franklin 后来引用了沈有乾，因此他不是在回应尚未发生的争议。把这项工作与系统 D 联系起来只能作为现代重构的研究假设，仍需明确的形式翻译与原则比较。",
                pub_title: "已核出版物与书目线索", pubs: ["Shen, E. (1927). “The Ladd-Franklin Formula in Logic: The Antilogism.” Mind 36(141), 54–60.", "其他逻辑代数与心理学文献：准确书目与出版状态待核。"]
            },
            en: {
                name: "Eugene Shen (Shen Youqian)", dates: "1900 – 1996", title: "Logician, Psychologist",
                bio_title: "Biography", bio_content: "Eugene Shen worked in psychology and logic. His 1927 English-language paper is the principal reviewed source used here to discuss his participation in the international exchange surrounding algebraic logic.",
                logic_title: "The 1927 Exposition of Ladd-Franklin's Logic", logic_content: "Shen's 1927 paper explains and develops Ladd-Franklin's notation, eight proposition forms, transformations, and the reduction of syllogistic reasoning to the antilogism framework. It predates Ladd-Franklin's 1928 priority note, and she later cited Shen; he therefore was not responding to a dispute that had not yet occurred. Connecting this work to System D remains a modern reconstruction hypothesis requiring an explicit formal translation and comparison of principles.",
                pub_title: "Verified Publication and Bibliographic Leads", pubs: ["Shen, E. (1927). “The Ladd-Franklin Formula in Logic: The Antilogism.” Mind 36(141), 54–60.", "Other work in the algebra of logic and psychology: exact bibliography and publication status to be verified."]
            }
        },
        "tang-zaozhen": {
            images: [
    "portraits/tang-zaozhen/tang1.jpg",
    "portraits/tang-zaozhen/tang2.jpg"
        ],
            zh: {
                name: "湯璪真 / 汤璪真（Tang Zaozhen；历史署名 Tang Tsao-Chen）", dates: "1898 – 1951", title: "数学家、逻辑学家",
                bio_title: "生平简介", bio_content: "湯璪真（简体：汤璪真；规范拼音 Tang Zaozhen）以 Tang Tsao-Chen 署名发表英文数学与逻辑论文。本档案保留现有网址标识 tang-zaozhen 以维持兼容。",
                logic_title: "1936年悖论研究与1938年早期拓扑解释", logic_content: "汤璪真1936年发表关于 Lewis 严格蕴涵悖论的论文，1938年另文给出 Lewis 严格蕴涵演算的一种早期布尔代数/几何或拓扑解释，并导出若干 Lewis 原则。Baylis 1939年的同期评论指出反向论证没有建立；现有证据因而不足以把该结构称为恰好对 S2 健全且完备的语义，其确切系统范围仍需限定。该工作可称为早期或开创性的1938年拓扑解释，早于 McKinsey–Tarski 1944年的处理；由于 Tarski 在1938年也有相关工作，不能据此主张汤璪真无条件优先于 Tarski。现代已发表研究把汤璪真列入早期贡献者，而不是依赖未经记录的个人“确认”。",
                pub_title: "已核出版物", pubs: ["Tang Tsao-Chen. (1936). “A Paradox of Lewis's Strict Implication.” Bulletin of the American Mathematical Society 42, 707–709. DOI: 10.1090/S0002-9904-1936-06406-2.", "Tang Tsao-Chen. (1938). “Algebraic Postulates and a Geometric Interpretation for the Lewis Calculus of Strict Implication.” Bulletin of the American Mathematical Society 44(10), 737–744. DOI: 10.1090/S0002-9904-1938-06860-7."]
            },
            en: {
                name: "Tang Tsao-Chen (Tang Zaozhen; 湯璪真 / 汤璪真)", dates: "1898 – 1951", title: "Mathematician, Logician",
                bio_title: "Biography", bio_content: "Tang Zaozhen (traditional Chinese: 湯璪真; simplified: 汤璪真) published English-language work under the historical byline Tang Tsao-Chen. The existing route identifier tang-zaozhen is retained for compatibility.",
                logic_title: "The 1936 Paradox Paper and the Early 1938 Topological Interpretation", logic_content: "Tang published on a paradox of Lewis's strict implication in 1936 and, in a separate 1938 paper, supplied an early Boolean-algebraic and geometric or topological interpretation of Lewis's strict-implication calculus, deriving important Lewis principles. Baylis's 1939 contemporary review noted that the converse direction was not established; the reviewed evidence therefore does not show an exact sound-and-complete semantics for S2, and the construction's precise system-theoretic scope requires qualification. It may be described as an early or pioneering 1938 topological interpretation, prior to the McKinsey–Tarski treatment of 1944; because Tarski also had relevant work in 1938, this is not an unqualified priority claim over Tarski. Published modern scholarship places Tang among the early contributors without relying on an undocumented personal “confirmation.”",
                pub_title: "Verified Publications", pubs: ["Tang Tsao-Chen. (1936). “A Paradox of Lewis's Strict Implication.” Bulletin of the American Mathematical Society 42, 707–709. DOI: 10.1090/S0002-9904-1936-06406-2.", "Tang Tsao-Chen. (1938). “Algebraic Postulates and a Geometric Interpretation for the Lewis Calculus of Strict Implication.” Bulletin of the American Mathematical Society 44(10), 737–744. DOI: 10.1090/S0002-9904-1938-06860-7."]
            }
        },
        "jin-yuelin": {
            images: [
    "portraits/jin-yuelin/jin1.jpg",
    "portraits/jin-yuelin/jin2.jpg"
        ],
            zh: {
                name: "金岳霖 (Jin Yuelin)", dates: "1895 – 1984", title: "哲学家、逻辑学家",
                bio_title: "生平简介", bio_content: "金岳霖创办清华大学哲学系，并持续研究和讲授当代逻辑。现有文献支持把他描述为中国现代逻辑制度建设与知识传播中的一个重要节点，而不是由单一个人造成模态逻辑在中国传播的因果叙述。",
                logic_title: "制度角色、文献传播与解释性问题", logic_content: "经审阅的1935年教学文本明确提到 Ladd-Franklin 与沈有乾，金岳霖的其他工作也显示他关注 C. I. Lewis；《论“所以”》讨论了 Lewis Carroll 的推理回归。把这些材料进一步解释为关于逻辑规范性、实在论或反心理主义的系统立场，属于需要论证的解释性论题；“建构主义”在未说明其证明论、认识论或社会意义之前仍是开放问题。",
                pub_title: "著作与来源说明", pubs: ["《逻辑》：本页涉及1935年教学文本；应与后来的商业版本区分。", "《论“所以”》：讨论 Lewis Carroll 的推理回归；已有2017年英文翻译与讨论。", "《知识论》与《论道》：保留为著作线索，准确版本与页码待后续书目工作补充。"]
            },
            en: {
                name: "Jin Yuelin", dates: "1895 – 1984", title: "Philosopher, Logician",
                bio_title: "Biography", bio_content: "Jin Yuelin founded Tsinghua University's Philosophy Department and maintained sustained engagement with the study and teaching of contemporary logic. The reviewed record supports describing him as an important institutional and intellectual transmission node in modern Chinese logic, not a single-person causal account of modal logic's circulation in China.",
                logic_title: "Institutional Role, Textual Transmission, and Interpretive Questions", logic_content: "The reviewed 1935 teaching text explicitly names Ladd-Franklin and Eugene Shen, while other work documents Jin's attention to C. I. Lewis; “On ‘Therefore’” addresses Lewis Carroll's regress. Reading these materials as a systematic position on logical normativity, realism, or anti-psychologism is an interpretive thesis that requires argument. “Constructivism” remains an open question until its proof-theoretic, epistemic, or social sense is defined.",
                pub_title: "Works and Source Notes", pubs: ["Logic (逻辑): this profile concerns the 1935 teaching text, which should be distinguished from later commercial editions.", "“On ‘Therefore’”: discusses Lewis Carroll's regress; an English translation and discussion appeared in 2017.", "Knowledge Theory (知识论) and On the Tao (论道): retained as bibliographic leads; exact editions and pages await later bibliography work."]
            }
        },
        "ladd-franklin": {
            images: ["portraits/ladd-franklin/clf1.jpg",
    "portraits/ladd-franklin/clf2.jpg",],
            zh: {
                name: "克里斯蒂娜·拉德-弗兰克林 (C. Ladd-Franklin)", dates: "1847 – 1930", title: "逻辑学家、数学家",
                bio_title: "生平简介", bio_content: "拉德-弗兰克林在约翰斯·霍普金斯大学师从查尔斯·S·皮尔士（Charles S. Peirce）。她在1882年完成博士学位要求，但因当时对女性的制度性排斥未获学位；约翰斯·霍普金斯大学于1926年正式授予她博士学位。",
                logic_title: "反三段论 (Antilogism) 与现代重构问题", logic_content: "Ladd-Franklin 的关系性类代数把有效三段论变换为不一致三元组或相应的类代数形式。近期研究支持考察它的现代模态读法；它是否可形式重构为接近系统 D 的体系仍是研究假设，必须通过明确翻译与原则比较才能建立。沈有乾1927年的论文阐释了该记号、命题形式、变换与归约，而不是在1928年优先权争议中进行辩护。她还提出了进化论色彩视觉理论。",
                pub_title: "已核出版物", pubs: ["Ladd-Franklin, C. (1883). “On the Algebra of Logic.” In Studies in Logic, pp. 17–71.", "Ladd-Franklin, C. (1928). “The Antilogism.” Mind 37(148), 532–534.", "Colour and Colour Theories (1929)."]
            },
            en: {
                name: "Christine Ladd-Franklin", dates: "1847 – 1930", title: "Logician, Mathematician",
                bio_title: "Biography", bio_content: "Ladd-Franklin studied with Charles S. Peirce at Johns Hopkins University. She completed the Ph.D. requirements in 1882 but did not receive the degree because of the institution's exclusion of women; Johns Hopkins formally awarded it in 1926.",
                logic_title: "The Antilogism and a Modern Reconstruction Question", logic_content: "Ladd-Franklin's relational class algebra transforms valid syllogisms into inconsistent triads or corresponding class-algebraic forms. Recent scholarship supports investigating a modern modal reading; whether the system can be formally reconstructed as close to System D remains a research hypothesis requiring an explicit translation and comparison of principles. Eugene Shen's 1927 paper explains its notation, proposition forms, transformations, and reductions rather than defending it in the later 1928 priority dispute. She also developed an evolutionary theory of color vision.",
                pub_title: "Verified Publications", pubs: ["Ladd-Franklin, C. (1883). “On the Algebra of Logic.” In Studies in Logic, pp. 17–71.", "Ladd-Franklin, C. (1928). “The Antilogism.” Mind 37(148), 532–534.", "Colour and Colour Theories (1929)."]
            }
        }
    };

    global.CNLogicScholars = Object.freeze(scholarsData);
}(window));
