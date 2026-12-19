(() => {
  const { pick } = HistorySite;
  const field = document.querySelector('#contrast .enhance');
  const inputs = [...field.querySelectorAll('input')];
  const truth = (b) => (b ? pick('真', 'True') : pick('假', 'False'));
  function update() {
    const [p, q, r, s] = inputs.map((el) => el.checked);
    const here = !p || q,
      there = !r || s;
    document.getElementById('comparison').innerHTML = [
      ['p ⊃ q', here],
      ['p ⥽ q', here && there],
    ]
      .map(
        ([expr, v]) =>
          '<div><span class="math">' +
          expr +
          '</span><b class="' +
          (v ? 'yes' : 'no') +
          '">' +
          truth(v) +
          '</b></div>'
      )
      .join('');
    document.getElementById('reason').textContent = !here
      ? pick(
          '甲中 p 真而 q 假，两式在甲都为假。',
          'At A, p is true and q is false. Both implications fail at A.'
        )
      : !there
        ? pick(
            '乙中 p 真而 q 假。甲中的真值蕴涵成立，严格蕴涵失效。',
            'At B, p is true and q is false. Only the material implication holds at A.'
          )
        : pick(
            '两个情形中都找不到 p 真而 q 假的反例，两式在甲都成立。',
            'Neither case makes p true and q false. Both implications hold at A.'
          );
  }
  field.onchange = update;
  document.getElementById('again').onclick = () => {
    inputs.forEach((el) => {
      el.checked = el.defaultChecked;
    });
    update();
  };
  document.addEventListener('languagechange', update);
  update();
  field.hidden = false;
})();
