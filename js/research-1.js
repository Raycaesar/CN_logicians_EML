(() => {
  const F = window.FranklinExplorer;
  if (!F) return;
  const { pick } = HistorySite;
  const get = (name) => document.getElementById('franklin-' + name);
  const preset = get('preset'),
    mode = get('mode'),
    editor = get('editor');
  let statements,
    target = 2;
  const bar = (symbol) => '<span class="over">' + symbol + '</span>';
  const term = (v) => (v.negated ? bar(v.term) : v.term);
  function relation(v) {
    const sign = v.relation === 'EXCL' ? bar('∨') : '∨';
    return '<span class="math">' + term(v.left) + ' ' + sign + ' ' + term(v.right) + '</span>';
  }
  function phrase(v) {
    const raw = F.sourcePhrase(v, pick('zh', 'en'));
    if (preset.value !== 'source-triad') return raw;
    const names = { S: pick('鱼', 'fish'), M: pick('鲸', 'whale'), P: pick('哺乳动物', 'mammal') };
    if (HistorySite.english()) {
      if (v.relation === 'EXCL' && v.right.negated) return 'All whales are mammals';
      const noun = (x) => (x === 'M' ? 'a whale' : 'a mammal');
      if (v.right.negated) return 'Some whale is not a mammal';
      return (v.relation === 'EXCL' ? 'No fish is ' : 'Some fish is ') + noun(v.right.term);
    }
    return raw.replace(/[SMP]/g, (c) => names[c]).replaceAll(' ', '');
  }
  function options(values, value) {
    return values
      .map(
        ([key, label]) =>
          `<option value="${key}" ${key === value ? 'selected' : ''}>${label}</option>`
      )
      .join('');
  }
  function edit() {
    const terms = F.TERMS.flatMap((x) => [
      [x, x],
      ['~' + x, '∼' + x],
    ]);
    const relations = [
      ['EXCL', pick('相斥', 'Exclude')],
      ['OVERLAP', pick('相交', 'Overlap')],
    ];
    const toKey = (v) => (v.negated ? '~' : '') + v.term;
    editor.innerHTML = statements
      .map(
        (v, i) => `<fieldset><legend>${i + 1}</legend><div class="editor">
      <select aria-label="${pick('左项', 'Left term')} ${i + 1}">${options(terms, toKey(v.left))}</select>
      <select aria-label="${pick('关系', 'Relation')} ${i + 1}">${options(relations, v.relation)}</select>
      <select aria-label="${pick('右项', 'Right term')} ${i + 1}">${options(terms, toKey(v.right))}</select>
      </div></fieldset>`
      )
      .join('');
  }
  function render() {
    const triad = mode.value === 'triad';
    const result = F.analyze(
      triad
        ? { mode: 'triad', statements, targetIndex: target }
        : { mode: 'argument', premises: statements.slice(0, 2), conclusion: statements[2] }
    );
    const preview = get('preview'),
      out = get('result'),
      detail = get('analysis');
    preview.innerHTML = statements
      .map((v, i) => {
        const role = i === 2 ? pick('结论', 'Conclusion') : pick('前提', 'Premise') + ' ' + (i + 1);
        const prompt = triad
          ? `<button type="button" data-line="${i}" aria-pressed="${i === target}">${pick('取反', 'Negate')} ${i + 1}</button>`
          : `<b>${role}</b>`;
        return `<div class="claim">${prompt} ${relation(v)} <span>${phrase(v)}</span></div>`;
      })
      .join('');
    if (result.errors.length) {
      out.textContent = pick(
        '同一行请选不同字母。',
        'Choose two different base letters in each row.'
      );
      detail.textContent = '—';
      return;
    }
    const model = result.audit.countermodel || result.audit.model;
    const valid = triad ? !model : result.audit.entailed;
    let text = triad
      ? valid
        ? pick('三句不能同真', 'Inconsistent triple')
        : pick('三句可以同真', 'Consistent triple')
      : valid
        ? pick('推理有效', 'Valid argument')
        : pick('发现反例', 'Counterexample');
    out.innerHTML = '<strong>' + text + '</strong>';
    if (triad && valid) {
      const other = [1, 2, 3].filter((i) => i !== target + 1).join(pick(' 和 ', ' and '));
      const conclusion = F.contradict(statements[target]).statement;
      out.innerHTML +=
        '<p>' +
        pick('保留第 ' + other + ' 句，可推出', 'Keep ' + other + ' to infer') +
        '　' +
        relation(conclusion) +
        '　' +
        phrase(conclusion) +
        '</p>';
    } else if (model) {
      const objects = model.map((bits, i) => {
        const inside = F.TERMS.filter((_, j) => bits[j] === '1').join(pick('、', ', '));
        return (
          pick('对象 ', 'Object ') +
          (i + 1) +
          (inside
            ? pick(' 属于 ', ' belongs to ') + inside
            : pick(' 不属于这三个类中的任何一个', ' belongs to none of the three classes'))
        );
      });
      out.innerHTML +=
        '<p>' +
        pick(
          '一个可行的模型。每个对象只属于列出的类。',
          'A model in which each object belongs only to the listed classes.'
        ) +
        '</p>' +
        objects.join('<br>');
    } else {
      out.innerHTML +=
        '<p>' +
        pick(
          '前提与结论的反面不能同真。',
          'The premises cannot hold with the contradictory of the conclusion.'
        ) +
        '</p>';
    }
    const tests = [
      pick('两条相斥，一条相交', 'Two exclusions, one overlap'),
      pick('三个基本项', 'Three base terms'),
      pick('每行两项不同', 'Two distinct terms per row'),
      pick('每对项出现一次', 'Each pair occurs once'),
      pick('相斥式中的共同项一正一反', 'Opposite signs on the shared term'),
      pick('其余两项各自同号', 'Matching signs elsewhere'),
    ];
    detail.innerHTML =
      '<p>' +
      pick('检验的三句', 'Triple tested') +
      '</p>' +
      result.triad.map((v) => relation(v) + '　' + F.setNormalization(v)).join('<br>') +
      '<ul>' +
      result.match.conditions
        .map((x, i) => '<li>' + (x.passed ? '✓ ' : '× ') + tests[i] + '</li>')
        .join('') +
      '</ul>';
  }
  function load() {
    if (!preset.value) return;
    const input = F.getPreset(preset.value).input;
    mode.value = input.mode;
    statements = input.statements || [...input.premises, input.conclusion];
    if (preset.value === 'source-triad')
      [statements[0], statements[1]] = [statements[1], statements[0]];
    target = 2;
    edit();
    render();
  }
  get('preview').onclick = (event) => {
    if (!event.target.matches('[data-line]')) return;
    target = Number(event.target.dataset.line);
    render();
    get('preview').querySelectorAll('button')[target].focus({ preventScroll: true });
  };
  const custom = new Option('', '');
  custom.disabled = true;
  preset.append(custom);
  editor.onchange = () => {
    statements = [...editor.querySelectorAll('fieldset')].map((row) => {
      const [x, r, y] = [...row.querySelectorAll('select')].map((s) => s.value);
      return F.statement(r, x.at(-1), x.length === 2, y.at(-1), y.length === 2);
    });
    preset.value = '';
    render();
  };
  mode.onchange = () => {
    preset.value = '';
    render();
  };
  preset.onchange = load;
  get('reset').onclick = () => {
    preset.value = 'source-triad';
    load();
  };
  document.addEventListener('languagechange', () => {
    custom.text = pick('自定', 'Custom');
    edit();
    render();
  });
  load();
  preset.closest('.enhance').hidden = false;
})();
