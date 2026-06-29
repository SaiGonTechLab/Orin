(function () {
  function apply(lang) {
    document.body.classList.remove('lang-vi', 'lang-en');
    document.body.classList.add(lang === 'en' ? 'lang-en' : 'lang-vi');
    document.documentElement.lang = lang === 'en' ? 'en' : 'vi';
    document.querySelectorAll('.lang-toggle button').forEach(function (b) {
      b.classList.toggle('active', b.dataset.lang === lang);
    });
    try { localStorage.setItem('orin_lang', lang); } catch (e) {}
  }
  window.setLang = apply;
  document.addEventListener('DOMContentLoaded', function () {
    var saved = 'vi';
    try { saved = localStorage.getItem('orin_lang') || 'vi'; } catch (e) {}
    apply(saved);
    document.querySelectorAll('.lang-toggle button').forEach(function (b) {
      b.addEventListener('click', function () { apply(b.dataset.lang); });
    });
  });
})();
