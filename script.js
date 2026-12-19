// The Chinese text and every formula are readable before any script runs.
(() => {
  'use strict';
  const root = document.documentElement;
  const key = 'cnlogic.language';
  const title = document.querySelector('title');
  title.dataset.zh = title.textContent;
  const english = () => root.lang === 'en';
  const pick = (zh, en) => (english() ? en : zh);

  function setLanguage(lang) {
    root.lang = lang === 'en' ? 'en' : 'zh-Hans';
    title.textContent = pick(title.dataset.zh, title.dataset.en);
    document.querySelectorAll('[data-en-label]').forEach((el) => {
      el.setAttribute('aria-label', pick(el.dataset.zhLabel, el.dataset.enLabel));
    });
    document.querySelectorAll('option[data-en]').forEach((el) => {
      el.textContent = pick(el.dataset.zh, el.dataset.en);
    });
    // Keep language links portable, including when the site is opened from a folder.
    if (location.protocol === 'file:' || params.has('lang')) {
      document.querySelectorAll('a[href]').forEach((a) => {
        const path = a.getAttribute('href');
        if (!/^[\w-]+\.html(?:[?#]|$)/.test(path)) return;
        const url = new URL(path, location.href);
        url.searchParams.set('lang', pick('zh', 'en'));
        a.setAttribute('href', path.split(/[?#]/)[0] + url.search + url.hash);
      });
    }
    document.dispatchEvent(new Event('languagechange'));
  }

  const params = new URLSearchParams(location.search);
  let start = params.get('lang');
  try {
    start ||= localStorage.getItem(key);
  } catch {
    /* storage is optional */
  }
  setLanguage(start);
  window.HistorySite = { pick, english };

  document.addEventListener('DOMContentLoaded', () => {
    const swap = document.querySelector('#lang-toggle');
    swap.hidden = false;
    swap.onclick = () => {
      const next = pick('en', 'zh');
      setLanguage(next);
      try {
        localStorage.setItem(key, next);
      } catch {
        /* private browsing */
      }
      if (params.has('lang')) {
        params.set('lang', next);
        try {
          history.replaceState(null, '', '?' + params + location.hash);
        } catch {}
      }
    };
    setLanguage(root.lang);
    document.querySelectorAll('img').forEach((image) => {
      const fail = () => image.classList.add('missing');
      image.addEventListener('error', fail);
      image.addEventListener('load', () => image.classList.remove('missing'));
      if (image.complete && !image.naturalWidth) fail();
    });

    function reveal() {
      const target = document.getElementById(decodeURIComponentSafe(location.hash.slice(1)));
      if (!target) return;
      for (let el = target; el; el = el.parentElement) {
        if (el.tagName === 'DETAILS') el.open = true;
      }
      requestAnimationFrame(() => target.scrollIntoView());
    }
    function decodeURIComponentSafe(s) {
      try {
        return decodeURIComponent(s);
      } catch {
        return '';
      }
    }
    window.addEventListener('hashchange', reveal);
    reveal();

    const chapters = [...document.querySelectorAll('.chapter')];
    if (chapters.length) {
      const links = document.querySelectorAll('.toc a');
      let last = -1;
      function track() {
        let current = 0;
        chapters.forEach((el, i) => {
          if (el.getBoundingClientRect().top < 160) current = i;
        });
        if (last === current) return;
        if (last >= 0) links[last].removeAttribute('aria-current');
        links[current].setAttribute('aria-current', 'location');
        last = current;
      }
      window.addEventListener('scroll', track, { passive: true });
      track();
    }
  });
})();
