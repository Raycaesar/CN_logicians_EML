(() => {
  const T = window.TopologyExplorer;
  if (!T) return;
  const { pick } = HistorySite;
  const get = (id) => document.getElementById(id);
  const fmt = T.formatSet,
    example = get('example'),
    formula = get('formula');
  const custom = new Option('', '');
  custom.disabled = true;
  example.append(custom);
  const field = example.closest('.enhance');
  let model, subsets;

  function boxes(id, options, checked) {
    get(id).innerHTML = options
      .map(
        (text, i) =>
          `<label><input type="checkbox" value="${i}" ${checked(i) ? 'checked' : ''}> ${text}</label>`
      )
      .join('');
  }
  function selected(id, list) {
    return [...get(id).querySelectorAll(':checked')].map((input) => list[Number(input.value)]);
  }
  function controls() {
    subsets = T.powerSet(model.points);
    get('size').value = String(model.points.length);
    get('point').innerHTML = model.points.map((x) => '<option>' + x + '</option>').join('');
    get('point').value = model.selectedPoint;
    boxes('open-family', subsets.map(fmt), (i) =>
      model.topology.some((o) => T.sameSubset(model.points, o, subsets[i]))
    );
    T.ATOMS.forEach((atom) => {
      boxes('val-' + atom, model.points, (i) => model.valuation[atom].includes(model.points[i]));
      get('val-' + atom).insertAdjacentHTML('afterbegin', '<b>V(' + atom + ')</b>');
    });
  }
  function load() {
    model = T.getPreset(example.value);
    if (example.value === 'SIERPINSKI-2') {
      model.valuation.p = ['a'];
      model.selectedPoint = 'a';
    }
    controls();
    render();
  }
  function errorText(err) {
    if (err.witness) {
      const { left, right, result } = err.witness;
      const op = err.code.includes('UNION') ? ' ∪ ' : ' ∩ ';
      return (
        fmt(left) +
        op +
        fmt(right) +
        ' = ' +
        fmt(result) +
        pick('，请把结果也选为开集。', '. Select the result as an open set too.')
      );
    }
    if (err.code === 'MISSING_EMPTY_SET')
      return pick('请将空集选为开集。', 'Include the empty set.');
    if (err.code === 'MISSING_WHOLE_SET')
      return pick('请将全空间选为开集。', 'Include the entire space.');
    if (err.code.includes('LIMIT'))
      return pick('请缩短公式或减少嵌套层数。', 'Use a shorter formula or less nesting.');
    return (
      pick('请检查公式中这个位置附近的符号 · ', 'Check the formula near position ') +
      ((err.offset || 0) + 1)
    );
  }
  function render() {
    custom.text = pick('自定', 'Custom');
    model.selectedPoint = get('point').value;
    model.topology = selected('open-family', subsets);
    T.ATOMS.forEach((atom) => {
      model.valuation[atom] = selected('val-' + atom, model.points);
    });
    get('opens').textContent = 'τ = ' + T.formatTopology(model.topology);
    get('all-result').textContent = '';
    const output = get('eval');
    const result = T.evaluateFormula(model, formula.value);
    get('check-all').disabled = !result.ok;
    get('subformulas').replaceChildren();
    field.querySelectorAll('[data-formula]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.formula === formula.value);
    });
    formula.setAttribute('aria-invalid', result.status === T.STATUS.FORMULA_ERROR);
    if (!result.ok) {
      output.textContent = errorText(result.error);
      return;
    }
    output.textContent =
      pick('真集 ', 'Truth set ') +
      fmt(result.truthSet) +
      ' · ' +
      model.selectedPoint +
      (result.trueAtSelectedPoint
        ? pick(' 点为真', ' satisfies it')
        : pick(' 点为假', ' falsifies it')) +
      (result.trueThroughoutCurrentModel ? pick(' · 全空间为真', ' · true everywhere') : '');
    // Formula strings here are reconstructed exclusively from the parser's token set.
    const rows = result.rows.map(
      (r) => '<tr><td class="math">' + r.formula + '</td><td>' + fmt(r.resultSet) + '</td></tr>'
    );
    get('subformulas').innerHTML =
      '<table><thead><tr><th>' +
      pick('子公式', 'Subformula') +
      '</th><th>' +
      pick('真集', 'Truth set') +
      '</th></tr></thead><tbody>' +
      rows.join('') +
      '</tbody></table>';
  }
  function checkAll() {
    const r = T.checkAllValuations(model, formula.value);
    let text;
    if (!r.ok) text = errorText(r.error);
    else if (r.countervaluation) {
      const witness = Object.entries(r.countervaluation)
        .map(([k, v]) => k + ' = ' + fmt(v))
        .join(', ');
      text =
        pick('反例赋值 ', 'Countervaluation ') +
        witness +
        pick('，真集为 ', ' · truth set ') +
        fmt(r.truthSet);
    } else
      text =
        pick('本空间中所有赋值均通过，共 ', 'Holds for every valuation here · ') +
        r.assignmentCount;
    get('all-result').textContent = text;
  }
  get('check-all').onclick = checkAll;
  field.addEventListener('change', (event) => {
    const el = event.target;
    if (el === example) {
      load();
      return;
    }
    if (el === get('size')) {
      const points = T.POINT_IDS.slice(0, Number(el.value));
      model = {
        points,
        selectedPoint: points[0],
        topology: [[], points],
        valuation: { p: [points[0]], q: [], r: [] },
      };
      controls();
    }
    if (el.type === 'checkbox' || el === get('size')) example.value = '';
    if (el !== formula) render();
  });
  for (const btn of field.querySelectorAll('[data-formula]')) {
    btn.onclick = () => {
      formula.value = btn.dataset.formula;
      render();
    };
  }
  get('start-over').onclick = () => {
    example.value = 'SIERPINSKI-2';
    formula.value = formula.defaultValue;
    load();
  };
  formula.oninput = render;
  document.addEventListener('languagechange', () => {
    const checked = !!get('all-result').textContent;
    render();
    if (checked) checkAll();
  });
  load();
  field.hidden = false;
})();
