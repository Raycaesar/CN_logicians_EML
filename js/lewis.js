// Lewis & Langford, Appendix II, pp. 493–494. Arrays are indexed from 0.
const groups = {
  I: [1, 1, 1, 3],
  II: [1, 2, 1, 4],
  III: [1, 1, 1, 4],
  IV: [2, 2, 2, 4],
  V: [1, 2, 1, 3],
};
const product = [
  [1, 2, 3, 4],
  [2, 2, 4, 4],
  [3, 4, 3, 4],
  [4, 4, 4, 4],
];
function matrix(group, p) {
  const neg = (x) => 5 - x;
  const poss = (x) => groups[group][x - 1];
  const nec = (x) => neg(poss(neg(x)));
  const strict = (x, y) => neg(poss(product[x - 1][neg(y) - 1]));
  const argumentsByPostulate = [
    [nec(p), nec(nec(p))],
    [poss(p), nec(poss(p))],
    [p, nec(poss(p))],
  ];
  const values = argumentsByPostulate.map((pair) => strict(...pair));
  return { p, possible: poss(p), necessary: nec(p), argumentsByPostulate, values };
}

function initMatrix() {
  const { pick } = HistorySite;
  const get = (id) => document.getElementById(id);
  const group = get('group'),
    input = get('matrix-p');
  function render() {
    const rows = [1, 2, 3, 4].map((p) => matrix(group.value, p));
    const row = rows[Number(input.value) - 1];
    const cell = (x) => `<td class="${x <= 2 ? 'yes' : 'no'}">${x} ${x <= 2 ? '✓' : '×'}</td>`;
    const entries = rows.map(
      (r) =>
        `<tr class="${r === row ? 'current' : ''}"><th scope="row">${r.p}</th><td>${r.possible}</td><td>${r.necessary}</td>${r.values.map(cell).join('')}</tr>`
    );
    get('matrix-table').innerHTML =
      '<table><thead><tr><th>p</th><th>◇p</th><th>∼◇∼p</th><th>C10</th><th>C11</th><th>C12</th></tr></thead><tbody>' +
      entries.join('') +
      '</tbody></table>';
    get('matrix-report').innerHTML = row.values
      .map((_, k) => {
        const failed = rows.filter((r) => r.values[k] > 2).map((r) => r.p);
        const text = failed.length
          ? pick('失效于 ', 'fails at ') + 'p = ' + failed.join(', ')
          : pick('四种赋值都通过', 'holds at all four values');
        return '<div><b>C' + (10 + k) + '</b>　' + text + '</div>';
      })
      .join('');
    get('matrix-trace').innerHTML = row.argumentsByPostulate
      .map(([x, y], k) => {
        const xy = product[x - 1][4 - y];
        return `<p>C${10 + k}　${x} ⥽ ${y}　=　∼◇(${x} · ${5 - y})　=　∼◇${xy}　=　${row.values[k]}</p>`;
      })
      .join('');
  }
  group.onchange = input.onchange = render;
  document.addEventListener('languagechange', render);
  render();
  group.closest('.enhance').hidden = false;
}
if (typeof module !== 'undefined') module.exports = { matrix, groups, product };
else initMatrix();
