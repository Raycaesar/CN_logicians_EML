let currentLang = 'zh';
let mathReady = false;
const topologyState = { expression: 'p', visual: '' };
const proofStepperState = {
    initialized: false,
    currentStep: 1,
    showAll: false,
    steps: [],
    navigation: null,
    notice: null,
    status: null,
    previous: null,
    next: null,
    reset: null,
    showAllButton: null
};

function topologyStatus() {
    const expression = topologyState.expression;
    return currentLang === 'zh'
        ? `示意状态：$${expression}$。图形只用于记忆记号，不计算拓扑内部或闭包。`
        : `Schematic notation: $${expression}$. The shape is a mnemonic only; it does not compute a topological interior or closure.`;
}

function updateTopologyState() {
    const shape = document.getElementById('topo-shape');
    shape.className = topologyState.visual
        ? `topo-shape topo-${topologyState.visual}`
        : 'topo-shape';
    CNLogic.replaceTrustedHTML(document.getElementById('topo-log'), topologyStatus());
    if (mathReady) {
        CNLogic.renderMath(document.getElementById('topo-log'));
    }
}

function applyTopologyNotation(kind) {
    const operator = kind === 'interior' ? '\\Box' : '\\Diamond';
    topologyState.expression = `${operator}(${topologyState.expression})`;
    topologyState.visual = kind;
    updateTopologyState();
}

function resetTopologyMnemonic() {
    topologyState.expression = 'p';
    topologyState.visual = '';
    updateTopologyState();
}

function updateTopologyLabels(language) {
    const controls = document.querySelector('.topo-controls');
    controls.setAttribute('aria-label', language === 'zh' ? '拓扑记号控制' : 'Topological notation controls');
    document.getElementById('topo-shape').setAttribute(
        'aria-label',
        language === 'zh' ? '命题 p 的示意图' : 'Schematic image for proposition p'
    );
}

function formatProofText(template, values) {
    return Object.keys(values).reduce(
        (result, key) => result.replace(`{${key}}`, values[key]),
        template
    );
}

function updateProofStepperLabels(language) {
    const values = translations[language];
    if (!values) {
        return;
    }

    if (proofStepperState.notice) {
        proofStepperState.notice.textContent = values.proof_fallback;
    }

    if (!proofStepperState.initialized) {
        return;
    }

    const total = proofStepperState.steps.length;
    let statusText;
    if (proofStepperState.showAll) {
        statusText = `${formatProofText(values.proof_status_all, { total })} — ${values.proof_complete}`;
    } else {
        statusText = formatProofText(values.proof_status_step, {
            current: proofStepperState.currentStep,
            total
        });
        if (proofStepperState.currentStep === total) {
            statusText = `${statusText} — ${values.proof_complete}`;
        }
    }

    proofStepperState.status.textContent = statusText;
    proofStepperState.navigation.setAttribute('aria-label', values.proof_nav_title);
}

function renderRevealedProofStep(step) {
    if (!step.classList.contains('math-pending')) {
        return;
    }

    step.classList.remove('math-pending');
    if (mathReady) {
        CNLogic.renderMath(step);
    }
}

function applyProofStepperState(moveFocus) {
    const total = proofStepperState.steps.length;
    proofStepperState.steps.forEach((step, index) => {
        const stepNumber = index + 1;
        const visible = proofStepperState.showAll || stepNumber <= proofStepperState.currentStep;

        if (!visible && step.dataset.mathRendered !== 'true') {
            step.classList.add('math-pending');
        }

        step.hidden = !visible;
        if (visible) {
            renderRevealedProofStep(step);
        }

        if (!proofStepperState.showAll && stepNumber === proofStepperState.currentStep) {
            step.setAttribute('aria-current', 'step');
        } else {
            step.removeAttribute('aria-current');
        }
    });

    proofStepperState.previous.disabled =
        proofStepperState.showAll || proofStepperState.currentStep === 1;
    proofStepperState.next.disabled =
        proofStepperState.showAll || proofStepperState.currentStep === total;
    proofStepperState.reset.disabled =
        !proofStepperState.showAll && proofStepperState.currentStep === 1;
    proofStepperState.showAllButton.disabled = proofStepperState.showAll;
    proofStepperState.showAllButton.setAttribute(
        'aria-pressed',
        String(proofStepperState.showAll)
    );

    updateProofStepperLabels(currentLang);

    if (moveFocus && !proofStepperState.showAll) {
        proofStepperState.steps[proofStepperState.currentStep - 1].focus();
    }
}

function showProofStepperFallback(error) {
    proofStepperState.initialized = false;
    document.querySelectorAll('#proof-steps .proof-step').forEach((step) => {
        step.hidden = false;
        step.classList.remove('math-pending');
        step.removeAttribute('aria-current');
    });

    if (proofStepperState.navigation) {
        proofStepperState.navigation.hidden = true;
    }
    if (proofStepperState.notice) {
        proofStepperState.notice.hidden = false;
        proofStepperState.notice.textContent =
            translations[currentLang].proof_fallback;
    }
    if (error) {
        console.warn('Proof stepper initialization failed; the complete proof remains visible.', error);
    }
}

