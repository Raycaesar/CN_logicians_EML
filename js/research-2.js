// Both the condensed argument and the long derivation are printed in the HTML.
(() => {
  const { pick } = HistorySite;
  const get = (id) => document.getElementById(id);
  const original = get('by-lewis'),
    box = get('by-box');
  if (original) {
    function abbreviate(on) {
      document.body.classList.toggle('abbreviate', on);
      original.setAttribute('aria-pressed', !on);
      box.setAttribute('aria-pressed', on);
    }
    original.parentElement.hidden = false;
    original.onclick = () => abbreviate(false);
    box.onclick = () => abbreviate(true);
  }

  const rows = [...document.querySelectorAll('#proof-steps > li')];
  if (rows.length) {
    let position = 0,
      all = false;
    const prev = get('proof-previous'),
      next = get('proof-next'),
      full = get('proof-show-all');
    function render() {
      rows.forEach((row, i) => {
        row.hidden = !all && position !== i;
      });
      prev.disabled = position === 0 || all;
      next.disabled = position === rows.length - 1 || all;
      full.setAttribute('aria-pressed', all);
      full.textContent = all ? pick('逐步阅读', 'One step') : pick('显示全部', 'Show all');
      const label = all
        ? pick('完整证明', 'Full proof')
        : pick('第 ' + (position + 1) + ' 步', 'Step ' + (position + 1)) + ' / ' + rows.length;
      get('proof-step-status').textContent = label;
      document.querySelector('.track i').style.width =
        (all ? 100 : (100 * (position + 1)) / rows.length) + '%';
    }
    prev.onclick = () => {
      position--;
      render();
    };
    next.onclick = () => {
      position++;
      render();
    };
    full.onclick = () => {
      all = !all;
      render();
    };
    get('proof-reset').onclick = () => {
      position = 0;
      all = false;
      render();
    };
    get('proof-stepper-navigation').hidden = get('step-actions').hidden = false;
    function openStep() {
      const n = rows.findIndex((step) => '#' + step.id === location.hash.replace(/-title$/, ''));
      if (n >= 0) {
        position = n;
        all = false;
      }
      render();
    }
    document.addEventListener('languagechange', render);
    window.addEventListener('hashchange', openStep);
    openStep();
  }

  const pairs = [...document.querySelectorAll('.fold-list > div')];
  if (pairs.length) {
    let done = 0;
    const step = get('fold-step');
    step.parentElement.hidden = false;
    function reduce() {
      const targets = document.querySelectorAll('.six > div');
      targets.forEach((el) => el.classList.remove('matched'));
      pairs.forEach((row, i) => {
        row.querySelector('.solution').hidden = i >= done;
        row.classList.toggle('current', i === done - 1);
        if (i === done - 1) targets[row.dataset.target].classList.add('matched');
      });
      step.disabled = done === pairs.length;
      get('remaining').textContent =
        pick('还剩 ', 'Remaining forms · ') + (10 - done) + pick(' 种', '');
    }
    step.onclick = () => {
      done++;
      reduce();
    };
    get('fold-reset').onclick = () => {
      done = 0;
      reduce();
    };
    document.addEventListener('languagechange', reduce);
    reduce();
  }
})();
