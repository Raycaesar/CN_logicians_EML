/* Theme III translations and shared lifecycle initialization. */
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
            page_title: '研究版块 III：汤璪真与严格蕴涵的代数—拓扑解释',
            page_subtitle: '1936年的严格蕴涵论证、1938年的欧氏点集构造，以及解释、完备性与影响之间的界限',
            authority_title: '页面权威、姓名与证据标记',
            status_legend: '<strong>证据标记：</strong>本页分别标明原始文献事实、同时代评论、现代形式比较、历史推断与开放问题；这些类别不具有相同的证明力。',
            authority_names: '本页以繁体字 <strong>湯璪真</strong>、简体字 <strong>汤璪真</strong>、原论文历史署名 <strong>Tang Tsao-Chen</strong> 和现代规范拼音 <strong>Tang Zaozhen</strong> 指称同一位数学家（1898–1951）。拼音用于现代检索，不取代原始书目中的署名。<a class="ref-link" href="#ref-vrhovski-2022">[S5, 216–218]</a> <a class="ref-link" href="#ref-bnu">[S6]</a>',
            authority_context: '现代研究记载，汤在柏林与哥廷根学习数学，1926年回国后受聘于国立武昌大学；三篇原论文的末尾则列出 “National Wu-Han University”。这构成其身份与武汉学术时期的文献背景，但不能单独证明这些论文在当地的教学、传播或接受情况。<a class="ref-link" href="#ref-vrhovski-2022">[S5, 216–218]</a> <a class="ref-link" href="#ref-bnu">[S6]</a> <a class="ref-link" href="#ref-tang-paradox">[P1, 709]</a> <a class="ref-link" href="#ref-tang-1938">[P3, 744]</a>',
            authority_notation: '<strong>转录约定：</strong>原刊使用 Lewis 的历史钩形严格蕴涵符号；因普通网页字体不能可靠复现，本页声明以 $\\prec$ 作规范化转录。它不是原刊字形的摹写。',
            chronology_title: '三篇论文的文献顺序',
            chronology_1936a: '<strong>1936，707–709：</strong>“A Paradox of Lewis’s Strict Implication”，考察断定、严格蕴涵与 Lewis 公设之间的一个“悖论”。',
            chronology_1936b: '<strong>1936，743–746：</strong>“The Theorem … and Huntington’s Relation …”，区分演算内定理与 Huntington 的断定层关系。',
            chronology_1938: '<strong>1938，737–744：</strong>“Algebraic Postulates and a Geometric Interpretation …”，给出布尔代数扩张与欧氏点集解释。',
            acc_1: '1. 1936：两篇不同的问题',
            kind_primary: '原始文献事实，并列出同时代评论的限制。',
            p_1936_theorem: '在第二篇1936年论文中，汤璪真把两件事分开：Huntington 的关系说的是何时<strong>断定</strong> $p\\prec q$，而汤所讨论的定理把相关关系写进演算内部。本页规范化写作 $(p\\prec q)\\equiv(pq=p)$；等价号和 $\\prec$ 均为可读性转录，不能当作原刊标点与字形的摹写。<a class="ref-link" href="#ref-tang-theorem">[P2, 743–746]</a> <a class="ref-link" href="#ref-huntington-1934">[P5, 729–735]</a>',
            p_1936_paradox: '在“悖论”论文中，汤定义 $0=q\\sim q$ 与 $i=\\sim\\Diamond0$，并在既有演算中推出关于严格蕴涵取区分值 $i$ 的结果；他据此主张前八条公设可以相互推出。这里准确的表述是“汤文主张并论证”，而不是把这一结论当成不受争议的冗余性证明。<a class="ref-link" href="#ref-tang-paradox">[P1, 707–709]</a>',
            p_henle: 'Paul Henle 的1937年评论指出：汤用来建立等价关系的推导仍以完整公设组为前提，所以没有证明其中任一公设可以删去。该批评限制的是“冗余”结论，并不抹去第二篇论文对断定层与公式层所作的区分。<a class="ref-link" href="#ref-henle-1937">[S1, 58]</a>',
            acc_2: '2. 1938：布尔基础与附加运算',
            kind_transcription: '原始公式的审定转录；现代术语另行标明。',
            p_postulate_intro: '汤从带单位元的布尔环出发，以 A–E 分组规定加法、乘法、减法、幂等律与单位元。本页保留这一分组，不用后来的模态代数公理组悄然替换它。<a class="ref-link" href="#ref-tang-1938">[P3, 737–738]</a>',
            postulate_caption: '汤1938年公设的结构化转录',
            table_group: '组',
            table_content: '内容',
            table_role: '在构造中的作用',
            post_a: '加法存在，并服从所列交换律与结合律',
            post_b: '乘法存在、结合，并对加法左右分配',
            post_c: '减法存在',
            post_boolean_role: '汤所称的带单位元布尔环基础',
            post_f1_role: '新增运算的收缩条件；点集解释中为内部包含于原集合',
            post_f2_role: '新增运算保持乘积；点集解释中为内部保持有限交',
            p_alternative_note: '第738页脚注还略述以一个选定点解释 $1^\\infty$ 并加入条件 G 的另一种特化。本页不把该脚注与主要的欧氏点集构造合并。<a class="ref-link" href="#ref-tang-1938">[P3, 738 n.]</a>',
            p_historical_context: '汤本人把目标称作 “Lewis calculus of strict implication”，没有使用现代的 “S2” 标签；Lewis 与 Langford 的历史演算是其逻辑背景。汤还引用 Stone 的布尔代数表示理论（具体指向第37–53页）来组织点集背景，然后添加 $x^\\infty$。Stone 的布尔表示定理本身并不是汤所缺少的模态逆向或完备性定理。<a class="ref-link" href="#ref-lewis-langford">[P4]</a> <a class="ref-link" href="#ref-stone-1936">[P6, 37–53]</a> <a class="ref-link" href="#ref-tang-1938">[P3, 737–738]</a>',
            acc_3: '3. 欧氏平面中的几何构造',
            kind_primary_modern: '原始构造；“内部”等词给出精确的现代数学识别。',
            p_geometry: '令 $1$ 为欧氏平面，$x$ 取其中任意点集。汤把 $x^\\infty$ 定义为所有这样的点 $p$：存在一个以 $p$ 为圆心、完全落在 $x$ 内的圆。这个集合正是 $x$ 的内部。<a class="ref-link" href="#ref-tang-1938">[P3, 738]</a>',
            p_geometric_operations: '在同一布尔记号中，汤依次识别内部、外部、边界和闭包：',
            p_no_distance: '圆在这里给出欧氏邻域条件；汤没有把“距离”另列为代数运算。因此该构造既利用欧氏几何，又以内部与闭包这些拓扑运算承载逻辑解释。<a class="ref-link" href="#ref-tang-1938">[P3, 737–739]</a>',
            acc_4: '4. 历史记号、现代记号与逐式解释',
            kind_modern_comparison: '现代形式比较，以原始公式为约束。',
            notation_caption: '历史转录与现代比较不得混同',
            notation_historical: '汤文转录',
            notation_modern: '现代比较',
            notation_reading: '受限读法',
            notation_interior: '现代 $\\Box$ 仅为比较记号；汤未这样排印',
            notation_closure: '可能性对应闭包',
            notation_strict: '严格蕴涵为实质蕴涵的内部，即反例集的外部',
            notation_assertion: '以区分元 $i$ 表示断定；不能无条件把 $i$ 写成 $1$',
            p_formula_source: '上述对应见汤文第739页；断定条件 $ix=i$ 在第743页使用。它们允许现代内部/闭包比较，却不授权把全文改写成标准 S4 记号。<a class="ref-link" href="#ref-tang-1938">[P3, 739, 743]</a>',
            acc_5: '5. 论文确立了什么',
            kind_demonstrated: '原论文中的推导结果；范围按定理编号限定。',
            result_lewis: '汤由 A–F2 与其定义推出编号18–25的 Lewis 公设或原则；推导方向是<strong>汤的公设 → Lewis 原则</strong>。下表以括号替换原刊点号标点，并以 $\\prec$ 替换历史钩形符号。<a class="ref-link" href="#ref-tang-1938">[P3, 740–742]</a>',
            lewis_theorems_caption: '定理18–25：逐式规范化转录',
            theorem_number: '定理',
            theorem_formula: '规范化公式',
            theorem_reading: '式中关系',
            theorem_source_page: '原刊页',
            theorem_18_reading: '乘积交换次序',
            theorem_19_reading: '乘积严格蕴涵其第一因子',
            theorem_20_reading: '元素严格蕴涵其自乘积',
            theorem_21_reading: '乘积重新结合',
            theorem_22_reading: '双重否定方向',
            theorem_23_reading: '把严格蕴涵的传递关系写入公式',
            theorem_24_reading: '合取前件与严格蕴涵式',
            theorem_25_reading: '从乘积的可能性到第一因子的可能性',
            result_rules: '定理28与29分别给出随伴及一条推理规则的代数对应，因而不仅处理孤立公式，也处理汤所列的演算步骤：<a class="ref-link" href="#ref-tang-1938">[P3, 743]</a>',
            result_unproved_list: '编号30–35的其他结果在第743页列出但未附证明；本页记录其“列出”状态，不把它们计作该文页面上已经展示的证明。<a class="ref-link" href="#ref-tang-1938">[P3, 743]</a>',
            result_theorem_36: '定理36利用 Huntington 关系，把理论 $T$ 中的<strong>严格蕴涵式</strong>与汤解释中的可断定性相联系；其原式经符号规范化为：<a class="ref-link" href="#ref-tang-1938">[P3, 744]</a>',
            result_theorem_36_limit: '它的对象范围不是任意模态公式，也不是“所有空间上的有效式恰为现代 S2 定理”这一标准完备性命题。',
            acc_6: '6. 论文没有确立什么：Baylis 的限制',
            kind_review_limit: '同时代评论与原文范围核对。',
            p_baylis: 'Charles A. Baylis 在1939年指出主要的不对称：汤从自己的公设推出 Lewis 的公设和规则，却没有证明 Lewis 的公设反过来推出 A–F2。Baylis 同时把它评价为一种有启发性的拓扑解释。这一评论指出缺少逆向证明，并没有证明逆向结果不可能存在。<a class="ref-link" href="#ref-baylis-1939">[S2, 27]</a>',
            limits_title: '不能由现有论文推出',
            limit_converse: 'A–F2 与 Lewis 公设组形式等价；',
            limit_representation: '每一个适当抽象代数都有汤式平面点集表示；',
            limit_completeness: '对恰好现代 S2 的任意公式给出健全且完备的空间语义；',
            limit_s4: '汤本人已把条件 $1^\\infty=1$ 识别为 S4；',
            limit_influence: '后来 McKinsey 或 Tarski 使用了这篇论文。',
            acc_7: '7. 现代 S2、S4 与拓扑语义比较',
            kind_later_reconstruction: '后来的技术性重构，不回写成1938年的术语。',
            p_goldblatt_s2: 'Robert Goldblatt 的现代重构认为，汤的结构实际上形成一个 S2 矩阵：每个 S2 定理都取得区分值。这个说法表达<strong>定理保持的一个方向</strong>，并不补出“只有 S2 定理才在该解释中有效”的逆向完备性证明。<a class="ref-link" href="#ref-goldblatt-2006">[S3, 11–12]</a>',
            p_goldblatt_s4: 'Goldblatt 还指出，若另加 $1^\\infty=1$，可以得到一种 S4 读法；汤提到相关特化，却没有把它命名为 S4。因此不能把他的主要构造直接称作“S4 语义”。<a class="ref-link" href="#ref-goldblatt-2006">[S3, 11–12]</a> <a class="ref-link" href="#ref-tang-1938">[P3, 738 n.]</a>',
            p_classification: '最精确的简短描述是：<strong>一个具有欧氏几何实现的代数公设系统，其关键运算是拓扑内部与闭包</strong>。Baylis 称其为“topological interpretation”；汤的题名用“geometric”。二者可相容，但都不应被扩大为完整的现代语义框架。<a class="ref-link" href="#ref-baylis-1939">[S2, 27]</a> <a class="ref-link" href="#ref-tang-1938">[P3, 737–744]</a>',
            p_bezhanishvili: '一篇由 Guram Bezhanishvili、Nick Bezhanishvili、Joel Lucero-Bryan 与 Jan van Mill 合著的2019年论文，在拓扑模态语义的简史中直接列入 Tsao-Chen，并说明现代的内部/闭包解释。这是可定位的直接讨论；它不是 Nick Bezhanishvili 单独给出的优先权证明，也不证明历史影响。<a class="ref-link" href="#ref-bezhanishvili-2019">[S4, 558]</a>',
            acc_8: '8. 时间顺序、发表优先与因果影响',
            kind_chronology_inference: '可核实的年代事实，加上明确受限的历史推断。',
            comparison_caption: '相关工作的年代与不同问题',
            comparison_year: '年份',
            comparison_work: '工作',
            comparison_scope: '与本页相关的范围',
            comparison_tang: 'Tang Tsao-Chen',
            comparison_tang_scope: 'Lewis 严格蕴涵的布尔—欧氏点集解释',
            comparison_tarski: 'Alfred Tarski',
            comparison_tarski_scope: '命题演算与拓扑的直觉主义语境；同年，刊行先后与相互知悉尚未确定',
            comparison_mckinsey: 'J. C. C. McKinsey',
            comparison_mckinsey_scope: 'S2、S4 的判定问题及拓扑应用',
            comparison_mt: 'McKinsey–Tarski',
            comparison_mt_scope: '拓扑代数与后来标准的闭包代数框架',
            p_priority_influence: '<strong>可以说：</strong>汤的1938年论文早于1941与1944年的上述工作，并已发表内部/闭包式的点集解释。<strong>不能说：</strong>现有材料证明后来工作由汤引起或借用了汤。被检查的资料中尚未发现引用链、通信或其他传播证据；“早于”不等于“影响了”。<a class="ref-link" href="#ref-tarski-1938">[P7]</a> <a class="ref-link" href="#ref-mckinsey-1941">[P8]</a> <a class="ref-link" href="#ref-mckinsey-tarski-1944">[P9]</a>',
            acc_9: '9. 研究意义与开放问题',
            kind_synthesis_open: '受证据约束的综合判断与开放问题。',
            p_significance: '汤的工作值得研究，不是因为可以把后来的完整理论追溯给一位“先驱”而省略证明义务，而是因为它在1938年明确地把 Lewis 严格蕴涵放入布尔代数、欧氏点集、内部、闭包与区分值之间的同一构造中。它展示了一条早期的代数—拓扑解释路线，同时也清楚暴露出逆向、公理刻画和传播史上的空缺。<a class="ref-link" href="#ref-tang-1938">[P3, 737–744]</a> <a class="ref-link" href="#ref-baylis-1939">[S2, 27]</a>',
            open_title: '仍待回答',
            open_1: '汤与 Tarski 两篇1938年论文的精确刊行先后，以及双方是否知悉彼此工作；',
            open_2: '能否为严格限定的一类汤式代数证明逆向或表示定理；',
            open_3: '定理36在保留其对象范围时应如何作完整现代重构；',
            open_4: '是否存在连接汤与 McKinsey、Tarski 或后来读者的书信、赠刊、引用或馆藏证据；',
            open_5: '未附证明的编号30–35是否在其他文稿中留有推导。',
            references_title: '10. 原始文献、评论与现代比较',
            references_primary: '原始文献与年代比较',
            references_secondary: '评论、现代研究与机构资料',
            math_fallback: '数学排版未能加载；页面保留原始 TeX 记号以便阅读。',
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
            page_title: 'Theme III: Tang Tsao-Chen and an Algebraic-Topological Interpretation of Strict Implication',
            page_subtitle: 'The 1936 strict-implication arguments, the 1938 Euclidean point-set construction, and the boundaries among interpretation, completeness, and influence',
            authority_title: 'Page authority, names, and evidence markers',
            status_legend: '<strong>Evidence markers:</strong> This page distinguishes primary-source facts, contemporary reviews, modern formal comparisons, historical inferences, and open questions. These categories do not carry equal evidential force.',
            authority_names: 'This page uses traditional <strong>湯璪真</strong>, simplified <strong>汤璪真</strong>, the historical article byline <strong>Tang Tsao-Chen</strong>, and normalized modern pinyin <strong>Tang Zaozhen</strong> for the same mathematician (1898–1951). The pinyin supports present-day discovery; it does not replace the byline in historical citations. <a class="ref-link" href="#ref-vrhovski-2022">[S5, 216–218]</a> <a class="ref-link" href="#ref-bnu">[S6]</a>',
            authority_context: 'Modern scholarship records Tang’s study of mathematics in Berlin and Göttingen and his appointment at National Wuchang University after returning to China in 1926; all three original papers later end with the affiliation “National Wu-Han University.” This supplies the documented setting of his identity and Wuhan academic period, but by itself proves nothing about local teaching, transmission, or reception of the papers. <a class="ref-link" href="#ref-vrhovski-2022">[S5, 216–218]</a> <a class="ref-link" href="#ref-bnu">[S6]</a> <a class="ref-link" href="#ref-tang-paradox">[P1, 709]</a> <a class="ref-link" href="#ref-tang-1938">[P3, 744]</a>',
            authority_notation: '<strong>Transcription convention:</strong> The journal used Lewis’s historical hooked strict-implication sign. Because ordinary web fonts do not reproduce it reliably, this page declares $\\prec$ as a normalized transcription, not a facsimile of the printed glyph.',
            chronology_title: 'Bibliographic sequence of the three papers',
            chronology_1936a: '<strong>1936, 707–709:</strong> “A Paradox of Lewis’s Strict Implication” examines a “paradox” involving assertion, strict implication, and the Lewis postulates.',
            chronology_1936b: '<strong>1936, 743–746:</strong> “The Theorem … and Huntington’s Relation …” distinguishes a theorem inside the calculus from Huntington’s assertion-level relation.',
            chronology_1938: '<strong>1938, 737–744:</strong> “Algebraic Postulates and a Geometric Interpretation …” gives a Boolean-algebraic extension and Euclidean point-set interpretation.',
            acc_1: '1. 1936: Two different problems',
            kind_primary: 'Primary-source facts, with a contemporary reviewer’s limitation.',
            p_1936_theorem: 'In the second 1936 paper, Tang separates two matters. Huntington’s relation concerns when $p\\prec q$ is <strong>asserted</strong>, whereas Tang’s theorem places the related equivalence inside the calculus. This page normalizes it as $(p\\prec q)\\equiv(pq=p)$. Both the equivalence sign and $\\prec$ are readability transcriptions, not facsimiles of the journal’s punctuation and glyph. <a class="ref-link" href="#ref-tang-theorem">[P2, 743–746]</a> <a class="ref-link" href="#ref-huntington-1934">[P5, 729–735]</a>',
            p_1936_paradox: 'In the “paradox” paper, Tang defines $0=q\\sim q$ and $i=\\sim\\Diamond0$, then derives results in the standing calculus about strict implications taking the distinguished value $i$. He uses them to argue that the first eight postulates are mutually deducible. The accurate formulation is that Tang advances and argues for this conclusion, not that the paper supplies an uncontested redundancy proof. <a class="ref-link" href="#ref-tang-paradox">[P1, 707–709]</a>',
            p_henle: 'Paul Henle’s 1937 review observes that Tang’s derivations of the equivalences still presuppose the full postulate set, so they do not show that any one postulate can be deleted. This criticism limits the redundancy conclusion; it does not erase the second paper’s distinction between assertion level and formula level. <a class="ref-link" href="#ref-henle-1937">[S1, 58]</a>',
            acc_2: '2. 1938: Boolean base and added operation',
            kind_transcription: 'Reviewed transcription of primary formulas; modern terms are separately identified.',
            p_postulate_intro: 'Tang begins with a Boolean ring with a unit and groups addition, multiplication, subtraction, idempotence, and the unit under A–E. This page retains that grouping instead of silently replacing it with a later modal-algebra axiom set. <a class="ref-link" href="#ref-tang-1938">[P3, 737–738]</a>',
            postulate_caption: 'Structured transcription of Tang’s 1938 postulates',
            table_group: 'Group',
            table_content: 'Content',
            table_role: 'Role in the construction',
            post_a: 'Addition exists and obeys the stated commutative and associative laws',
            post_b: 'Multiplication exists, is associative, and distributes over addition on both sides',
            post_c: 'Subtraction exists',
            post_boolean_role: 'The Boolean-ring-with-unit base in Tang’s terminology',
            post_f1_role: 'Contraction condition on the added operation; in the point-set reading, interior is contained in the original set',
            post_f2_role: 'The added operation preserves products; in the point-set reading, interior preserves finite intersections',
            p_alternative_note: 'A footnote on p. 738 also sketches a different specialization in which $1^\\infty$ is interpreted by a chosen point and a condition G is added. This page does not merge that note with the principal Euclidean point-set construction. <a class="ref-link" href="#ref-tang-1938">[P3, 738 n.]</a>',
            p_historical_context: 'Tang himself calls the target the “Lewis calculus of strict implication”; he does not use the modern label “S2.” The historical calculus of Lewis and Langford supplies his logical setting. Tang also cites Stone’s representation theory for Boolean algebras—specifically pp. 37–53—to organize the point-set background before adding $x^\\infty$. Stone’s Boolean representation theorem is not itself the missing modal converse or completeness theorem. <a class="ref-link" href="#ref-lewis-langford">[P4]</a> <a class="ref-link" href="#ref-stone-1936">[P6, 37–53]</a> <a class="ref-link" href="#ref-tang-1938">[P3, 737–738]</a>',
            acc_3: '3. The geometric construction in the Euclidean plane',
            kind_primary_modern: 'Primary construction; “interior” supplies its exact modern mathematical identification.',
            p_geometry: 'Let $1$ be the Euclidean plane and let $x$ be any point set in it. Tang defines $x^\\infty$ as the set of points $p$ for which some circle centered at $p$ lies wholly within $x$. This set is precisely the interior of $x$. <a class="ref-link" href="#ref-tang-1938">[P3, 738]</a>',
            p_geometric_operations: 'In the same Boolean notation, Tang then identifies interior, exterior, frontier, and closure:',
            p_no_distance: 'The circle supplies a Euclidean neighborhood condition; Tang does not add “distance” as an algebraic operation. The construction therefore uses Euclidean geometry while assigning the logical work to the topological operations of interior and closure. <a class="ref-link" href="#ref-tang-1938">[P3, 737–739]</a>',
            acc_4: '4. Historical notation, modern notation, and formula-by-formula explanation',
            kind_modern_comparison: 'Modern formal comparison constrained by the primary formulas.',
            notation_caption: 'Historical transcription and modern comparison must remain distinct',
            notation_historical: 'Transcription of Tang',
            notation_modern: 'Modern comparison',
            notation_reading: 'Qualified reading',
            notation_interior: 'Modern $\\Box$ is comparison notation only; Tang did not print it this way',
            notation_closure: 'Possibility corresponds to closure',
            notation_strict: 'Strict implication is the interior of material implication, equivalently the exterior of the counterexample set',
            notation_assertion: 'Assertion uses the distinguished element $i$; $i$ cannot unconditionally be replaced by $1$',
            p_formula_source: 'These correspondences occur on p. 739; the assertion condition $ix=i$ is used on p. 743. They permit a modern interior/closure comparison, but do not license rewriting the whole paper in standard S4 notation. <a class="ref-link" href="#ref-tang-1938">[P3, 739, 743]</a>',
            acc_5: '5. What the paper establishes',
            kind_demonstrated: 'Derivational results in the primary paper, bounded by theorem numbers.',
            result_lewis: 'From A–F2 and his definitions, Tang derives the Lewis postulates or principles numbered 18–25. The direction is <strong>Tang’s postulates → Lewis principles</strong>. The table replaces the journal’s dot punctuation with parentheses and its historical hook with $\\prec$. <a class="ref-link" href="#ref-tang-1938">[P3, 740–742]</a>',
            lewis_theorems_caption: 'Theorems 18–25: formula-by-formula normalized transcription',
            theorem_number: 'Theorem',
            theorem_formula: 'Normalized formula',
            theorem_reading: 'Relation expressed',
            theorem_source_page: 'Journal page',
            theorem_18_reading: 'Reorders the factors of a product',
            theorem_19_reading: 'The product strictly implies its first factor',
            theorem_20_reading: 'An element strictly implies its self-product',
            theorem_21_reading: 'Reassociates products',
            theorem_22_reading: 'Double-negation direction',
            theorem_23_reading: 'Internalizes transitivity of strict implication',
            theorem_24_reading: 'Conjoins the antecedent with the strict implication',
            theorem_25_reading: 'From possibility of the product to possibility of its first factor',
            result_rules: 'Theorems 28 and 29 give algebraic counterparts of adjunction and an inference rule. Tang’s treatment therefore covers listed inferential steps as well as isolated formulas: <a class="ref-link" href="#ref-tang-1938">[P3, 743]</a>',
            result_unproved_list: 'Further results numbered 30–35 are listed on p. 743 without proofs. This page records their status as listed, not as proofs displayed in the published pages. <a class="ref-link" href="#ref-tang-1938">[P3, 743]</a>',
            result_theorem_36: 'Using Huntington’s relation, theorem 36 connects <strong>strict implications</strong> in the theory $T$ with assertibility in Tang’s interpretation; with symbols normalized, the printed formula is: <a class="ref-link" href="#ref-tang-1938">[P3, 744]</a>',
            result_theorem_36_limit: 'Its domain is not arbitrary modal formulas, and it is not the standard completeness claim that the formulas valid in all spaces are exactly the theorems of modern S2.',
            acc_6: '6. What the paper does not establish: Baylis’s limitation',
            kind_review_limit: 'Contemporary review checked against the scope of the primary paper.',
            p_baylis: 'Charles A. Baylis identified the principal asymmetry in 1939: Tang derives the Lewis postulates and rules from his own postulates, but does not show that the Lewis postulates conversely imply A–F2. Baylis also described the construction as a suggestive topological interpretation. The review identifies a missing converse proof; it does not prove that a converse result is impossible. <a class="ref-link" href="#ref-baylis-1939">[S2, 27]</a>',
            limits_title: 'The available paper does not establish',
            limit_converse: 'formal equivalence between A–F2 and the Lewis postulate set;',
            limit_representation: 'a Tang-style plane-set representation for every suitable abstract algebra;',
            limit_completeness: 'a sound-and-complete spatial semantics for arbitrary formulas of exactly modern S2;',
            limit_s4: 'that Tang himself identified the condition $1^\\infty=1$ as S4;',
            limit_influence: 'that McKinsey or Tarski later used this paper.',
            acc_7: '7. Modern comparisons with S2, S4, and topological semantics',
            kind_later_reconstruction: 'Later technical reconstruction, not language retrojected into 1938.',
            p_goldblatt_s2: 'In Robert Goldblatt’s modern reconstruction, Tang’s structure is in effect an S2 matrix: every S2 theorem receives a designated value. This states <strong>one-way theorem preservation</strong>; it does not supply the converse completeness proof that only S2 theorems are valid in the interpretation. <a class="ref-link" href="#ref-goldblatt-2006">[S3, 11–12]</a>',
            p_goldblatt_s4: 'Goldblatt also observes that adding $1^\\infty=1$ permits an S4 reading. Tang mentions the related specialization but does not name it S4. His principal construction therefore should not simply be called “an S4 semantics.” <a class="ref-link" href="#ref-goldblatt-2006">[S3, 11–12]</a> <a class="ref-link" href="#ref-tang-1938">[P3, 738 n.]</a>',
            p_classification: 'The most precise short description is <strong>an algebraic postulate system with a Euclidean geometric realization whose key operations are topological interior and closure</strong>. Baylis called it a “topological interpretation”; Tang’s title says “geometric.” The descriptions are compatible, but neither should be inflated into a complete modern semantic framework. <a class="ref-link" href="#ref-baylis-1939">[S2, 27]</a> <a class="ref-link" href="#ref-tang-1938">[P3, 737–744]</a>',
            p_bezhanishvili: 'A 2019 paper coauthored by Guram Bezhanishvili, Nick Bezhanishvili, Joel Lucero-Bryan, and Jan van Mill directly includes Tsao-Chen in a brief history of topological modal semantics and states the modern interior/closure interpretation. This is an identifiable direct discussion; it is not a sole-authored priority proof by Nick Bezhanishvili and does not demonstrate historical influence. <a class="ref-link" href="#ref-bezhanishvili-2019">[S4, 558]</a>',
            acc_8: '8. Chronology, publication priority, and causal influence',
            kind_chronology_inference: 'Verifiable dates plus an explicitly bounded historical inference.',
            comparison_caption: 'Chronology and differing scopes of the related work',
            comparison_year: 'Year',
            comparison_work: 'Work',
            comparison_scope: 'Scope relevant here',
            comparison_tang: 'Tang Tsao-Chen',
            comparison_tang_scope: 'Boolean and Euclidean point-set interpretation of Lewis strict implication',
            comparison_tarski: 'Alfred Tarski',
            comparison_tarski_scope: 'Propositional calculus and topology in an intuitionistic setting; same year, with order of appearance and mutual awareness unresolved',
            comparison_mckinsey: 'J. C. C. McKinsey',
            comparison_mckinsey_scope: 'Decision problems for S2 and S4, with a topological application',
            comparison_mt: 'McKinsey–Tarski',
            comparison_mt_scope: 'The algebra of topology and the later standard closure-algebra framework',
            p_priority_influence: '<strong>What may be said:</strong> Tang’s 1938 paper predates the cited 1941 and 1944 works and already published an interior/closure point-set interpretation. <strong>What may not be said:</strong> the available evidence proves that Tang caused or was used by the later work. No citation chain, correspondence, or other transmission evidence was found in the inspected source set; “earlier than” is not “influenced.” <a class="ref-link" href="#ref-tarski-1938">[P7]</a> <a class="ref-link" href="#ref-mckinsey-1941">[P8]</a> <a class="ref-link" href="#ref-mckinsey-tarski-1944">[P9]</a>',
            acc_9: '9. Research significance and open questions',
            kind_synthesis_open: 'Evidence-bounded synthesis and open questions.',
            p_significance: 'Tang’s work matters not because a later complete theory can be assigned to a “precursor” while its proof obligations are omitted, but because in 1938 it explicitly brought Lewis strict implication, Boolean algebra, Euclidean point sets, interior, closure, and a distinguished value into one construction. It documents an early algebraic-topological interpretive route while also exposing gaps about the converse direction, axiomatic characterization, and transmission. <a class="ref-link" href="#ref-tang-1938">[P3, 737–744]</a> <a class="ref-link" href="#ref-baylis-1939">[S2, 27]</a>',
            open_title: 'Still unresolved',
            open_1: 'the exact order of appearance of Tang’s and Tarski’s 1938 papers and whether either knew the other’s work;',
            open_2: 'whether a converse or representation theorem can be proved for a rigorously delimited class of Tang-style algebras;',
            open_3: 'how to reconstruct theorem 36 fully in modern syntax while preserving its domain;',
            open_4: 'whether letters, offprints, citations, or library evidence connect Tang with McKinsey, Tarski, or later readers;',
            open_5: 'whether derivations of the unproved items 30–35 survive elsewhere.',
            references_title: '10. Primary sources, reviews, and modern comparisons',
            references_primary: 'Primary sources and chronological comparisons',
            references_secondary: 'Reviews, modern scholarship, and institutional records',
            math_fallback: 'Mathematical typesetting could not load; raw TeX notation remains readable on the page.',
            footer_text: '© 2026 Project on Early Chinese Logicians & Modal Logic.'
        }
    };

    const htmlKeys = [
        'status_legend',
        'authority_names',
        'authority_context',
        'authority_notation',
        'chronology_1936a',
        'chronology_1936b',
        'chronology_1938',
        'p_1936_theorem',
        'p_1936_paradox',
        'p_henle',
        'p_postulate_intro',
        'p_alternative_note',
        'p_historical_context',
        'p_geometry',
        'p_no_distance',
        'p_formula_source',
        'result_lewis',
        'result_rules',
        'result_unproved_list',
        'result_theorem_36',
        'p_baylis',
        'p_goldblatt_s2',
        'p_goldblatt_s4',
        'p_classification',
        'p_bezhanishvili',
        'p_priority_influence',
        'p_significance'
    ];

    function initializeResearchThreePage() {
        const body = document.body;
        const content = document.getElementById('theme3-content');
        const languageControl = document.getElementById('lang-toggle');
        const mathFallback = document.getElementById('math-fallback');
        const shared = global.CNLogic;
        let mathReady = false;

        if (
            !body
            || !body.classList.contains('research-3-page')
            || !content
            || !languageControl
            || !mathFallback
            || !shared
            || typeof shared.initializeAccordions !== 'function'
            || typeof shared.initializeLanguage !== 'function'
            || typeof shared.renderMath !== 'function'
            || typeof shared.revealEnhancement !== 'function'
        ) {
            return;
        }

        try {
            shared.initializeLanguage({
                translations,
                htmlKeys,
                titles: {
                    zh: '汤璪真与严格蕴涵的代数—拓扑解释 | 研究详情',
                    en: 'Tang Tsao-Chen and an Algebraic-Topological Interpretation of Strict Implication | Research Detail'
                },
                onLanguageChange(language, changed) {
                    mathFallback.textContent = translations[language].math_fallback;
                    if (mathReady) {
                        changed.forEach((root) => shared.renderMath(root));
                    }
                }
            });

            if (!shared.revealEnhancement(languageControl)) {
                return;
            }

            mathReady = shared.renderMath(content);
            shared.initializeAccordions(content, { idPrefix: 'theme3' });
        } catch (error) {
            mathFallback.hidden = false;
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeResearchThreePage, { once: true });
    } else {
        initializeResearchThreePage();
    }
}(window));