function initializeProofStepper() {
    proofStepperState.steps = Array.from(
        document.querySelectorAll('#proof-steps .proof-step')
    );
    proofStepperState.navigation = document.getElementById('proof-stepper-navigation');
    proofStepperState.notice = document.getElementById('proof-stepper-notice');
    proofStepperState.status = document.getElementById('proof-step-status');
    proofStepperState.previous = document.getElementById('proof-previous');
    proofStepperState.next = document.getElementById('proof-next');
    proofStepperState.reset = document.getElementById('proof-reset');
    proofStepperState.showAllButton = document.getElementById('proof-show-all');

    const requiredElements = [
        proofStepperState.navigation,
        proofStepperState.notice,
        proofStepperState.status,
        proofStepperState.previous,
        proofStepperState.next,
        proofStepperState.reset,
        proofStepperState.showAllButton
    ];

    try {
        if (
            proofStepperState.steps.length !== 5 ||
            requiredElements.some((element) => !element)
        ) {
            throw new Error('The proof stepper requires five steps and all navigation controls.');
        }

        proofStepperState.previous.addEventListener('click', () => {
            if (proofStepperState.currentStep > 1) {
                proofStepperState.currentStep -= 1;
                applyProofStepperState(true);
            }
        });
        proofStepperState.next.addEventListener('click', () => {
            if (proofStepperState.currentStep < proofStepperState.steps.length) {
                proofStepperState.currentStep += 1;
                applyProofStepperState(true);
            }
        });
        proofStepperState.reset.addEventListener('click', () => {
            proofStepperState.currentStep = 1;
            proofStepperState.showAll = false;
            applyProofStepperState(true);
        });
        proofStepperState.showAllButton.addEventListener('click', () => {
            proofStepperState.currentStep = proofStepperState.steps.length;
            proofStepperState.showAll = true;
            applyProofStepperState(false);
        });

        proofStepperState.initialized = true;
        applyProofStepperState(false);
        proofStepperState.navigation.hidden = false;
        proofStepperState.notice.hidden = true;
        return true;
    } catch (error) {
        showProofStepperFallback(error);
        return false;
    }
}

