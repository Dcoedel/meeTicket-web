// Selector de idioma de las páginas bilingües (seguridad-infantil, eliminar-cuenta). Botones .lang-switch con
// data-lang y bloques #es / #en. La página abre en inglés con ?lang=en o #en (para la URL en inglés de las fichas de
// las tiendas); por defecto, español.
(function () {
  var buttons = document.querySelectorAll('.lang-switch button[data-lang]');
  function show(lang) {
    ['es', 'en'].forEach(function (l) {
      var el = document.getElementById(l);
      if (el) el.classList.toggle('hidden', l !== lang);
    });
    buttons.forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
    document.documentElement.lang = lang;
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      show(b.getAttribute('data-lang'));
    });
  });
  var wantsEn = /(^|[?&])lang=en(&|$)/.test(location.search) || location.hash === '#en';
  show(wantsEn ? 'en' : 'es');
})();
