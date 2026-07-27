/* Theme IV translations and shared lifecycle initialization. */
(function (global) {
    'use strict';

    const translations = {
        zh: {
            nav_home: '首页',
            nav_research: '研究计划',
            nav_theme_1: '版块 I',
            nav_theme_2: '版块 II',
            nav_theme_3: '版块 III',
            nav_theme_4: '版块 IV',
            nav_forum: '讨论区',
            page_title: '研究版块 IV：金岳霖《逻辑》中的 Ladd-Franklin 与沈有乾',
            page_subtitle: '版本、文本位置、八种命题形式，以及“教材中出现”与“因果影响”之间的界限',
            authority_title: '页面权威、版本与核验状态',
            status_legend: '<strong>证据标记：</strong>本页区分原始文本事实、文本解释、现代比较、二手哲学解释与开放问题。一个姓名在教材中出现，不自动构成师承、赞同或因果影响。',
            authority_1935: '公开书目与扫描记录保存了一部<strong>国立清华大学1935年讲义本</strong>，分为四部、各自分页。下述段落已在第一部印刷页11–12的页图中直接核验。<a class="ref-link" href="#ref-jin-1935">[P1, 11–12]</a> <a class="ref-link" href="#ref-cinii-1935">[S5]</a>',
            authority_1937: '<strong>商务印书馆1937年第三版</strong>共362页；同一段落已在印刷页14的页图中直接核验。<a class="ref-link" href="#ref-jin-1937">[P2, 14]</a> <a class="ref-link" href="#ref-google-1937">[S6]</a>',
            authority_verification: '<strong>版本核验：</strong>1935年页11–12与1937年页14中的姓名、八项次序和评价语句实质相同，差别在分页与版面。本页称下表为“页图核验的规范转录”，不是影印摹写；这项局部校勘也不等于全书版本关系已经解决。',
            architecture_title: '《逻辑》的四部结构',
            architecture_intro: '1935年与1937年版本都把全书组织为四部。这一记载在两版中都属于第一部，而不是第三部所介绍的逻辑系统；这种位置差异限制了可以作出的学说推断。<a class="ref-link" href="#ref-jin-1935">[P1, 11–12]</a> <a class="ref-link" href="#ref-jin-1937">[P2, 14]</a>',
            architecture_1: '<strong>第一部：</strong>传统的演绎逻辑',
            architecture_2: '<strong>第二部：</strong>对于传统逻辑的批评',
            architecture_3: '<strong>第三部：</strong>介绍一逻辑系统',
            architecture_4: '<strong>第四部：</strong>关于逻辑系统之种种',
            acc_1: '1. 1935与1937年版本：两个人名与一项共同归属',
            kind_primary: '原始文本事实；原文姓名与现代辨识形式分开。',
            occurrence_ladd: '1935年页11与1937年页14的原文姓名都是 <strong lang="zh-Hant">賴德弗蘭克林（Ladd-Franklin）</strong>。本页保留这一历史译名，不用现代中文译名覆盖它。<a class="ref-link" href="#ref-jin-1935">[P1, 11]</a> <a class="ref-link" href="#ref-jin-1937">[P2, 14]</a>',
            occurrence_shen: '两版同一句的另一姓名都是 <strong lang="zh-Hant">沈有乾先生</strong>。英文页面用 <strong>Shen Youqian (Eugene Shen)</strong> 帮助辨识，但金文该处没有印出这一英文名。<a class="ref-link" href="#ref-jin-1935">[P1, 11]</a> <a class="ref-link" href="#ref-jin-1937">[P2, 14]</a> <a class="ref-link" href="#ref-shen-1927">[P4]</a>',
            occurrence_relation: '金岳霖把<strong>赞成以下八种命题形式</strong>共同归于二人；这一措辞在两版页图中一致。这是“共同归属”证据：它比书目中只列姓名更实质，却仍不是完整体系的赞同声明。<a class="ref-link" href="#ref-jin-1935">[P1, 11]</a> <a class="ref-link" href="#ref-jin-1937">[P2, 14]</a>',
            occurrence_context: '两版中该项都标作 <code>e.</code>：前一项讨论 W. E. Johnson 对 A、E、I、O 的处理，后一节转入“直接推论中之对待关系”。因此，这里的论题是命题形式的分类及其关系。<a class="ref-link" href="#ref-jin-1935">[P1, 11–12]</a> <a class="ref-link" href="#ref-jin-1937">[P2, 14]</a>',
            transcription_label: '短引文 · 1935年页11–12／1937年页14 · 页图核验的繁体规范转录',
            site_translation_label: '本站英译：',
            acc_2: '2. 八种命题形式：原文转录与本站英译',
            kind_transcription: '原版繁体的规范转录；英文均为本站翻译，不是已出版译本。',
            forms_intro: '下表按两版页图中相同的次序保留八项。<code>S</code> 与 <code>P</code> 是原段落沿用的项字母；英文栏只帮助理解，不把这些类命题改写成现代命题逻辑。<a class="ref-link" href="#ref-jin-1935">[P1, 11]</a> <a class="ref-link" href="#ref-jin-1937">[P2, 14]</a>',
            forms_caption: '1935／1937年两版相同的八种形式（原文与本站英译）',
            forms_number: '序号',
            forms_original: '两版原文',
            forms_translation: '本站英译',
            form_1: 'No S is P.',
            form_2: 'Every non-S is P.',
            form_3: 'No non-S is P.',
            form_4: 'Every S is P.',
            form_5: 'Not every non-S is P.',
            form_6: 'Some S is P.',
            form_7: 'Not every S is P.',
            form_8: 'Something outside S is P.',
            forms_caution: '<strong>翻译限制：</strong>第5、7、8项保留原句的量化表面形式。两版文字虽已校对一致，单凭这些中文句式仍不足以指定唯一的现代语义分析，故本页不强加一种符号化。',
            acc_3: '3. 金岳霖在这里评价了什么',
            kind_textual: '原文中的局部评价，不扩大为整个体系的认同。',
            evaluation: '在“以质量为标准”的范围内，金岳霖认为这八种命题的意义比先前形式更精确、范围更广，同时彼此关系也更复杂。这一评价在1935年页11–12与1937年页14实质相同。它表明金不只是列出姓名，而是在比较命题分类；评价对象仍是<strong>这八种形式</strong>。<a class="ref-link" href="#ref-jin-1935">[P1, 11–12]</a> <a class="ref-link" href="#ref-jin-1937">[P2, 14]</a>',
            evaluation_boundary_title: '这项评价不能自动升级为',
            evaluation_boundary_1: '对 Ladd-Franklin 全部类代数的赞同；',
            evaluation_boundary_2: '对沈有乾1927年每一项论证的认可；',
            evaluation_boundary_3: '以 Ladd-Franklin 体系作为《逻辑》第三部的基础；',
            evaluation_boundary_4: '师承、通信或直接传授关系。',
            acc_4: '4. 反三段论：可以比较，但不能归入原段',
            kind_comparison: '原段的文本边界，加上另有来源的现代比较。',
            antilogism_absence: '两版经页图核验的这段文字都没有印出“反三段论”或 <code>antilogism</code>，没有展示 Ladd-Franklin 的排斥号，也没有列出不一致三项组定理。这个否定只针对该段，不声称已经排除全书所有版本中的每一处相关讨论。<a class="ref-link" href="#ref-jin-1935">[P1, 11–12]</a> <a class="ref-link" href="#ref-jin-1937">[P2, 14]</a>',
            shen_context: '沈有乾1927年论文的正式题名确为 “The Ladd-Franklin Formula in Logic: The Antilogism”。题名提供了相关历史背景，但金岳霖这一段没有引用论文题名，所以不能仅凭两个姓名断定金直接依赖该文。<a class="ref-link" href="#ref-shen-1927">[P4, 54–60]</a>',
            cook_comparison: 'Roy T. Cook 的现代重构说明，八种类命题形式确实是理解 Ladd-Franklin 扩展三段论处理的重要部分。这里它只用于解释“为何八种形式值得注意”，不用于替金岳霖补写反三段论公式或完整体系。<a class="ref-link" href="#ref-cook-2025">[S3, 367–368, 375–376]</a>',
            acc_5: '5. 教学、制度与传播：一个节点，不是一条单线',
            kind_institutional: '二手制度史与原始教材证据的受限综合。',
            institution_collective: 'Vrhovski 的同行评议研究与清华大学的机构性介绍把1926–1945年的发展写成金岳霖、张申府、沈有鼎、王宪钧等多人参与的集体历史。金岳霖是其中的重要制度与课程节点，而不是唯一因果源头。<a class="ref-link" href="#ref-vrhovski-2021">[S1]</a> <a class="ref-link" href="#ref-tsinghua-summary">[S2]</a>',
            institution_teaching: '这些资料记录金岳霖讲授基础与高级现代逻辑，《数学原理》在课程中占有重要位置，并把其逻辑导论讲义与1935年《逻辑》的出版联系起来。1935年页11–12的页图于是直接证明“相关姓名和分类进入教材”。<a class="ref-link" href="#ref-vrhovski-2021">[S1]</a> <a class="ref-link" href="#ref-tsinghua-summary">[S2]</a> <a class="ref-link" href="#ref-jin-1935">[P1, 11–12]</a>',
            institution_limit: '但这一出现不能自行证明 Ladd-Franklin → 沈有乾 → 金岳霖的直接传递链，也不能证明私人接触、指定阅读或后来接受。教材中的出现、课程中的使用、个人接触与因果影响必须分别举证。',
            acc_6: '6. 后期文本与哲学解释为何必须分开',
            kind_later: '后期原文、二手解释与1935／1937年教材段落分层处理。',
            later_therefore: '金岳霖1960年的《论“所以”》在已出版英译中讨论 Lewis Carroll 的回归，并区分蕴涵、实际推论和“所以”的问题；其论证同时具有鲜明的时代政治语境。它说明金后来直接处理 Carroll 问题，却不能无论证地回读为1935／1937年段落的稳定立场。<a class="ref-link" href="#ref-therefore-2017">[P3a]</a> <a class="ref-link" href="#ref-therefore-2018">[P3b, 35–39]</a>',
            later_realism: '陈波把金岳霖更广泛的真理论解释为与 Russell 相近而又有自身发展的实在论／客观性立场。这是署名明确的二手哲学解释；它不是这段文字对 Ladd-Franklin 或沈有乾所作的明言。<a class="ref-link" href="#ref-chen-2021">[S4, 43–78]</a>',
            later_normativity: '这段文字关于“精确、范围、关系”的局部标准，尚不足以建立一种一般性的逻辑规范性理论，也不足以把金岳霖无条件称为反心理主义者。相关主张需要说明规范作用于命题、推论行为、证明还是系统，并提供分期文本。',
            later_constructivism: '同样，本页不把金岳霖称为“建构主义者”。证明论、认识论、事实理论与社会意义中的“建构”并非同一概念；现有材料没有为其中任何一种给出足够精确定义和页级论证。',
            acc_7: '7. 研究意义与开放问题',
            kind_open: '受证据约束的综合判断与开放问题。',
            significance: '这段文字的意义在于它提供了一条很小却可定位、可跨版校勘的传输证据：最迟在1935年，金岳霖已在命题形式的教材讨论中同时写出 Ladd-Franklin 与沈有乾，并对相关八种形式作局部评价；1937年第三版保留了该段。它没有给出完整影响链，却把进一步研究从笼统的“介绍西方逻辑”推进到可核验的姓名、页码、分类对象与关系类型。',
            open_title: '仍待回答',
            open_1: '1961年版是否保留该段，以及其准确页码和文字异同；',
            open_2: '1936年商务印书馆本与1937年第三版之间的版本关系；',
            open_3: '金岳霖是否通过沈有乾1927年论文、其他二手材料或直接接触获知这八种形式；',
            open_4: '全书是否在其他位置明确讨论反三段论、排斥号或 Ladd-Franklin 的完整体系；',
            open_5: '能否由课程大纲、学生笔记、书信或引用史重建实际接受路径；',
            open_6: '怎样按时期区分金岳霖关于逻辑系统、推论行为、客观性与规范性的立场。',
            references_title: '8. 原始文本、版本记录与研究文献',
            references_primary: '原始文本与版本',
            references_secondary: '研究、机构与书目记录',
            footer_text: '© 2026 早期中国逻辑学家与模态逻辑项目。'
        },
        en: {
            nav_home: 'Home',
            nav_research: 'Research Plan',
            nav_theme_1: 'Theme I',
            nav_theme_2: 'Theme II',
            nav_theme_3: 'Theme III',
            nav_theme_4: 'Theme IV',
            nav_forum: 'Forum',
            page_title: "Theme IV: Ladd-Franklin and Shen Youqian in Jin Yuelin's Logic",
            page_subtitle: 'Editions, textual location, eight proposition forms, and the boundary between curricular presence and causal influence',
            authority_title: 'Page authority, editions, and verification status',
            status_legend: '<strong>Evidence markers:</strong> This page distinguishes primary-text facts, textual interpretations, modern comparisons, secondary philosophical interpretations, and open questions. A name appearing in a textbook does not by itself establish discipleship, endorsement, or causal influence.',
            authority_1935: "Public catalogue and scan records preserve a <strong>1935 National Tsinghua University lecture edition</strong> of Jin Yuelin's <em>Logic</em>, divided into four separately paginated parts. The passage below was directly checked in the page images at Part One, printed pp. 11–12. <a class=\"ref-link\" href=\"#ref-jin-1935\">[P1, 11–12]</a> <a class=\"ref-link\" href=\"#ref-cinii-1935\">[S5]</a>",
            authority_1937: 'The <strong>1937 third edition from the Commercial Press</strong> comprises 362 pages. The same passage was directly checked in the page image at printed p. 14. <a class="ref-link" href="#ref-jin-1937">[P2, 14]</a> <a class="ref-link" href="#ref-google-1937">[S6]</a>',
            authority_verification: '<strong>Edition verification:</strong> The names, order of all eight items, and evaluative sentence agree substantively on 1935 pp. 11–12 and 1937 p. 14; pagination and layout differ. The table is therefore a “page-image-verified normalized transcription,” not a facsimile. This bounded collation does not settle the edition history of the whole book.',
            architecture_title: 'The four-part architecture of Logic',
            architecture_intro: 'Both the 1935 and 1937 editions organize the book into four parts. In each edition this occurrence belongs to Part One, not to the logical system introduced in Part Three. That difference in location constrains doctrinal inferences. <a class="ref-link" href="#ref-jin-1935">[P1, 11–12]</a> <a class="ref-link" href="#ref-jin-1937">[P2, 14]</a>',
            architecture_1: '<strong>Part One:</strong> Traditional deductive logic',
            architecture_2: '<strong>Part Two:</strong> Criticism of traditional logic',
            architecture_3: '<strong>Part Three:</strong> Introduction of a logical system',
            architecture_4: '<strong>Part Four:</strong> Questions concerning logical systems',
            acc_1: '1. The 1935 and 1937 editions: Two names and one joint attribution',
            kind_primary: 'Primary-text facts; source name forms are separated from modern identification aids.',
            occurrence_ladd: 'The source name on 1935 p. 11 and 1937 p. 14 is <strong lang="zh-Hant">賴德弗蘭克林（Ladd-Franklin）</strong> in both editions. This page preserves that historical Chinese rendering instead of replacing it with a modern translation. <a class="ref-link" href="#ref-jin-1935">[P1, 11]</a> <a class="ref-link" href="#ref-jin-1937">[P2, 14]</a>',
            occurrence_shen: 'The other name in the same sentence is <strong lang="zh-Hant">沈有乾先生</strong> in both editions. The English page adds <strong>Shen Youqian (Eugene Shen)</strong> as an identification aid, but Jin does not print that English name here. <a class="ref-link" href="#ref-jin-1935">[P1, 11]</a> <a class="ref-link" href="#ref-jin-1937">[P2, 14]</a> <a class="ref-link" href="#ref-shen-1927">[P4]</a>',
            occurrence_relation: 'Jin <strong>jointly attributes approval of the following eight proposition forms</strong> to the two figures; the wording agrees in the two page images. This is evidence of a joint attribution: more substantive than a bare bibliographic name, but still not an endorsement of a complete system. <a class="ref-link" href="#ref-jin-1935">[P1, 11]</a> <a class="ref-link" href="#ref-jin-1937">[P2, 14]</a>',
            occurrence_context: 'In both editions the item is marked <code>e.</code>. Item <code>d.</code> discusses W. E. Johnson’s treatment of A, E, I, and O; the following section turns to opposition in immediate inference. The local subject is therefore the classification and interrelation of proposition forms. <a class="ref-link" href="#ref-jin-1935">[P1, 11–12]</a> <a class="ref-link" href="#ref-jin-1937">[P2, 14]</a>',
            transcription_label: 'Short quotation · 1935 pp. 11–12 / 1937 p. 14 · page-image-verified normalized traditional-character transcription',
            site_translation_label: 'Site translation:',
            acc_2: '2. Eight proposition forms: Source transcription and site translations',
            kind_transcription: 'Normalized transcription of the traditional-character source; all English renderings are site translations, not a published translation.',
            forms_intro: 'The table retains all eight items in the order shared by the two page images. <code>S</code> and <code>P</code> are the term letters used in the passage. The English column aids reading without recasting these class propositions as modern propositional logic. <a class="ref-link" href="#ref-jin-1935">[P1, 11]</a> <a class="ref-link" href="#ref-jin-1937">[P2, 14]</a>',
            forms_caption: 'The same eight forms in the 1935 and 1937 editions (source and site translations)',
            forms_number: 'No.',
            forms_original: 'Both sources',
            forms_translation: 'Site translation',
            form_1: 'No S is P.',
            form_2: 'Every non-S is P.',
            form_3: 'No non-S is P.',
            form_4: 'Every S is P.',
            form_5: 'Not every non-S is P.',
            form_6: 'Some S is P.',
            form_7: 'Not every S is P.',
            form_8: 'Something outside S is P.',
            forms_caution: '<strong>Translation limit:</strong> Items 5, 7, and 8 retain the surface quantificational form of the source. Although the wording agrees across the two editions, these Chinese forms alone do not determine a unique modern semantic analysis, so this page does not impose one symbolic formalization.',
            acc_3: '3. What Jin evaluates here',
            kind_textual: 'A local assessment in the primary text, not endorsement of an entire system.',
            evaluation: 'Within a classification by quality and quantity, Jin says that the meanings of the eight propositions are more exact than the earlier forms, broader in range, and correspondingly more complex in their mutual relations. The evaluation agrees substantively on 1935 pp. 11–12 and 1937 p. 14. He is doing more than listing names: he is comparing classifications. The object of evaluation remains <strong>these eight forms</strong>. <a class="ref-link" href="#ref-jin-1935">[P1, 11–12]</a> <a class="ref-link" href="#ref-jin-1937">[P2, 14]</a>',
            evaluation_boundary_title: 'This assessment does not automatically become',
            evaluation_boundary_1: "endorsement of Ladd-Franklin's entire class algebra;",
            evaluation_boundary_2: "acceptance of every argument in Shen's 1927 paper;",
            evaluation_boundary_3: "a claim that Ladd-Franklin's system grounds Part Three of Logic;",
            evaluation_boundary_4: 'a relation of discipleship, correspondence, or direct instruction.',
            acc_4: '4. The antilogism: A valid comparison, not content of this paragraph',
            kind_comparison: 'The textual boundary of Jin’s paragraph plus a separately sourced modern comparison.',
            antilogism_absence: 'The page-image-verified paragraph in both editions does not print `反三段論` or <code>antilogism</code>, display Ladd-Franklin’s exclusion sign, or state an inconsistent-triad theorem. This negative finding is bounded to the paragraph; it does not claim to have excluded every related discussion in every edition of the book. <a class="ref-link" href="#ref-jin-1935">[P1, 11–12]</a> <a class="ref-link" href="#ref-jin-1937">[P2, 14]</a>',
            shen_context: 'Shen’s 1927 article is indeed titled “The Ladd-Franklin Formula in Logic: The Antilogism.” That title supplies relevant historical context, but Jin does not cite it by title in this paragraph. The two names alone therefore do not prove direct dependence on the article. <a class="ref-link" href="#ref-shen-1927">[P4, 54–60]</a>',
            cook_comparison: "Roy T. Cook's modern reconstruction confirms that eight categorical forms are important to understanding Ladd-Franklin's expanded treatment of syllogisms. Here it explains why the eight forms matter; it does not supply an antilogism formula or complete system on Jin's behalf. <a class=\"ref-link\" href=\"#ref-cook-2025\">[S3, 367–368, 375–376]</a>",
            acc_5: '5. Teaching, institution, and transmission: A node, not a single line',
            kind_institutional: 'A bounded synthesis of secondary institutional history and primary textbook evidence.',
            institution_collective: 'Vrhovski’s peer-reviewed study and Tsinghua University’s institutional account present the developments of 1926–1945 as a collective history involving Jin Yuelin, Zhang Shenfu, Shen Youding, Wang Xianjun, and others. Jin was an important institutional and curricular node, not the sole causal origin. <a class="ref-link" href="#ref-vrhovski-2021">[S1]</a> <a class="ref-link" href="#ref-tsinghua-summary">[S2]</a>',
            institution_teaching: 'These sources document Jin’s foundational and advanced teaching in modern logic, the prominence of <em>Principia Mathematica</em> in the curriculum, and the connection between his introductory logic notes and the publication of <em>Logic</em> in 1935. The page images at 1935 pp. 11–12 therefore directly document that the names and classification entered his textbook. <a class="ref-link" href="#ref-vrhovski-2021">[S1]</a> <a class="ref-link" href="#ref-tsinghua-summary">[S2]</a> <a class="ref-link" href="#ref-jin-1935">[P1, 11–12]</a>',
            institution_limit: 'That appearance does not by itself prove a direct Ladd-Franklin → Shen Youqian → Jin Yuelin transmission chain, private contact, assigned reading, or later reception. Textbook presence, curricular use, personal contact, and causal influence require separate evidence.',
            acc_6: '6. Why later texts and philosophical interpretations must remain separate',
            kind_later: 'Later primary text, secondary interpretation, and the 1935/1937 textbook paragraph are kept on distinct levels.',
            later_therefore: 'In the published English translation, Jin’s 1960 “On ‘Therefore’” discusses Lewis Carroll’s regress and distinguishes questions about implication, actual inference, and “therefore”; its argument also bears the marked political language of its period. It shows that Jin later addressed Carroll directly, but cannot be read back without argument as the stable position of the 1935/1937 paragraph. <a class="ref-link" href="#ref-therefore-2017">[P3a]</a> <a class="ref-link" href="#ref-therefore-2018">[P3b, 35–39]</a>',
            later_realism: 'Chen Bo interprets Jin’s wider theory of truth as a realist/objective position close to, but independently developed from, Russell. This is an explicitly attributed secondary philosophical interpretation; it is not something Jin states about Ladd-Franklin or Shen in this passage. <a class="ref-link" href="#ref-chen-2021">[S4, 43–78]</a>',
            later_normativity: 'The local criteria of exactness, range, and relation in this passage are not sufficient to establish a general theory of logical normativity or to label Jin an anti-psychologist without qualification. Such a claim must say whether the norm governs propositions, acts of inference, proofs, or systems and must provide period-specific texts.',
            later_constructivism: 'Likewise, this page does not call Jin a “constructivist.” Construction in proof theory, epistemology, a theory of facts, and social explanation are not the same notion. The present evidence supplies no sufficiently precise definition and page-level argument for any one of them.',
            acc_7: '7. Research significance and open questions',
            kind_open: 'An evidence-bounded synthesis and open questions.',
            significance: 'The passage matters because it supplies a small, locatable, cross-edition item of transmission evidence. By 1935 Jin had placed Ladd-Franklin and Shen Youqian together in a textbook discussion of proposition forms and locally assessed the associated eight forms; the 1937 third edition retained the passage. It does not provide a complete influence chain, but it moves research beyond a generic story of “introducing Western logic” to verifiable names, pages, classificatory object, and relation type.',
            open_title: 'Questions still open',
            open_1: 'whether the 1961 edition retains the passage, and its exact page and wording there;',
            open_2: 'the edition relationship between the 1936 Commercial Press issue and the 1937 third edition;',
            open_3: 'whether Jin learned the eight forms through Shen’s 1927 paper, another secondary source, or direct contact;',
            open_4: 'whether another part of the book explicitly treats the antilogism, exclusion notation, or Ladd-Franklin’s complete system;',
            open_5: 'whether syllabi, student notes, correspondence, or citation history can reconstruct an actual reception path;',
            open_6: 'how Jin’s period-specific positions on logical systems, acts of inference, objectivity, and normativity should be distinguished.',
            references_title: '8. Primary texts, edition records, and research',
            references_primary: 'Primary texts and editions',
            references_secondary: 'Research, institutional, and bibliographic records',
            footer_text: '© 2026 Project on Early Chinese Logicians & Modal Logic.'
        }
    };

    const htmlKeys = [
        'status_legend',
        'authority_1935',
        'authority_1937',
        'authority_verification',
        'architecture_intro',
        'architecture_1',
        'architecture_2',
        'architecture_3',
        'architecture_4',
        'occurrence_ladd',
        'occurrence_shen',
        'occurrence_relation',
        'occurrence_context',
        'forms_intro',
        'forms_caution',
        'evaluation',
        'antilogism_absence',
        'shen_context',
        'cook_comparison',
        'institution_collective',
        'institution_teaching',
        'later_therefore',
        'later_realism'
    ];

    function initializeResearchFourPage() {
        const body = document.body;
        const content = document.getElementById('theme4-content');
        const languageControl = document.getElementById('lang-toggle');
        const shared = global.CNLogic;

        if (
            !body
            || !body.classList.contains('research-4-page')
            || !content
            || !languageControl
            || !shared
            || typeof shared.initializeAccordions !== 'function'
            || typeof shared.initializeLanguage !== 'function'
            || typeof shared.revealEnhancement !== 'function'
        ) {
            return;
        }

        try {
            shared.initializeLanguage({
                translations,
                htmlKeys,
                titles: {
                    zh: '金岳霖《逻辑》中的 Ladd-Franklin 与沈有乾 | 研究详情',
                    en: "Ladd-Franklin and Shen Youqian in Jin Yuelin's Logic | Research Detail"
                }
            });

            if (!shared.revealEnhancement(languageControl)) {
                return;
            }

            shared.initializeAccordions(content, { idPrefix: 'theme4' });
        } catch (error) {
            // The static Chinese source remains fully readable.
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeResearchFourPage, { once: true });
    } else {
        initializeResearchFourPage();
    }
}(window));
