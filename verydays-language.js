(() => {
  const buttons = document.querySelectorAll('.lang [data-lang]');
  const groups = document.querySelectorAll('[data-copy-lang]');
  function setLang(lang) {
    document.documentElement.lang = lang;
    groups.forEach((group) => { group.hidden = group.dataset.copyLang !== lang; });
    buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
    for (const link of document.querySelectorAll('a[data-localized-link]')) {
      const url = new URL(link.href, location.href);
      url.searchParams.set('lang', lang);
      link.href = url.href;
    }
    const title = document.querySelector(`main[data-copy-lang="${lang}"] h1`);
    if (title) document.title = `${title.textContent} | Verydays`;
  }
  const requested = new URLSearchParams(location.search).get('lang');
  setLang(['ko', 'ja', 'en'].includes(requested) ? requested : 'en');
  buttons.forEach((button) => button.addEventListener('click', () => setLang(button.dataset.lang)));
})();
