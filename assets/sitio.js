(function () {
  var raiz = document.documentElement;

  // Tema: claro por defecto; el oscuro sólo se activa con el botón.
  var boton = document.getElementById('tema');
  if (boton) boton.addEventListener('click', function () {
    var nuevo = raiz.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    raiz.setAttribute('data-theme', nuevo);
    try { localStorage.setItem('tema', nuevo); } catch (e) {}
  });

  // Páginas con versión en inglés: el título y la fecha en inglés van en data-en.
  var botones = document.querySelectorAll('.idioma button');
  function ponerIdioma(l) {
    document.getElementById('es').hidden = l !== 'es';
    document.getElementById('en').hidden = l !== 'en';
    document.querySelectorAll('[data-en]').forEach(function (e) {
      if (!e.dataset.es) e.dataset.es = e.textContent;
      e.textContent = l === 'en' ? e.dataset.en : e.dataset.es;
    });
    raiz.lang = l;
    botones.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === l)); });
  }
  if (botones.length) {
    botones.forEach(function (b) {
      b.addEventListener('click', function () {
        ponerIdioma(b.dataset.l);
        try { history.replaceState(null, '', b.dataset.l === 'en' ? '?lang=en' : location.pathname); } catch (e) {}
      });
    });
    if (new URLSearchParams(location.search).get('lang') === 'en') ponerIdioma('en');
  }

  var anio = document.getElementById('anio');
  if (anio) anio.textContent = new Date().getFullYear();
})();
