(() => {
  const { pick } = HistorySite;
  const items = [...document.querySelectorAll('.bio')];
  const menu = document.querySelector('.people-nav');
  const chosen = new URLSearchParams(location.search).get('id');
  if (menu) {
    const selected = items.find((item) => item.id === chosen);
    document.getElementById('not-found').hidden = !chosen || !!selected;
    for (const a of menu.querySelectorAll('a')) {
      const key = a.hash.slice(1);
      a.href = 'scholar.html?id=' + key;
      if (key === chosen) a.setAttribute('aria-current', 'page');
    }
    if (selected) {
      items.forEach((item) => {
        item.hidden = item !== selected;
      });
      const title = document.querySelector('title');
      title.dataset.zh = selected.querySelector('h2 .zh').textContent + ' · 模态逻辑史';
      title.dataset.en = selected.querySelector('h2 .en').textContent + ' · Modal Logic History';
      title.textContent = pick(title.dataset.zh, title.dataset.en);
      const canonical = document.querySelector('[rel=canonical]');
      canonical.href += '?id=' + chosen;
      document.querySelector('[property="og:url"]').content = canonical.href;
    }
  }
  for (const profile of items) {
    const button = profile.querySelector('.photo-change');
    const photos = [...profile.querySelectorAll('img')];
    button.hidden = false;
    button.onclick = () => {
      photos.forEach((el) => {
        el.hidden = !el.hidden;
      });
      button.querySelector('[aria-live]').textContent = (photos[0].hidden ? 2 : 1) + ' / 2';
    };
  }
})();