// Existing long-form translations are reviewed static source strings.
const translations = {
    zh: {

        p_5_1: "附录二还记录了 Wajsberg 与 Parry 的相关工作；他们的贡献和时间线需要分别说明：",
        p_5_wajsberg: "<strong>Mordchaj Wajsberg (1902–1942)：</strong>Lewis 记录了 Wajsberg 在1927年传来的矩阵或通信材料，其中涉及一个与后来 S5 相应的系统。本页没有得到能够把某个确切1933年形式结果与具名出版物对应起来的书目记录，因而不把1933年描述成已有充分书目支持的单一形式化事件。",
        p_5_parry: "<strong>William T. Parry (1908–1988)：</strong>Parry 曾师从 A. N. Whitehead。他自己的回顾把分析蕴涵工作区分为1931年的维也纳报告、1932年的学位论文和1933年的简短报告。其变元共享或限制性原则使他成为相关逻辑史上的重要先驱与贡献者。",
        p_1_logic_box: "<p><strong>形式语言与算子：</strong></p><ul style='margin-left: 20px; margin-bottom: 10px;'><li><strong>命题变元：</strong> $p, q, r, \\dots$</li><li><strong>基本联结词：</strong> 否定 $\\sim p$；逻辑积 $p \\cdot q$（常简写为 $pq$）。</li><li><strong>模态算子：</strong> 可能性 $\\Diamond p$（Lewis 称之为 self-consistent，即自洽的/可能的）。</li></ul><p><strong>核心定义：</strong></p><ul style='margin-left: 20px; margin-bottom: 10px;'><li><strong>严格蕴涵 (Strict Implication):</strong> $p \\prec q =_{def} \\sim\\Diamond(p \\cdot \\sim q)$ （不可能 $p$ 为真且 $q$ 为假）</li><li><strong>严格等价 (Strict Equivalence):</strong> $p = q =_{def} (p \\prec q) \\cdot (q \\prec p)$</li></ul><p><strong>本页使用的公理/原则 B1–B7（节选）：</strong></p><ul style='list-style-type: none; padding-left: 0;'><li><strong>B1.</strong> $pq \\prec qp$ (交换律)</li><li><strong>B2.</strong> $pq \\prec p$ (合取化简)</li><li><strong>B3.</strong> $p \\prec pp$ (幂等律)</li><li><strong>B4.</strong> $(pq)r \\prec p(qr)$ (结合律)</li><li><strong>B5.</strong> $p \\prec \\sim(\\sim p)$ (双重否定)</li><li><strong>B6.</strong> $(p \\prec q) \\cdot (q \\prec r) \\prec (p \\prec r)$ (传递律)</li><li><strong>B7.</strong> $p \\cdot (p \\prec q) \\prec q$ (假言推理的内化)</li></ul><p><small>本页只列当前说明所用的 B1–B7；完整来源还包含 B8 与 B9，本页不在缺少经审定公式的情况下转录它们。</small></p><p><strong>四条推理规则 (Rules of Inference)：</strong></p><ol style='margin-left: 20px;'><li><strong>代入规则 (Substitution):</strong> 允许用任意公式一致地替换定理中的命题变元。</li><li><strong>随伴规则 (Adjunction):</strong> 若 $\\vdash \\alpha$ 且 $\\vdash \\beta$，则 $\\vdash \\alpha \\cdot \\beta$。（即已证定理的合取仍是定理）。</li><li><strong>分离规则 (Modus Ponens):</strong> 若 $\\vdash \\alpha$ 且 $\\vdash \\alpha \\prec \\beta$，则 $\\vdash \\beta$。</li><li><strong>严格等价替换 (Strict Equivalence Replacement):</strong> 若 $\\vdash \\alpha = \\beta$，且 $\\phi(\\alpha)$ 是包含 $\\alpha$ 的公式，则 $\\vdash \\phi(\\alpha) = \\phi(\\beta)$。在缺乏演绎定理的早期系统中，这一规则对于深层语法归约至关重要。</li></ol>",
        nav_home: "首页", nav_research: "研究计划", nav_forum: "讨论区",
        page_title: "研究版块 II：沈有鼎与 C10、C12、C11 的可推导关系",
        page_subtitle: "Lewis 历史演算中的公理关系、现代形式重构与后续语义解释",

        acc_1: "1. Lewis 的严格蕴涵系统 (System B)",
        p_1_1: "C.I. Lewis 与 C.H. Langford 在1932年的 <a href='#ref-lewis-1932' class='ref-link'><em>Symbolic Logic</em></a> 第六章中给出<strong>系统 B</strong>。附录二分别使用公设组 A 与 B：A 与 Lewis 修订后的早期演算相联系，B 是第六章另行公理化的基础。本页采用系统 B 说明相关扩展，并不把后来的系统简单表述为从一个基础线性产生的序列。",

        acc_2: "2. 系统的起源：从“模态坍塌”到系统 A 与 B 的分立",
        p_2_1: "Lewis 对严格蕴涵的早期系统性处理见于1918年的 <a href='#ref-lewis-1918' class='ref-link'><em>A Survey of Symbolic Logic</em></a>。该书原始演算把 $(p \\prec q) = (\\sim q \\prec \\sim p)$ 作为基本原则之一；在这部早期著作中，$\\sim$ 的相关用法带有“不可能”的读法。",
        p_2_2: "Emil L. Post 指出，该原则会导出 $p \\prec q = p \\supset q$，使严格蕴涵与实质蕴涵在该演算中合并，因而消去原本要表达的模态区分。",
        p_2_3: "Lewis 后来删去导致这一结果的一个方向。<em>Symbolic Logic</em> 附录二把系统 A 与修订后的早期演算联系起来；系统 B 则是第六章另行公理化、用于相关模态扩展的基础。二者不应被描述为一个基础上的简单线性阶段。",
        p_2_4: "系统 B 的性质与模态迭代的归约关系仍需研究；例如，J. C. C. McKinsey 后来讨论了 B5 在特定扩展中的冗余性，Oskar Becker 则提出了处理模态迭代的附加原则。",

        acc_3: "3. Oskar Becker 的现象学直观与“十模态演算”",
        p_3_1: "Oskar Becker (1889–1964) 是德国数学家、哲学家，受胡塞尔 (Edmund Husserl) 与布劳威尔 (L. E. J. Brouwer) 思想影响。在1930年的《模态逻辑》(<em>Zur Logik der Modalitäten</em>) 中，他把 Lewis 系统未能归约模态算子迭代称为一个“开放的位置” (<em>eine offene Stelle</em>)。",

        p_3_2: "Becker 为这些模态原则提供了哲学与现象学解释，并提出三条归约公理：",
        p_3_axioms: "<li><strong>公理 4 (C10):</strong> $\\sim\\Diamond\\sim p \\prec \\sim\\Diamond\\sim\\sim\\Diamond\\sim p$ （即 $\\Box p \\prec \\Box\\Box p$）。Becker 认为这反映了证明的自反本性：若 p 的证明状态为必然（已被证明），那么“p已被证明”这一事实本身，也是一个必然的真理。</li><li><strong>公理 B (C12):</strong> $p \\prec \\sim\\Diamond\\sim\\Diamond p$ （即 $p \\prec \\Box\\Diamond p$）。Becker 明确称其为“布劳威尔公理” (<em>Brouwersche Axiom</em>)，它捕捉了直觉主义的直觉：如果 p 是真实的（已被证明），那么它绝不可能被推翻，即它必然是可能的。</li><li><strong>公理 5 (C11):</strong> $\\Diamond p \\prec \\sim\\Diamond\\sim\\Diamond p$ （即 $\\Diamond p \\prec \\Box\\Diamond p$）。</li>",
        p_3_3: "Becker 认为加入 C11 会把模态词归约为六种；但他把同时加入 C10 与 C12 的情形描述为拥有十种独立模态词的 <strong>十模态演算 (Zehn-Modalitäten-Kalkül)</strong>。<em>Symbolic Logic</em> 附录二后来记载，C10 与 C12 可以推出 C11，并将这个方向归功于 Y. T. Shen（沈有鼎）。",

        acc_4: "4. 附录二中的沈有鼎结果与现代重构",
        p_4_1: "沈有鼎于1929–1931年间在哈佛学习。<em>Symbolic Logic</em> 附录二明确把在相关 Lewis 基础上由 C10 与 C12 推出 C11 的方向归功于 Y. T. Shen；现有材料并不包含一份可直接认作沈有鼎逐字原稿的证明文本。",
        p_4_provenance: "<strong>现代形式重构：</strong>下列推演依据历史演算与来源记录重建，用现代 $\\Box$、$\\Diamond$ 记号辅助阅读；它不是沈有鼎证明原稿的逐字转录。",
        p_4_2_intro: "现代框架语义可把 $p \\supset \\Diamond p$ 与自反性联系起来，但这是后来的语义解释。下列预备步骤是在 Lewis 历史演算中进行的现代重构：",
        p_4_key_steps: "<p><strong>预备推导：自反性定理的重建 (Key Steps)</strong></p><ol style='line-height: 1.8;'><li>$ \\sim p \\prec q \\ \\cdot\\prec\\ \\sim q \\prec p \\quad $ <i>(Prop. 12.2)</i></li><li>$ p = \\sim(\\sim p) \\quad $ <i>(Prop. 12.3)</i></li><li>$ p \\ \\cdot\\prec\\ \\Diamond p \\quad $ <i>(Prop. 18.4)</i></li><li>$ p \\prec \\Diamond p \\ \\cdot\\prec\\ p \\supset \\Diamond p \\quad $</li></ol><p><small>注：命题编号遵循 <i>Symbolic Logic</i> (1932)。</small></p>",
        p_4_proof_title: "现代重构：System B + C10 + C12 ⊢ C11",
        p_4_step1: "<div style='background:#e8f8f5; padding:8px; font-weight:bold; border-left:3px solid #1abc9c; margin-bottom:8px;'>1. C10 的化简 (Simplification of C10): $\\Diamond\\Diamond p \\prec \\Diamond p$</div><div style='padding-left:15px; font-family: Courier New, Courier, monospace;'><p>$a.\\ \\sim\\Diamond\\sim p \\prec \\sim\\Diamond\\sim\\sim\\Diamond\\sim p \\quad $ <span style='color:#7f8c8d;'>(C10 / Axiom 4)</span></p><p>$b.\\ \\sim\\sim\\Diamond\\sim\\sim\\Diamond\\sim p \\prec \\Diamond\\sim p \\quad $ <span style='color:#7f8c8d;'>(a, Prop 12.2)</span></p><p>$c.\\ \\Diamond\\Diamond\\sim p \\prec \\Diamond\\sim p \\quad $ <span style='color:#7f8c8d;'>(b, Prop 12.3)</span></p><p>$d.\\ \\Diamond\\Diamond \\sim\\sim p \\prec \\Diamond \\sim\\sim p \\quad $ <span style='color:#7f8c8d;'>(c, Sub $[\\sim p / p]$)</span></p><p style='color:#c0392b; font-weight:bold;'>$e.\\ \\Diamond\\Diamond p \\prec \\Diamond p \\quad $ <span style='color:#c0392b;'>(d, Prop 12.3)</span></p></div>",
        p_4_step2: "<div style='background:#e8f8f5; padding:8px; font-weight:bold; border-left:3px solid #1abc9c; margin-bottom:8px;'>2. 逆命题推导 (Converse): $\\Diamond p \\prec \\Diamond\\Diamond p$</div><div style='padding-left:15px; font-family: Courier New, Courier, monospace;'><p>$a.\\ p \\prec \\Diamond p \\quad $ <span style='color:#7f8c8d;'>(Prop. 18.4)</span></p><p style='color:#c0392b; font-weight:bold;'>$b.\\ \\Diamond p \\prec \\Diamond\\Diamond p \\quad $ <span style='color:#c0392b;'>(a, Sub $[\\Diamond p/p]$)</span></p></div>",
        p_4_step3: "<div style='background:#e8f8f5; padding:8px; font-weight:bold; border-left:3px solid #1abc9c; margin-bottom:8px;'>3. 严格等价的建立 (Equivalence): $\\Diamond\\Diamond p = \\Diamond p$</div><div style='padding-left:15px; font-family: Courier New, Courier, monospace;'><p>$a.\\ \\Diamond\\Diamond p \\prec \\Diamond p \\ \\cdot\\ \\Diamond p \\prec \\Diamond\\Diamond p \\quad $ <span style='color:#7f8c8d;'>(From 1 & 2)</span></p><p style='color:#c0392b; font-weight:bold;'>$b.\\ \\Diamond\\Diamond p = \\Diamond p \\quad $ <span style='color:#c0392b;'>(Def. Strict Equivalence)</span></p></div>",
        p_4_step4: "<div style='background:#e8f8f5; padding:8px; font-weight:bold; border-left:3px solid #1abc9c; margin-bottom:8px;'>4. C12 的应用 (Application of C12): $\\Diamond p \\prec \\Box\\Diamond\\Diamond p$</div><div style='padding-left:15px; font-family: Courier New, Courier, monospace;'><p>$a.\\ p \\prec \\Box\\Diamond p \\quad $ <span style='color:#7f8c8d;'>(C12 / Axiom B)</span></p><p style='color:#c0392b; font-weight:bold;'>$b.\\ \\Diamond p \\prec \\Box\\Diamond\\Diamond p \\quad $ <span style='color:#c0392b;'>(Sub $[\\Diamond p/p]$)</span></p></div>",
        p_4_step5: "<strong style='font-size:1.1em; color:#1e8449;'>5. 最终归约 (Final Reduction): $\\Diamond p \\prec \\Box\\Diamond p$ (Q.E.D.)</strong><p style='margin-top:10px; line-height: 1.6;'>观察步骤 4 得出的公式：$\\Diamond p \\prec \\Box\\Diamond\\Diamond p$。<br>对 $\\Diamond\\Diamond p$ 应用步骤 3 的严格等价替换规则 ($\\Diamond\\Diamond p = \\Diamond p$)；这不是普通的文字化简：<br><span style='font-size:1.3em; color:#145a32; font-weight:bold; display:block; margin-top:10px;'>$\\Diamond p \\prec \\Box\\Diamond p$ &nbsp;&nbsp;&nbsp; (即 C11 / Axiom 5)</span></p>",
        p_4_conclusion: "在系统 B 中，C10 与 C12 推出 C11；“4 + B → 5”只是在明确历史编号与基础之后使用的现代助记。",
        p_4_scope: "<strong>署名范围：</strong>附录二还记载 C11 分别推出 C10 与 C12，因此相应扩展在该基础上可互相导出；但没有证据时，不把这一反向可推导关系归功于沈有鼎。",
        proof_nav_title: "证明导航",
        proof_previous: "上一步",
        proof_next: "下一步",
        proof_reset: "重置",
        proof_show_all: "显示全部",
        proof_status_step: "第 {current} 步，共 {total} 步",
        proof_status_all: "已显示全部 {total} 个步骤",
        proof_complete: "已完成",
        proof_fallback: "渐进式证明导航不可用；以下显示完整证明。",

        acc_5: "5. Wajsberg、Parry 与不同时间线",



        p_5_2: "<em>Symbolic Logic</em> 附录二把沈有鼎、Parry 与 Wajsberg 的材料置于同一来源记录中，但不能据此把不同结果合并成一项“共同工作”。就沈有鼎而言，附录明确署名的是 C10 + C12 → C11；C11 → C10 与 C11 → C12 也被记载，但没有归于沈有鼎。",

        acc_6: "6. 数学意义与后续语义研究中的开放问题",
        p_6_1: "这一结果的数学意义在于澄清了 Lewis 相关基础上 C10、C12 与 C11 的可推导关系，并纠正 Becker 把 C10 与 C12 的组合看成独立十模态演算的判断。",
        p_6_2: "现有来源记录没有证明该句法结果直接造成后来的 S4/S5 语义层级，也没有证明它使数学家避免了某种拓扑构造。沈有鼎的结果是否以及如何影响后续语义研究，仍是需要传播文献支持的历史问题。",
        p_6_3: "历史上，汤璪真在1938年给出 Lewis 严格蕴涵演算的一种代数/几何或拓扑解释，McKinsey–Tarski 在1944年给出后续处理。把现代模态记号 $\\Box$ 读作内部、$\\Diamond$ 读作闭包，是本页帮助理解后续语义的现代说明；下图只是记号助记，不是历史模型，也不执行真实的拓扑运算。",

        slides_title: "📊 AWPL 学术报告",
        slides_desc: "本版块研究的基础内容已在 AWPL 上进行了汇报。您可以查看或下载当时的演示幻灯片：",
        slides_link: "🔗 <strong>幻灯片链接：</strong> <a href='https://slides-6xr.pages.dev/Shen_yuting_awpl' target='_blank' rel='noopener noreferrer' style='color: #c0392b; font-weight: bold;'>Shen Yuting in Early Modal Logic (Slides)</a>",
        topo_title: "内部与闭包记号的示意助记图",
        topo_disclaimer: "此图仅用于辅助记忆内部与闭包的记号；它不计算拓扑内部或闭包。",
        topo_shape_label: "命题 p",
        topo_interior: "$\\Box$ 添加内部记号",
        topo_closure: "$\\Diamond$ 添加闭包记号",
        topo_reset: "重置为 $p$",
        math_fallback: "数学排版未能加载；下方保留原始 TeX 记号以便阅读。",
        acc_7: "7. 参考文献 (References)"
    },
    en: {
        p_5_1: "Appendix II also records relevant work by Wajsberg and Parry; their contributions and timelines should be kept distinct:",
        p_5_wajsberg: "<strong>Mordchaj Wajsberg (1902–1942):</strong> Lewis records matrices or correspondence transmitted by Wajsberg in 1927, involving a system corresponding to what was later called S5. This page does not have a bibliographic record tying a precise 1933 formal result to a named publication, so it does not present 1933 as a single bibliographically verified formalization event.",
        p_5_parry: "<strong>William T. Parry (1908–1988):</strong> Parry studied under A. N. Whitehead. His retrospective account distinguishes a 1931 Vienna presentation, a 1932 thesis, and a brief 1933 report on analytic implication. His variable-sharing or proscriptive principle makes him an important precursor and contributor to relevance logic.",
        p_1_logic_box: "<p><strong>Formal Language and Operators:</strong></p><ul style='margin-left: 20px; margin-bottom: 10px;'><li><strong>Propositional Variables:</strong> $p, q, r, \\dots$</li><li><strong>Connectives:</strong> Negation $\\sim p$; Logical product $p \\cdot q$ (often written $pq$).</li><li><strong>Modal Operator:</strong> Possibility $\\Diamond p$ (Lewis called it 'self-consistent').</li></ul><p><strong>Core Definitions:</strong></p><ul style='margin-left: 20px; margin-bottom: 10px;'><li><strong>Strict Implication:</strong> $p \\prec q =_{def} \\sim\\Diamond(p \\cdot \\sim q)$ (Impossible for $p$ to be true and $q$ false)</li><li><strong>Strict Equivalence:</strong> $p = q =_{def} (p \\prec q) \\cdot (q \\prec p)$</li></ul><p><strong>Axioms/principles B1–B7 used in this exposition (selection):</strong></p><ul style='list-style-type: none; padding-left: 0;'><li><strong>B1.</strong> $pq \\prec qp$ (Commutativity)</li><li><strong>B2.</strong> $pq \\prec p$ (Simplification)</li><li><strong>B3.</strong> $p \\prec pp$ (Idempotency)</li><li><strong>B4.</strong> $(pq)r \\prec p(qr)$ (Associativity)</li><li><strong>B5.</strong> $p \\prec \\sim(\\sim p)$ (Double Negation)</li><li><strong>B6.</strong> $(p \\prec q) \\cdot (q \\prec r) \\prec (p \\prec r)$ (Transitivity)</li><li><strong>B7.</strong> $p \\cdot (p \\prec q) \\prec q$ (Internalized Modus Ponens)</li></ul><p><small>This page lists only B1–B7 as used in the current exposition. The complete source presentation also contains B8 and B9; their formulas are not transcribed here without reviewed text.</small></p><p><strong>Rules of Inference:</strong></p><ol style='margin-left: 20px;'><li><strong>Substitution:</strong> Uniform replacement of variables in a theorem.</li><li><strong>Adjunction:</strong> If $\\vdash \\alpha$ and $\\vdash \\beta$, then $\\vdash \\alpha \\cdot \\beta$.</li><li><strong>Modus Ponens:</strong> If $\\vdash \\alpha$ and $\\vdash \\alpha \\prec \\beta$, then $\\vdash \\beta$.</li><li><strong>Strict Equivalence Replacement:</strong> If $\\vdash \\alpha = \\beta$, and $\\phi(\\alpha)$ is a formula containing $\\alpha$, then $\\vdash \\phi(\\alpha) = \\phi(\\beta)$. Crucial for deep syntactic reduction in early systems lacking the deduction theorem.</li></ol>",
        nav_home: "Home", nav_research: "Research Plan", nav_forum: "Forum",
        page_title: "Theme II: Shen Yuting and the Derivability of C10, C12, and C11",
        page_subtitle: "Axiom relations in Lewis's historical calculus, modern formal reconstruction, and later semantic interpretation",

        acc_1: "1. Lewis's Strict Implication (System B)",
        p_1_1: "C.I. Lewis and C.H. Langford present <strong>System B</strong> in Chapter VI of their 1932 <a href='#ref-lewis-1932' class='ref-link'><em>Symbolic Logic</em></a>. Appendix II uses postulate sets A and B separately: A is connected to Lewis's repaired earlier calculus, while B is the separately axiomatized Chapter VI basis. This page uses System B for the relevant extensions and does not portray the later systems as a simple linear sequence from one base.",

        acc_2: "2. System Origins: From 'Modal Collapse' to System A and B",
        p_2_1: "Lewis's early systematic treatment of strict implication appeared in his 1918 <a href='#ref-lewis-1918' class='ref-link'><em>A Survey of Symbolic Logic</em></a>. Its original calculus included $(p \\prec q) = (\\sim q \\prec \\sim p)$ as a basic principle; in this early work, the relevant use of $\\sim$ carries an “it is impossible” reading.",
        p_2_2: "Emil L. Post showed that this principle derives $p \\prec q = p \\supset q$, merging strict with material implication in the calculus and thereby eliminating the modal distinction the system was intended to express.",
        p_2_3: "Lewis later removed one direction responsible for that result. <em>Symbolic Logic</em> Appendix II connects System A to the repaired earlier calculus, while System B is the separately axiomatized Chapter VI basis for relevant modal extensions. They should not be described as simple linear stages built on one base.",
        p_2_4: "Questions remained about System B and the reduction of iterated modalities; for example, J. C. C. McKinsey later discussed the redundancy of B5 in a particular extension, while Oskar Becker proposed additional principles for modal iteration.",

        acc_3: "3. Oskar Becker's Phenomenological Intuition and the 'Ten-Modality Calculus'",
        p_3_1: "Oskar Becker (1889–1964), a German mathematician and philosopher influenced by Husserl and Brouwer, described the unreduced iteration of modal operators as an “open position” (<em>eine offene Stelle</em>) in his 1930 <a href='#ref-becker-1930' class='ref-link'><em>Zur Logik der Modalitäten</em></a>.",
        p_3_2: "Becker gave philosophical and phenomenological readings of the modal principles and proposed three reduction axioms:",
        p_3_axioms: "<li><strong>Axiom 4 (C10):</strong> $\\sim\\Diamond\\sim p \\prec \\sim\\Diamond\\sim\\sim\\Diamond\\sim p$ . Reflecting the reflexive nature of proof.</li><li><strong>Axiom B (C12):</strong> $p \\prec \\sim\\Diamond\\sim\\Diamond p$ . The <em>Brouwersche Axiom</em>: what is true can never be refuted, thus necessarily possible.</li><li><strong>Axiom 5 (C11):</strong> $\\Diamond p \\prec \\sim\\Diamond\\sim\\Diamond p$ .</li>",
        p_3_3: "Becker held that adding C11 reduces the modalities to six, but described the joint addition of C10 and C12 as a distinct <strong>Zehn-Modalitäten-Kalkül</strong> with ten independent modalities. <em>Symbolic Logic</em> Appendix II later records that C10 and C12 derive C11 and credits this direction to Y. T. Shen.",

        acc_4: "4. Shen Yuting's Result in Appendix II and a Modern Reconstruction",
        p_4_1: "Shen Yuting studied at Harvard from 1929 to 1931. <em>Symbolic Logic</em> Appendix II explicitly credits Y. T. Shen with deriving C11 from C10 and C12 over the relevant Lewis base; the reviewed material does not contain a proof text that can be presented as Shen's verbatim manuscript.",
        p_4_provenance: "<strong>Modern formal reconstruction:</strong> The derivation below is reconstructed from the historical calculus and source record, with modern $\\Box$ and $\\Diamond$ notation used as a reading aid. It is not a verbatim transcription of Shen's proof.",
        p_4_2_intro: "Modern frame semantics associates $p \\supset \\Diamond p$ with reflexivity, but that is a later semantic gloss. The preliminary steps below form a modern reconstruction within Lewis's historical calculus:",
        p_4_key_steps: "<p><strong>Key Steps: Reconstruction of Reflexivity</strong></p><ol style='line-height: 1.8;'><li>$ \\sim p \\prec q \\ \\cdot\\prec\\ \\sim q \\prec p \\quad $ <i>(Prop. 12.2)</i></li><li>$ p = \\sim(\\sim p) \\quad $ <i>(Prop. 12.3)</i></li><li>$ p \\ \\cdot\\prec\\ \\Diamond p \\quad $ <i>(Prop. 18.4)</i></li><li>$ p \\prec \\Diamond p \\ \\cdot\\prec\\ p \\supset \\Diamond p \\quad $</li></ol><p><small>Note: Props follow <i>Symbolic Logic</i> (1932).</small></p>",
        p_4_proof_title: "Modern reconstruction: System B + C10 + C12 ⊢ C11",
        p_4_step1: "<div style='background:#e8f8f5; padding:8px; font-weight:bold; border-left:3px solid #1abc9c; margin-bottom:8px;'>1. Simplification of C10: $\\Diamond\\Diamond p \\prec \\Diamond p$</div><div style='padding-left:15px; font-family: Courier New, Courier, monospace;'><p>$a.\\ \\sim\\Diamond\\sim p \\prec \\sim\\Diamond\\sim\\sim\\Diamond\\sim p \\quad $ <span style='color:#7f8c8d;'>(C10 / Axiom 4)</span></p><p>$b.\\ \\sim\\sim\\Diamond\\sim\\sim\\Diamond\\sim p \\prec \\Diamond\\sim p \\quad $ <span style='color:#7f8c8d;'>(a, Prop 12.2)</span></p><p>$c.\\ \\Diamond\\Diamond\\sim p \\prec \\Diamond\\sim p \\quad $ <span style='color:#7f8c8d;'>(b, Prop 12.3)</span></p><p>$d.\\ \\Diamond\\Diamond \\sim\\sim p \\prec \\Diamond \\sim\\sim p \\quad $ <span style='color:#7f8c8d;'>(c, Sub $[\\sim p / p]$)</span></p><p style='color:#c0392b; font-weight:bold;'>$e.\\ \\Diamond\\Diamond p \\prec \\Diamond p \\quad $ <span style='color:#c0392b;'>(d, Prop 12.3)</span></p></div>",
        p_4_step2: "<div style='background:#e8f8f5; padding:8px; font-weight:bold; border-left:3px solid #1abc9c; margin-bottom:8px;'>2. Converse: $\\Diamond p \\prec \\Diamond\\Diamond p$</div><div style='padding-left:15px; font-family: Courier New, Courier, monospace;'><p>$a.\\ p \\prec \\Diamond p \\quad $ <span style='color:#7f8c8d;'>(Prop. 18.4)</span></p><p style='color:#c0392b; font-weight:bold;'>$b.\\ \\Diamond p \\prec \\Diamond\\Diamond p \\quad $ <span style='color:#c0392b;'>(a, Sub $[\\Diamond p/p]$)</span></p></div>",
        p_4_step3: "<div style='background:#e8f8f5; padding:8px; font-weight:bold; border-left:3px solid #1abc9c; margin-bottom:8px;'>3. Equivalence: $\\Diamond\\Diamond p = \\Diamond p$</div><div style='padding-left:15px; font-family: Courier New, Courier, monospace;'><p>$a.\\ \\Diamond\\Diamond p \\prec \\Diamond p \\ \\cdot\\ \\Diamond p \\prec \\Diamond\\Diamond p \\quad $ <span style='color:#7f8c8d;'>(From 1 & 2)</span></p><p style='color:#c0392b; font-weight:bold;'>$b.\\ \\Diamond\\Diamond p = \\Diamond p \\quad $ <span style='color:#c0392b;'>(Def. Strict Equivalence)</span></p></div>",
        p_4_step4: "<div style='background:#e8f8f5; padding:8px; font-weight:bold; border-left:3px solid #1abc9c; margin-bottom:8px;'>4. Application of C12: $\\Diamond p \\prec \\Box\\Diamond\\Diamond p$</div><div style='padding-left:15px; font-family: Courier New, Courier, monospace;'><p>$a.\\ p \\prec \\Box\\Diamond p \\quad $ <span style='color:#7f8c8d;'>(C12 / Axiom B)</span></p><p style='color:#c0392b; font-weight:bold;'>$b.\\ \\Diamond p \\prec \\Box\\Diamond\\Diamond p \\quad $ <span style='color:#c0392b;'>(Sub $[\\Diamond p/p]$)</span></p></div>",
        p_4_step5: "<strong style='font-size:1.1em; color:#1e8449;'>5. Final Reduction: $\\Diamond p \\prec \\Box\\Diamond p$ (Q.E.D.)</strong><p style='margin-top:10px; line-height: 1.6;'>Step 4 contains $\\Diamond\\Diamond p$.<br>Apply the historical rule for replacement by strict equivalents from Step 3 ($\\Diamond\\Diamond p = \\Diamond p$); this is not ordinary textual simplification:<br><span style='font-size:1.3em; color:#145a32; font-weight:bold; display:block; margin-top:10px;'>$\\Diamond p \\prec \\Box\\Diamond p$ &nbsp;&nbsp;&nbsp; (i.e., C11 / Axiom 5)</span></p>",
        p_4_conclusion: "Within System B, C10 and C12 derive C11; “4 + B → 5” is only a modern mnemonic after the historical designations and base have been made explicit.",
        p_4_scope: "<strong>Scope of attribution:</strong> Appendix II also records that C11 yields C10 and C12, so the corresponding extensions are interderivable over that base; without evidence, this reverse derivability is not attributed to Shen.",
        proof_nav_title: "Proof navigation",
        proof_previous: "Previous",
        proof_next: "Next",
        proof_reset: "Reset",
        proof_show_all: "Show all",
        proof_status_step: "Step {current} of {total}",
        proof_status_all: "All {total} steps shown",
        proof_complete: "Complete",
        proof_fallback: "Progressive proof navigation is unavailable; the complete proof is shown below.",

        acc_5: "5. Wajsberg, Parry, and Distinct Timelines",



        p_5_2: "<em>Symbolic Logic</em> Appendix II places materials by Shen, Parry, and Wajsberg in one source record, but that does not make their different results a single “joint work.” For Shen, the appendix explicitly credits C10 + C12 → C11; it also records C11 → C10 and C11 → C12 without attributing those reverse directions to him.",

        acc_6: "6. Mathematical Significance and Open Questions about Later Semantics",
        p_6_1: "The mathematical significance of the result is that it clarifies the derivability relations among C10, C12, and C11 over the relevant Lewis base and corrects Becker's treatment of C10 and C12 as an independent ten-modality calculus.",
        p_6_2: "The current source record does not show that this syntactic result directly caused the later S4/S5 semantic hierarchy or spared mathematicians from constructing a particular topology. Whether and how Shen's result influenced later semantic research remains a historical question requiring evidence of transmission.",
        p_6_3: "Historically, Tang Tsao-Chen supplied an algebraic/geometric or topological interpretation of Lewis's strict-implication calculus in 1938, followed by the McKinsey–Tarski treatment in 1944. Reading modern $\\Box$ as interior and $\\Diamond$ as closure is a modern explanatory gloss used here; the diagram below is only a notation mnemonic, not a historical model or a genuine topological operation.",

        slides_title: "📊 AWPL Presentation",
        slides_desc: "The foundations of this research were presented at AWPL. View the slides below:",
        slides_link: "🔗 <strong>Slides Link:</strong> <a href='https://slides-6xr.pages.dev/Shen_yuting_awpl' target='_blank' rel='noopener noreferrer' style='color: #c0392b; font-weight: bold;'>Shen Yuting in Early Modal Logic (Slides)</a>",
        topo_title: "Schematic mnemonic for interior and closure notation",
        topo_disclaimer: "This image is a mnemonic for interior and closure notation only; it does not compute a topological interior or closure.",
        topo_shape_label: "Proposition p",
        topo_interior: "$\\Box$ add interior notation",
        topo_closure: "$\\Diamond$ add closure notation",
        topo_reset: "Reset to $p$",
        math_fallback: "Mathematical typesetting is unavailable; the original TeX notation remains readable below.",
        acc_7: "7. References"
    }
};

