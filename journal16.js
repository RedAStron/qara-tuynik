(() => {
  'use strict';
  const languages = ['en','nl','kaa-Latn','kaa-Cyrl'];
  const select = document.getElementById('language');
  const copy = window.qaraJournal16;
  function apply() {
    const col = Math.max(0, languages.indexOf(select.value));
    const lang = languages[col];
    document.documentElement.lang = lang;
    document.title = copy.title[col] + ' | QARA QURDIM';
    document.querySelectorAll('[data-t]').forEach(el => { el.textContent = copy[el.dataset.t][col]; });
    try { localStorage.setItem('qara-language', lang); } catch {}
    document.dispatchEvent(new Event('qara-language-change'));
  }
  try {
    const stored = localStorage.getItem('qara-language');
    if (languages.includes(stored)) select.value = stored;
  } catch {}
  select.addEventListener('change', apply);
  apply();
})();
