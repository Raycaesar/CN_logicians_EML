(() => {
  const search = document.getElementById('search');
  const rows = [...document.querySelectorAll('#catalog li')];
  function filter() {
    const terms = search.value.toLowerCase().trim().split(/\s+/);
    let n = 0;
    for (const row of rows) {
      const text = row.textContent.toLowerCase();
      row.hidden = !terms.every((term) => text.includes(term));
      if (!row.hidden) n++;
    }
    document.getElementById('count').textContent = n + ' / ' + rows.length;
    document.getElementById('nothing').hidden = n > 0;
  }
  search.parentElement.hidden = false;
  search.oninput = filter;
  window.addEventListener('hashchange', () => {
    search.value = '';
    filter();
  });
  document.addEventListener('languagechange', filter);
  filter();
})();