document.querySelectorAll('[data-topo-action]').forEach((button) => {
    button.addEventListener('click', () => {
        const action = button.dataset.topoAction;
        if (action === 'reset') {
            resetTopologyMnemonic();
        } else {
            applyTopologyNotation(action);
        }
    });
});

CNLogic.initializeAccordions(document.getElementById('theme2-content'), { idPrefix: 'theme2' });
initializeProofStepper();
CNLogic.initializeLanguage({
    translations,
    htmlKeys: [
        'p_1_1', 'p_1_logic_box', 'p_2_1', 'p_2_2', 'p_2_3', 'p_2_4',
        'p_3_1', 'p_3_axioms', 'p_3_3', 'p_4_1', 'p_4_provenance',
        'p_4_2_intro', 'p_4_scope',
        'p_5_wajsberg', 'p_5_parry', 'p_5_2', 'p_6_1', 'p_6_2', 'p_6_3',
        'slides_link', 'topo_interior', 'topo_closure', 'topo_reset'
    ],
    titles: {
        zh: '沈有鼎与 C10/C12/C11 | 研究详情',
        en: 'Shen Yuting and C10/C12/C11 | Research Detail'
    },
    onLanguageChange(language, changed) {
        currentLang = language;
        document.getElementById('math-fallback').textContent = translations[language].math_fallback;
        updateProofStepperLabels(language);
        updateTopologyLabels(language);
        updateTopologyState();
        if (mathReady) {
            changed.forEach((root) => CNLogic.renderMath(root));
        }
    }
});

function renderInitialMath() {
    mathReady = true;
    CNLogic.renderMath(document.getElementById('theme2-content'));
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderInitialMath, { once: true });
} else {
    renderInitialMath();
}
