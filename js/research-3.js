// The diagram uses exact identities for four subsets of the Euclidean plane.
function drawPlane() {
  const { pick } = HistorySite;
  const region = document.getElementById('region');
  const labels = {
    open: pick('开圆盘', 'Open disc'),
    closed: pick('闭圆盘', 'Closed disc'),
    rim: pick('圆周', 'Circle'),
    point: pick('单点', 'Point'),
    empty: '∅',
  };
  const A = region.value;
  const I = (x) => (['closed', 'open'].includes(x) ? 'open' : 'empty');
  const C = (x) => (x === 'open' ? 'closed' : x);
  const sets = [
    ['A', A],
    ['I(A)', I(A)],
    ['C(A) = C(C(A))', C(A)],
    ['I(C(A))', I(C(A))],
  ];
  const art = {
    open: '<circle r="40" fill="#c8ded7" stroke-dasharray="4 4"/>',
    closed: '<circle r="40" fill="#c8ded7"/>',
    rim: '<circle r="40" fill="none"/>',
    point: '<circle r="3" fill="currentColor"/>',
    empty:
      '<text dy="8" text-anchor="middle" fill="currentColor" stroke="none" font-size="24">∅</text>',
  };
  document.querySelector('.geometry').innerHTML = sets
    .map(
      ([name, shape]) =>
        `<figure><b>${name}</b><svg viewBox="-56 -52 112 104" aria-hidden="true" stroke="currentColor" stroke-width="2">${art[shape]}</svg><figcaption>${labels[shape]}</figcaption></figure>`
    )
    .join('');
}

// Each bit is one point of X. The remaining operations are Boolean intersection,
// union and relative complement. A "law" is checked on every subset of X.
function operatorModel(kind) {
  const X = kind === 'cut' ? 3 : 7;
  const points = ['x', 'y', 'z'].slice(0, X === 3 ? 2 : 3);
  const successors = [kind === 'chain' ? 3 : 7, 6, 4];
  function I(A) {
    if (kind === 'cut') return A & 1;
    let result = 0;
    successors.forEach((R, w) => {
      if ((R & A) === R) result |= 1 << w;
    });
    return result;
  }
  const sets = Array.from({ length: X + 1 }, (_, i) => i);
  const c10 = (a) => I((X ^ I(a)) | I(I(a)));
  const laws = [
    ['F1', sets.every((a) => (I(a) & a) === I(a))],
    ['F2', sets.every((a) => sets.every((b) => I(a & b) === (I(a) & I(b))))],
    ['I(X) = X', I(X) === X],
    ['II = I', sets.every((a) => I(I(a)) === I(a))],
  ];
  return { X, points, I, c10, laws };
}

function startOperators() {
  const { pick } = HistorySite;
  const get = (id) => document.getElementById(id);
  const selector = get('op');
  const members = get('members');
  let model;
  function update() {
    const { X, points, I, c10, laws } = model;
    const A = [...members.querySelectorAll(':checked')].reduce(
      (mask, el) => mask | Number(el.value),
      0
    );
    const fmt = (mask) =>
      mask ? '{' + points.filter((_, i) => mask & (1 << i)).join(', ') + '}' : '∅';
    get('rule').textContent =
      selector.value === 'cut'
        ? 'X = {x, y} · I(A) = A ∩ {x}'
        : pick('每点自反，另有 ', 'Each point sees itself. Add ') +
          'x → y, y → z' +
          (selector.value === 'chain' ? '' : ', x → z');
    get('point-map').hidden = selector.value === 'cut';
    get('xz').style.display = selector.value === 'transitive' ? '' : 'none';
    get('point-map')
      .querySelectorAll('circle')
      .forEach((circle, i) => {
        circle.setAttribute('fill', A & (1 << i) ? '#bcdbd3' : '#fffef9');
      });
    get('op-result').innerHTML = [
      ['A', A],
      ['I(A)', I(A)],
      ['I(I(A))', I(I(A))],
      ['I(X)', I(X)],
      ['C10', c10(A)],
    ]
      .map(([n, v]) => `<div><small>${n}</small><b>${fmt(v)}</b></div>`)
      .join('');
    get('laws').innerHTML =
      '<strong>' +
      pick('检查所有子集', 'Across all subsets') +
      '</strong><div class="chips">' +
      laws
        .map(
          ([law, ok]) =>
            `<span class="${ok ? 'yes' : 'no'}">${law} ${ok ? pick('成立', 'holds') : pick('失效', 'fails')}</span>`
        )
        .join('') +
      '</div>';
  }
  function reset() {
    model = operatorModel(selector.value);
    members.innerHTML = model.points
      .map(
        (point, i) =>
          `<label><input type="checkbox" value="${1 << i}" ${i < 2 ? 'checked' : ''}> ${point}</label>`
      )
      .join('');
    update();
  }
  selector.onchange = reset;
  members.onchange = update;
  reset();
  get('region').onchange = drawPlane;
  drawPlane();
  document.addEventListener('languagechange', () => {
    update();
    drawPlane();
  });
  document.querySelectorAll('.enhance').forEach((el) => {
    el.hidden = false;
  });
}
if (typeof module !== 'undefined') module.exports = { operatorModel };
else startOperators();
